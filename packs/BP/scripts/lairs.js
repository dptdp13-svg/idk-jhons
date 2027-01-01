// Villain lairs and hero outposts appear in the overworld as players explore.
import { world, system, BlockVolume, ItemStack, Difficulty } from "@minecraft/server";
import { VILLAINS } from "./villaindata.js";
import { layout, CHEST, RADIUS, HEIGHT } from "./layouts.js";

const CELL = 320; // one structure at most per cell of this many blocks
const FAR = 1500; // The Unmaker only lives beyond this distance from spawn

/** Places without a villain, with what their chest holds. */
export const PLACES = {
  outpost: { name: "Hero outpost", loot: [["ah:dossier", 1], ["minecraft:bread", 12], ["minecraft:iron_ingot", 10], ["minecraft:emerald", 6]] },
  meteor: { name: "Meteor crater", loot: [["minecraft:amethyst_shard", 16], ["minecraft:diamond", 4], ["minecraft:crying_obsidian", 6]] },
  training: { name: "Training course", loot: [["minecraft:golden_apple", 3], ["minecraft:string", 24], ["minecraft:feather", 16]] },
  lab: { name: "Secret lab", loot: [["minecraft:redstone_block", 4], ["minecraft:copper_ingot", 32], ["minecraft:ender_pearl", 6]] },
  monument: { name: "Hall of heroes", loot: [["ah:dossier", 1], ["minecraft:emerald_block", 3], ["minecraft:gold_ingot", 16]] },
};

const NATURAL = new Set(["grass_block", "dirt", "coarse_dirt", "podzol", "mycelium", "dirt_with_roots",
  "rooted_dirt", "stone", "granite", "diorite", "andesite", "deepslate", "tuff", "gravel", "sand",
  "red_sand", "snow", "ice", "packed_ice", "mud", "clay", "moss_block", "pale_moss_block",
  "hardened_clay", "terracotta"].map((n) => `minecraft:${n}`));
// things that may sit on top of the ground and can be cleared
const GROWTH = /(leaves|_log|mushroom|flower|fern|bush|vine|sapling|cactus|short_grass|tall_grass|snow_layer|azalea|pumpkin|melon|poppy|dandelion|tulip|orchid|allium|bluet|daisy|cornflower|lily|leaf_litter|petals|reeds|bamboo|dry_grass)/;

function salt() {
  let value = world.getDynamicProperty("ah:salt");
  if (value === undefined) world.setDynamicProperty("ah:salt", value = Math.floor(Math.random() * 1e9));
  return Number(value);
}

function hash(a, b, c) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

/** What this cell holds and where. The same cell always gives the same answer. */
export function plan(cx, cz) {
  const s = salt();
  const x = cx * CELL + 64 + (hash(cx, cz, s) % (CELL - 128));
  const z = cz * CELL + 64 + (hash(cz, cx, s + 1) % (CELL - 128));
  const roll = hash(cx, cz, s + 2);
  if (roll % 3 === 0) {
    const places = Object.keys(PLACES);
    return { x, z, kind: places[(roll >>> 5) % places.length] };
  }
  const common = VILLAINS.filter((v) => v.id !== "unmaker");
  const far = Math.hypot(x, z) > FAR && roll % 7 === 0;
  return { x, z, kind: far ? "unmaker" : common[(roll >>> 3) % common.length].id };
}

/** Ground height at a column: a number, null if unsuitable, undefined if not loaded. */
function ground(dimension, x, z) {
  let block;
  try {
    block = dimension.getTopmostBlock({ x, z });
    while (block && (block.isAir || GROWTH.test(block.typeId))) block = block.below();
  } catch {
    return undefined; // chunk not loaded
  }
  if (!block) return undefined;
  return NATURAL.has(block.typeId) ? block.y : null;
}

/** Floor height for a site, checking every column so player builds are left alone. */
function survey(dimension, x, z) {
  const heights = [];
  for (let dx = -RADIUS; dx <= RADIUS; dx++) {
    for (let dz = -RADIUS; dz <= RADIUS; dz++) {
      const y = ground(dimension, x + dx, z + dz);
      if (y === undefined || y === null) return y;
      heights.push(y);
    }
  }
  heights.sort((a, b) => a - b);
  if (heights[heights.length - 1] - heights[0] > 7) return null;
  const y = heights[Math.floor(heights.length / 2)];
  return y + HEIGHT < dimension.heightRange.max ? y : null;
}

/** @returns {any[][]} */
function loot(kind) {
  if (PLACES[kind]) return PLACES[kind].loot;
  const villain = VILLAINS.find((v) => v.id === kind);
  return [["minecraft:diamond", 3], ["minecraft:golden_apple", 2], ["minecraft:emerald", 12],
    ...villain.recipe.slice(0, 2).map((item) => [`minecraft:${item}`, 1])];
}

/** Builds over several ticks so large structures do not stall the game. */
export function build(dimension, at, kind) {
  system.runJob(construct(dimension, at, kind));
}

