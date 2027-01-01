"""Check that everything the packs refer to actually exists."""
import json
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent / "packs"
BP, RP = root / "BP", root / "RP"
load = lambda p: json.loads(p.read_text())
problems = []


def need(ok, what):
    if not ok:
        problems.append(what)


def texture(path, by):
    # vanilla textures (such as the armour glint) ship with the game
    if "glint" not in path:
        need((RP / f"{path}.png").is_file(), f"{by}: no texture {path}")


atlas = load(RP / "textures/item_texture.json")["texture_data"]
for key, entry in atlas.items():
    texture(entry["textures"], f"atlas {key}")

items = {}
for f in (BP / "items").glob("*.json"):
    body = load(f)["minecraft:item"]
    icon = body["components"]["minecraft:icon"]
    icon = icon if isinstance(icon, str) else icon.get("texture") or icon["textures"]["default"]
    need(icon in atlas, f"{f.name}: icon {icon} not in item_texture.json")
    items[body["description"]["identifier"]] = body

worn = set()
for f in (RP / "attachables").glob("*.json"):
    d = load(f)["minecraft:attachable"]["description"]
    worn.add(d["identifier"])
    need(d["identifier"] in items, f"{f.name}: no item for attachable")
    for path in d["textures"].values():
        texture(path, f.name)
for name, body in items.items():
    if "minecraft:wearable" in body["components"]:
        need(name in worn, f"{name}: wearable but has no attachable")

models = {g["description"]["identifier"] for f in (RP / "models").rglob("*.json")
          for g in load(f).get("minecraft:geometry", [])}
entities = {load(f)["minecraft:entity"]["description"]["identifier"]: load(f) for f in (BP / "entities").glob("*.json")}
seen = set()
for f in (RP / "entity").glob("*.json"):
    d = load(f)["minecraft:client_entity"]["description"]
    seen.add(d["identifier"])
    need(d["identifier"] in entities, f"{f.name}: no behaviour entity")
    for path in d["textures"].values():
        texture(path, f.name)
    for model in d["geometry"].values():
        # the built-in humanoid models ship with the game
        need(model in models or not model.startswith("geometry.ah."), f"{f.name}: no model {model}")
need(set(entities) == seen, f"entities without a look: {sorted(set(entities) - seen)}")

for name, body in entities.items():
    table = body["minecraft:entity"]["components"].get("minecraft:loot", {}).get("table")
    need(table is None or (BP / table).is_file(), f"{name}: no loot table {table}")

for f in (BP / "recipes").glob("*.json"):
    for recipe in load(f).values():
        if isinstance(recipe, dict):
            result = recipe["result"]["item"]
            need(result in items, f"{f.name}: makes unknown item {result}")

for manifest in (BP / "manifest.json", RP / "manifest.json"):
    for module in load(manifest)["modules"]:
        if module.get("entry"):
            need((manifest.parent / module["entry"]).is_file(), f"manifest: no script {module['entry']}")

if problems:
    raise SystemExit("\n".join(problems[:30]) + f"\n{len(problems)} broken links")
print(f"pack links OK: {len(items)} items, {len(entities)} villains")
