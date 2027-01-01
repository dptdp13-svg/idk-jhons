#!/usr/bin/env python3
"""Generate the behaviour pack, resource pack and .mcaddon from src/."""
import json, shutil, uuid, zipfile
from pathlib import Path
from PIL import Image, ImageDraw

from suits import paint
from villain_parts import PARTS

ROOT = Path(__file__).resolve().parent.parent
SRC, PACKS, DIST = ROOT / "src", ROOT / "packs", ROOT / "dist"
BP, RP = PACKS / "BP", PACKS / "RP"
NS = "ah"
VERSION = [0, 11, 4]
ENGINE = [1, 21, 90]
PIECES = {  # suffix: (label, slot, protection, geometry, layer variable, texture layer)
    "helmet": ("Mask", "slot.armor.head", 2, "helmet", "helmet_layer_visible", 1),
    "chest": ("Suit", "slot.armor.chest", 6, "chestplate", "chest_layer_visible", 1),
    "legs": ("Leggings", "slot.armor.legs", 5, "leggings", "leg_layer_visible", 2),
    "boots": ("Boots", "slot.armor.feet", 2, "boots", "boot_layer_visible", 1),
}

def uid(name):
    return str(uuid.uuid5(uuid.NAMESPACE_URL, "original-heroes/" + name))

def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(data if isinstance(data, str) else json.dumps(data, indent=2) + "\n")

def save(img, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path)

def rgba(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)

def shade(c, f):
    return tuple(max(0, min(255, int(v * f))) for v in c[:3]) + (255,)

EMBLEMS = {  # 6x5 pixel art for the chest
    "flame": ["..#...", "..##..", ".###..", ".####.", "..##.."],
    "wave": ["......", ".#..#.", "#.##.#", ".#..#.", "#.##.#"],
    "leaf": ["...##.", "..###.", ".###..", ".##...", "#....."],
    "bolt": ["...##.", "..##..", ".####.", "..##..", ".##..."],
    "ring": [".####.", "#....#", "#.##.#", "#....#", ".####."],
    "diamond": ["..##..", ".####.", "######", ".####.", "..##.."],
    "wing": ["#....#", "##..##", "######", ".####.", "..##.."],
    "star": ["..##..", "######", ".####.", ".####.", "#....#"],
    "sun": ["#.##.#", ".####.", "######", ".####.", "#.##.#"],
}

def box(d, x, y, w, h, c):
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=c)

ICONS = {
    "helmet": [(4, 3, 8, 3), (3, 6, 10, 3), (3, 9, 3, 4), (10, 9, 3, 4)],
    "chest": [(2, 2, 4, 5), (10, 2, 4, 5), (5, 4, 6, 10)],
    "legs": [(4, 2, 8, 4), (4, 6, 3, 8), (9, 6, 3, 8)],
    "boots": [(3, 6, 3, 7), (10, 6, 3, 7), (2, 11, 4, 2), (10, 11, 4, 2)],
}