function* construct(dimension, at, kind) {
  let count = 0;
  for (const [x1, y1, z1, x2, y2, z2, block] of layout(kind)) {
    try {
      dimension.fillBlocks(new BlockVolume(
        { x: at.x + x1, y: at.y + y1, z: at.z + z1 }, { x: at.x + x2, y: at.y + y2, z: at.z + z2 }), block);
    } catch (error) { console.warn(`lair ${kind}: ${block}: ${error}`); }
    if (++count % 40 === 0) yield;
  }
  const where = { x: at.x + CHEST.x, y: at.y + CHEST.y, z: at.z + CHEST.z };
  try {
    dimension.setBlockType(where, "minecraft:chest");
    const box = dimension.getBlock(where).getComponent("minecraft:inventory").container;
    for (const [item, amount] of loot(kind)) box.addItem(new ItemStack(item, amount));
  } catch (error) { console.warn(`lair ${kind}: chest not placed: ${error}`); } // walked out of range
}

const COMPASS = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"];

/** The nearest possible or already built lair for each villain and for outposts. */
export function nearestSites(player) {
  const { x: px, z: pz } = player.location;
  const best = new Map();
  for (let cx = Math.floor(px / CELL) - 6; cx <= Math.floor(px / CELL) + 6; cx++) {
    for (let cz = Math.floor(pz / CELL) - 6; cz <= Math.floor(pz / CELL) + 6; cz++) {
      const saved = world.getDynamicProperty(`ah:cell:${cx},${cz}`);
      if (saved === "none") continue; // unsuitable ground, or already dealt with
      let site = plan(cx, cz);
      if (saved !== undefined) {
        const [x, , z, kind] = String(saved).split(",");
        site = { x: Number(x), z: Number(z), kind };
      }
      const distance = Math.round(Math.hypot(site.x - px, site.z - pz));
      const turn = Math.round(Math.atan2(site.z - pz, site.x - px) / (Math.PI / 4));
      const found = { ...site, distance, direction: COMPASS[(turn + 8) % 8], built: saved !== undefined };
      if (!best.has(site.kind) || distance < best.get(site.kind).distance) best.set(site.kind, found);
    }
  }
  return [...best.values()].sort((a, b) => a.distance - b.distance);
}

function nearSpawn(player, site) {
  const spawns = [world.getDefaultSpawnLocation(), player.getSpawnPoint()];
  return spawns.some((s) => s && Math.hypot(s.x - site.x, s.z - site.z) < 160);
}

function visit(player, cx, cz) {
  const key = `ah:cell:${cx},${cz}`;
  const saved = world.getDynamicProperty(key);
  const dimension = player.dimension;
  if (saved === undefined) {
    const site = plan(cx, cz);
    const distance = Math.hypot(player.location.x - site.x, player.location.z - site.z);
    if (distance > 80 || distance < RADIUS + 8) return; // never build on top of someone
    if (nearSpawn(player, site)) return void world.setDynamicProperty(key, "none");
    const y = survey(dimension, site.x, site.z);
    if (y === undefined) return; // not loaded yet, try again later
    if (y === null) return void world.setDynamicProperty(key, "none");
    build(dimension, { x: site.x, y, z: site.z }, site.kind);
    world.setDynamicProperty(key, `${site.x},${y},${site.z},${site.kind}`);
    return;
  }
  if (saved === "none" || world.getDifficulty() === Difficulty.Peaceful) return;
  const [x, y, z, kind] = String(saved).split(",");
  if (PLACES[kind]) return; // nothing waits at a loot site
  const p = player.location;
  if (Math.hypot(p.x - Number(x), p.z - Number(z)) > 9 || Math.abs(p.y - Number(y)) > 8) return;
  dimension.spawnEntity(`ah:${kind}`, { x: Number(x) + 0.5, y: Number(y) + 1, z: Number(z) + 0.5 });
  world.setDynamicProperty(key, "none"); // each lair holds its villain once
  world.sendMessage(`§4${VILLAINS.find((v) => v.id === kind).name} was waiting!`);
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    if (player.dimension.id !== "minecraft:overworld") continue;
    const cx = Math.floor(player.location.x / CELL), cz = Math.floor(player.location.z / CELL);
    try { visit(player, cx, cz); } catch (error) { console.warn(`lair: ${error}`); }
  }
}, 40);

// Testing aid (needs cheats): /scriptevent ah:build ironmaw
system.afterEvents.scriptEventReceive.subscribe(({ id, message, sourceEntity }) => {
  if (id !== "ah:build" || !sourceEntity) return;
  const kind = message.trim();
  if (!PLACES[kind] && !VILLAINS.some((v) => v.id === kind)) {
    /** @type {any} */ (sourceEntity).sendMessage?.(`Use one of: ${Object.keys(PLACES).join(", ")}, ${VILLAINS.map((v) => v.id).join(", ")}`);
    return;
  }
  const p = sourceEntity.location;
  build(sourceEntity.dimension, { x: Math.floor(p.x) + RADIUS + 3, y: Math.floor(p.y) - 1, z: Math.floor(p.z) }, kind);
});
