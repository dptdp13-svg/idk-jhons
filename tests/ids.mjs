// every vanilla id the addon mentions must exist in the game's own data
import { readFileSync } from "fs";
import * as d from "@minecraft/vanilla-data";
const blocks = new Set(Object.values(d.MinecraftBlockTypes)), items = new Set(Object.values(d.MinecraftItemTypes)), mobs = new Set(Object.values(d.MinecraftEntityTypes));
const root = new URL("../../src/", import.meta.url);
const V = JSON.parse(readFileSync(new URL("villains.json", root))), H = JSON.parse(readFileSync(new URL("roster.json", root)));
const bad = []; const m = (x) => x.startsWith("minecraft:") || x.startsWith("ah:") ? x : "minecraft:" + x;
const need = (set, id, where) => { if (!id.startsWith("ah:") && !set.has(m(id))) bad.push(`${where}: ${id}`); };
for (const v of V) {
  need(mobs, v.minion, v.id);
  v.recipe.forEach((i) => need(items, i, v.id)); Object.keys(v.loot).forEach((i) => need(items, i, v.id));
}
for (const h of H) { Object.keys(h.unlock.items).forEach((i) => need(items, i, h.id)); Object.keys(h.unlock.kills).forEach((i) => need(mobs, i === "evocation_illager" ? "evocation_illager" : i, h.id)); }
console.log(bad.length ? bad : "all vanilla ids exist");