def piece_icon(hero, piece):
    p, s, a = (rgba(c) for c in hero["colors"])
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for x, y, w, h in ICONS[piece]:
        box(d, x, y, w, h, p)
        box(d, x, y, w, 1, s)
    x, y, w, h = ICONS[piece][-1]
    box(d, x + w // 2, y + h // 2, 1, 1, a)
    return img

def tool_icon(kind):
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if kind == "dossier":
        box(d, 3, 1, 10, 14, (40, 50, 80, 255)); box(d, 4, 2, 8, 12, (70, 90, 140, 255))
        d.polygon([(8, 4), (11, 8), (8, 12), (5, 8)], fill=(255, 210, 70, 255))
    else:
        d.ellipse([2, 2, 13, 13], fill=(30, 30, 45, 255), outline=(255, 210, 70, 255))
        d.ellipse([5, 5, 10, 10], fill=(110, 231, 255, 255))
    return img

def item(identifier, name, icon, category, extra):
    return {"format_version": "1.21.90", "minecraft:item": {
        "description": {"identifier": identifier, "menu_category": {"category": category}},
        "components": {"minecraft:icon": icon, "minecraft:display_name": {"value": name},
                       "minecraft:max_stack_size": 1, **extra}}}

def attachable(identifier, geometry, variable, texture):
    return {"format_version": "1.10.0", "minecraft:attachable": {"description": {
        "identifier": identifier,
        "materials": {"default": "armor", "enchanted": "armor_enchanted"},
        "textures": {"default": texture, "enchanted": "textures/misc/enchanted_actor_glint"},
        "geometry": {"default": "geometry.humanoid.armor." + geometry},
        "scripts": {"parent_setup": f"v.{variable} = 0.0;"},
        "render_controllers": ["controller.render.armor"]}}}

def manifest(kind, name, description, modules, dependencies):
    return {"format_version": 2,
            "header": {"name": name, "description": description, "uuid": uid(kind + "-header"),
                       "version": VERSION, "min_engine_version": ENGINE},
            "modules": modules, "dependencies": dependencies}

CUBES = {  # bone: (pivot, cube origin, size, uv)
    "head": ([0, 24, 0], [-4, 24, -4], [8, 8, 8], [0, 0]),
    "body": ([0, 24, 0], [-4, 12, -2], [8, 12, 4], [16, 16]),
    "rightArm": ([-5, 22, 0], [-8, 12, -2], [4, 12, 4], [40, 16]),
    "leftArm": ([5, 22, 0], [4, 12, -2], [4, 12, 4], [32, 48]),
    "rightLeg": ([-2, 12, 0], [-4, 0, -2], [4, 12, 4], [0, 16]),
    "leftLeg": ([2, 12, 0], [0, 0, -2], [4, 12, 4], [16, 48]),
}

def villain_texture(v):
    p, s, a = (rgba(c) for c in v["colors"])
    img = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for name, (_, _, (w, h, depth), (u, t)) in CUBES.items():
        colour = p if name in ("head", "body") else shade(p, .85)
        box(d, u + depth, t, w * 2, depth, shade(colour, .7))
        box(d, u, t + depth, depth * 2 + w * 2, h, colour)
    box(d, 9, 11, 2, 2, a); box(d, 13, 11, 2, 2, a); box(d, 10, 14, 4, 1, s)  # face
    box(d, 20, 20, 8, 2, s); box(d, 23, 23, 2, 4, a); box(d, 20, 29, 8, 2, s)  # chest
    for x, y in ((40, 28), (32, 60), (0, 28), (16, 60)):  # fists and feet
        box(d, x, y, 16, 4, s)
    # extra parts are packed into shelves below the base skin
    uvs, x, y, shelf = [], 0, 64, 0
    for _, _, _, _, w, h, depth, colour in PARTS[v["id"]]:
        width, height = 2 * (w + depth), depth + h
        if x + width > 128:
            x, y, shelf = 0, y + shelf, 0
        assert y + height <= 128, v["id"] + ": too many parts for the texture"
        c = {"p": p, "s": s, "a": a}.get(colour) or rgba(colour)
        box(d, x + depth, y, w * 2, depth, shade(c, 1.15))
        box(d, x, y + depth, width, h, c)
        box(d, x, y + height - 1, width, 1, shade(c, .7))
        uvs.append([x, y])
        x, shelf = x + width, max(shelf, height)
    return img, uvs

def villain_geometry(v, uvs):
    bones = {n: {"name": n, "pivot": pivot, "cubes": [{"origin": o, "size": size, "uv": uv}]}
             for n, (pivot, o, size, uv) in CUBES.items()}
    for (bone, x, y, z, w, h, depth, _), uv in zip(PARTS[v["id"]], uvs):
        bones[bone]["cubes"].append({"origin": [x, y, z], "size": [w, h, depth], "uv": uv})
    return {"format_version": "1.12.0", "minecraft:geometry": [{
        "description": {"identifier": f"geometry.ah.{v['id']}", "texture_width": 128, "texture_height": 128,
                        "visible_bounds_width": 8, "visible_bounds_height": 9, "visible_bounds_offset": [0, 3, 0]},
        "bones": list(bones.values())}]}

def build_villains(villains, atlas):
    lang = []
    swing = "math.cos(query.modified_distance_moved * 38.17) * 40.0 * query.modified_move_speed"
    write(RP / "animations/villain.animation.json", {"format_version": "1.8.0", "animations": {
        "animation.ah.walk": {"loop": True, "bones": {
            "rightArm": {"rotation": [f"-({swing})", 0, 0]}, "leftArm": {"rotation": [swing, 0, 0]},
            "rightLeg": {"rotation": [swing, 0, 0]}, "leftLeg": {"rotation": [f"-({swing})", 0, 0]}}},
        "animation.ah.look": {"loop": True, "bones": {"head": {
            "rotation": ["query.target_x_rotation", "query.target_y_rotation", 0]}}}}})
    for v in villains:
        ident, key = f"{NS}:{v['id']}", f"{NS}_{v['id']}"
        player = {"test": "is_family", "subject": "other", "value": "player"}
        write(BP / f"entities/{key}.json", {"format_version": "1.21.90", "minecraft:entity": {
            "description": {"identifier": ident, "is_spawnable": True, "is_summonable": True},
            "components": {
                "minecraft:type_family": {"family": ["monster", "mob", "ah_villain"]},
                "minecraft:health": {"value": v["health"], "max": v["health"]},
                "minecraft:attack": {"damage": v["damage"]},
                "minecraft:movement": {"value": v["speed"]},
                "minecraft:movement.basic": {}, "minecraft:jump.static": {}, "minecraft:physics": {},
                "minecraft:navigation.walk": {"can_path_over_water": True},
                "minecraft:collision_box": {"width": 0.7, "height": 1.9},
                "minecraft:scale": {"value": v["scale"]},
                "minecraft:knockback_resistance": {"value": 0.9},
                "minecraft:fire_immune": {}, "minecraft:persistent": {},
                "minecraft:boss": {"name": v["name"], "hud_range": 48, "should_darken_sky": True},
                "minecraft:loot": {"table": f"loot_tables/entities/{key}.json"},
                "minecraft:behavior.float": {"priority": 0},
                "minecraft:behavior.hurt_by_target": {"priority": 1},
                "minecraft:behavior.nearest_attackable_target": {"priority": 2, "must_see": False,
                    "entity_types": [{"filters": player, "max_dist": 48}]},
                "minecraft:behavior.melee_attack": {"priority": 3, "speed_multiplier": 1.2, "track_target": True},
                "minecraft:behavior.random_stroll": {"priority": 6},
                "minecraft:behavior.look_at_player": {"priority": 7}}}})
        write(BP / f"loot_tables/entities/{key}.json", {"pools": [
            {"rolls": 1, "entries": [{"type": "item", "name": f"minecraft:{i}", "functions": [
                {"function": "set_count", "count": n}]}]} for i, n in v["loot"].items()]})
        texture, uvs = villain_texture(v)
        save(texture, RP / f"textures/entity/{key}.png")
        write(RP / f"models/entity/{key}.geo.json", villain_geometry(v, uvs))
        write(RP / f"entity/{key}.entity.json", {"format_version": "1.10.0", "minecraft:client_entity": {"description": {
            "identifier": ident, "materials": {"default": "entity_alphatest"},
            "textures": {"default": f"textures/entity/{key}"}, "geometry": {"default": f"geometry.ah.{v['id']}"},
            "animations": {"walk": "animation.ah.walk", "look": "animation.ah.look"},
            "scripts": {"animate": ["walk", "look"]},
            "render_controllers": ["controller.render.default"],
            "spawn_egg": {"base_color": v["colors"][0], "overlay_color": v["colors"][2]}}}})
        signal = f"{key}_signal"
        icon = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
        d = ImageDraw.Draw(icon)
        d.polygon([(8, 1), (14, 8), (8, 14), (2, 8)], fill=rgba(v["colors"][0]), outline=rgba(v["colors"][2]))
        box(d, 7, 6, 2, 4, rgba(v["colors"][2]))
        save(icon, RP / f"textures/items/{signal}.png")
        atlas[signal] = {"textures": f"textures/items/{signal}"}
        write(BP / f"items/{signal}.json", item(f"{NS}:{v['id']}_signal", f"{v['name']} Signal", signal, "items", {}))
        write(BP / f"recipes/{signal}.json", {"format_version": "1.21.90", "minecraft:recipe_shapeless": {
            "description": {"identifier": f"{NS}:{v['id']}_signal"}, "tags": ["crafting_table"],
            "unlock": [{"item": f"minecraft:{v['recipe'][0]}"}],
            "ingredients": [{"item": f"minecraft:{i}"} for i in v["recipe"]],
            "result": {"item": f"{NS}:{v['id']}_signal"}}})
        lang += [f"entity.{ident}.name={v['name']}", f"item.spawn_egg.entity.{ident}.name=Summon {v['name']}"]
    write(RP / "texts/languages.json", ["en_US"])
    write(RP / "texts/en_US.lang", "\n".join(lang) + "\n")

def main():
    roster = json.loads((SRC / "roster.json").read_text())
    shutil.rmtree(PACKS, ignore_errors=True)
    atlas = {}
    description = f"{len(roster)} original superheroes. Open the Hero Dossier to suit up."

    write(BP / "manifest.json", manifest("bp", "Original Heroes (Behaviour)", description, [
        {"type": "data", "uuid": uid("bp-data"), "version": VERSION},
        {"type": "script", "language": "javascript", "entry": "scripts/main.js",
         "uuid": uid("bp-script"), "version": VERSION}], [
        {"module_name": "@minecraft/server", "version": "2.0.0"},
        {"module_name": "@minecraft/server-ui", "version": "2.0.0"},
        {"uuid": uid("rp-header"), "version": VERSION}]))
    write(RP / "manifest.json", manifest("rp", "Original Heroes (Resources)", description, [
        {"type": "resources", "uuid": uid("rp-data"), "version": VERSION}], []))

    for hero in roster:
        one, two = paint(hero, EMBLEMS)
        textures = {1: f"textures/models/armor/{NS}_{hero['id']}_1",
                    2: f"textures/models/armor/{NS}_{hero['id']}_2"}
        save(one, RP / (textures[1] + ".png"))
        save(two, RP / (textures[2] + ".png"))
        for piece, (label, slot, protection, geometry, variable, layer) in PIECES.items():
            key = f"{NS}_{hero['id']}_{piece}"
            identifier = f"{NS}:{hero['id']}_{piece}"
            save(piece_icon(hero, piece), RP / f"textures/items/{key}.png")
            atlas[key] = {"textures": f"textures/items/{key}"}
            write(BP / f"items/{key}.json", item(identifier, f"{hero['name']} {label}", key, "equipment",
                  {"minecraft:wearable": {"slot": slot, "protection": protection}}))
            write(RP / f"attachables/{key}.json",
                  attachable(identifier, geometry, variable, textures[layer]))

    for tool, name in (("dossier", "Hero Dossier"), ("power", "Power Core")):
        key = f"{NS}_{tool}"
        save(tool_icon(tool), RP / f"textures/items/{key}.png")
        atlas[key] = {"textures": f"textures/items/{key}"}
        write(BP / f"items/{key}.json", item(f"{NS}:{tool}", name, key, "items", {}))

    write(BP / "recipes/dossier.json", {"format_version": "1.21.90", "minecraft:recipe_shapeless": {
        "description": {"identifier": f"{NS}:dossier"}, "tags": ["crafting_table"],
        "unlock": [{"item": "minecraft:paper"}],
        "ingredients": [{"item": "minecraft:paper"}, {"item": "minecraft:redstone"}],
        "result": {"item": f"{NS}:dossier"}}})
    villains = json.loads((SRC / "villains.json").read_text())
    build_villains(villains, atlas)
    write(RP / "textures/item_texture.json",
          {"resource_pack_name": "original_heroes", "texture_name": "atlas.items", "texture_data": atlas})

    shutil.copytree(SRC / "scripts", BP / "scripts")
    write(BP / "scripts/roster.js", "// Generated from src/roster.json\nexport const HEROES = "
          + json.dumps(roster, indent=2) + ";\n")

    write(BP / "scripts/villaindata.js", "// Generated from src/villains.json\nexport const VILLAINS = "
          + json.dumps(villains, indent=2) + ";\n")

    icon = tool_icon("dossier").resize((128, 128), Image.NEAREST)
    save(icon, BP / "pack_icon.png")
    save(icon, RP / "pack_icon.png")

    DIST.mkdir(exist_ok=True)
    with zipfile.ZipFile(DIST / "OriginalHeroes.mcaddon", "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(PACKS.rglob("*")):
            if f.is_file():
                z.write(f, f.relative_to(PACKS))
    print(f"built {len(roster)} heroes")

if __name__ == "__main__":
    main()
