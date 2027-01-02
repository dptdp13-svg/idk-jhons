// Run every hero's abilities against a fake game to catch runtime mistakes.
import { readFileSync, writeFileSync, mkdirSync } from "fs";
mkdirSync("sim", { recursive: true });
const stub = `
export const handlers = {}; export const intervals = []; export const players = [];
const sig = (n) => ({ subscribe: (f) => { const prev = handlers[n]; handlers[n] = prev ? (e) => { prev(e); f(e); } : f; } });
export const store = {};
export const system = { afterEvents: { scriptEventReceive: sig('script') }, currentTick: 0, runInterval: (f) => intervals.push(f), runTimeout: (f) => f(), runJob: (g) => { for (const _ of g); } };
export const world = { getDynamicProperty: (k) => store[k], setDynamicProperty: (k, v) => { store[k] = v; }, getDefaultSpawnLocation: () => ({ x: 1e7, y: 64, z: 1e7 }), getDifficulty: () => 'Normal', afterEvents: { itemUse: sig("use"), playerSpawn: sig("spawn"), playerLeave: sig("leave"), entityHurt: sig("hurt"), entityDie: sig("die") }, getAllPlayers: () => players, getAbsoluteTime: () => system.currentTick, sendMessage(){}, getDimension: (id) => dims[id] };
export const dims = {};
for (const id of ['overworld','nether','the_end']) dims[id] = { getEntities: () => [], getPlayers: () => [] };
export class BlockVolume { constructor(a, b) { this.a = a; this.b = b; } }
export const Difficulty = { Peaceful: 'Peaceful' };
export class ItemStack { constructor(typeId) { this.typeId = typeId; } }
export const GameMode = { Creative: 'Creative', Spectator: 'Spectator' };
export const ItemLockMode = { slot: "slot" };
export const answers = []; export const bodies = []; export class ActionFormData { title(){return this} body(t){bodies.push(t);return this} button(){return this} async show(){return answers.length ? {selection: answers.shift()} : {canceled:true}} }
`;
writeFileSync("sim/stub.mjs", stub);
writeFileSync("sim/main.mjs", readFileSync("main.js", "utf8").replaceAll('"@minecraft/server-ui"', '"./stub.mjs"').replaceAll('"@minecraft/server"', '"./stub.mjs"').replace('"./roster.js"', '"./roster.mjs"').replace('"./villaindata.js"', '"./villaindata.mjs"').replace('"./villains.js"', '"./villains.mjs"').replace('"./lairs.js"', '"./lairs.mjs"'));
for (const f of ["villains","villaindata","lairs","layouts"]) writeFileSync(`sim/${f}.mjs`, readFileSync(`${f}.js`, "utf8").replaceAll('"@minecraft/server"', '"./stub.mjs"').replace('"./villaindata.js"', '"./villaindata.mjs"').replace('"./layouts.js"', '"./layouts.mjs"'));
writeFileSync("sim/roster.mjs", readFileSync("roster.js", "utf8"));
const s = await import("./sim/stub.mjs"); await import("./sim/main.mjs"); const { HEROES } = await import("./sim/roster.mjs");
const p0 = { x: 0, y: 64, z: 0 };
const mob = { location: { x: 2, y: 64, z: 2 }, isValid: true, tryTeleport: () => true, hasTag: () => false, getComponent: (n) => (n === "minecraft:health" ? {} : undefined), applyDamage(){}, applyKnockback(){}, addEffect(){}, setOnFire(){} };
const dim = { id: "overworld", spawnParticle(){}, spawnEntity: () => ({ ...mob, remove(){}, addTag(){}, setDynamicProperty(){}, hasTag: () => true, getComponent: () => ({ tame(){} }) }), spawnItem(){}, getEntities: () => [mob], getPlayers: () => [player] };
let gear = {}, bag = [];
const player = { id: "1", typeId: "minecraft:player", isSneaking: false, location: p0, dimension: dim,
  getComponent: (n) => n.endsWith("equippable") ? { getEquipment: (k) => gear[k], setEquipment: (k, v) => { gear[k] = v; } }
    : n.endsWith("health") ? { currentValue: 10, effectiveMax: 20, setCurrentValue(){} }
    : { container: { size: bag.length, getItem: (i) => bag[i], addItem: (x) => { bag.push(x); } } },
  getViewDirection: () => ({ x: 0, y: 0, z: 1 }), getHeadLocation: () => ({ x: 0, y: 65.6, z: 0 }),
  getEntitiesFromViewDirection: () => [{ entity: mob, distance: 3 }], getBlockFromViewDirection: () => ({ block: { x: 0, y: 66, z: 12, location: { x: 0, y: 66, z: 12 } } }),
  applyKnockback(){}, tryTeleport: () => true, teleport(){}, playSound(){}, sendMessage(){}, addEffect(){}, removeEffect(){}, getEffect(){},
  onScreenDisplay: { setActionBar(){} } };
s.players.push(player);
for (const id of ["overworld","nether","the_end"]) s.dims[id] = { getEntities: () => [], getPlayers: () => [] };
player.getGameMode = () => "Survival";
const errors = [];
for (const h of HEROES) {
  gear = Object.fromEntries([["Head","helmet"],["Chest","chest"],["Legs","legs"],["Feet","boots"]].map(([k, v]) => [k, { typeId: `ah:${h.id}_${v}` }]));
  for (const sneak of [false, true]) {
    player.isSneaking = sneak; s.system.currentTick += 10000;
    for (const f of s.intervals) f();
    try { s.handlers.use({ source: player, itemStack: { typeId: "ah:power" } }); for (const f of s.intervals) f(); }
    catch (e) { errors.push(`${h.id} ${sneak}: ${e.message}`); }
  }
}
console.log(errors.length ? errors : `all ${HEROES.length} heroes, both powers: no errors`);

// unlock flow: locked -> not claimable -> earn it -> claim -> items consumed
const assert = (await import("assert")).default;
const props = {}; let mode = "Survival";
Object.assign(player, { getGameMode: () => mode, getDynamicProperty: (k) => props[k], setDynamicProperty: (k, v) => { props[k] = v; } });
const slots = [];
const inv = { container: { size: 36, getItem: (i) => slots[i] && { ...slots[i] }, setItem: (i, v) => { slots[i] = v; }, addItem: (x) => { slots.push(x); } } };
const base = player.getComponent;
player.getComponent = (n) => n.endsWith("inventory") ? inv : base(n);
const hero = HEROES[0], tick = () => new Promise((r) => setTimeout(r, 10));
const claim = async () => { s.answers.push(0, 0, 0); s.handlers.use({ source: player, itemStack: { typeId: "ah:dossier" } }); await tick(); };
await claim(); assert(!props[`ah:has:${hero.id}`]);
for (const [m, n] of Object.entries(hero.unlock.kills)) for (let i = 0; i < n; i++) s.handlers.die({ deadEntity: { typeId: "minecraft:" + m }, damageSource: { damagingEntity: player } });
for (const [i, n] of Object.entries(hero.unlock.items)) slots.push({ typeId: "minecraft:" + i, amount: n + 3 });
await claim(); assert.equal(props[`ah:has:${hero.id}`], true); assert.equal(slots[0].amount, 3);
console.log("unlock flow OK for", hero.name);

// every boss runs each of its moves, enraged and not
const { VILLAINS } = await import("./sim/villaindata.mjs");
for (const v of VILLAINS) {
  let hp = v.health, hits = 0, spawned = 0;
  const boss = { id: v.id, typeId: "ah:" + v.id, location: p0, addEffect(){}, tryTeleport: () => true,
    getComponent: () => ({ get currentValue() { return hp; }, effectiveMax: v.health, setCurrentValue(){} }),
    dimension: { spawnParticle(){}, spawnEntity: () => spawned++, getEntities: () => [] } };
  const target = { ...player, location: { x: 1, y: 64, z: 1 }, applyDamage: () => hits++, setOnFire(){} };
  s.dims.overworld = { getEntities: (q) => (q.tags ? [] : [boss]), getPlayers: () => [target] };
  for (let i = 0; i < v.moves.length * 2; i++) { hp = i % 2 ? v.health / 4 : v.health; s.system.currentTick += 10000; for (const f of s.intervals) f(); }
  assert(hits > 0, v.id);
  console.log("boss OK:", v.name, "hits", hits, "minions", spawned);
}

// structures: walk into range of a planned site, it builds, then the villain spawns once
const L = await import("./sim/lairs.mjs"); const { layout, RADIUS } = await import("./sim/layouts.mjs");
const data = await import("@minecraft/vanilla-data"); const known = new Set(Object.values(data.MinecraftBlockTypes));
for (const kind of [...VILLAINS.map((v) => v.id), "outpost", "meteor", "training", "lab", "monument"]) {
  const ops = layout(kind);
  for (const [x1, y1, z1, x2, y2, z2, block] of ops) {
    assert(x1 <= x2 && y1 <= y2 && z1 <= z2 && Math.max(-x1, x2, -z1, z2) <= RADIUS, kind);
    assert(known.has(block), kind + " unknown block " + block);
  }
  console.log(kind, "fills", ops.length);
}
let cx = 0; while (L.PLACES[L.plan(cx, 0).kind]) cx++;
const site = L.plan(cx, 0); let fills = 0, spawned = [], chest = [], surface = "minecraft:grass_block";
const world3 = { id: "minecraft:overworld", heightRange: { max: 320 }, fillBlocks: () => fills++, setBlockType(){}, spawnEntity: (t) => spawned.push(t),
  getTopmostBlock: () => ({ y: 70, typeId: surface }), getBlock: () => ({ getComponent: () => ({ container: { addItem: (i) => chest.push(i) } }) }) };
const explorer = { dimension: world3, location: { x: site.x + 40, y: 71, z: site.z }, getSpawnPoint: () => undefined, getDynamicProperty(){}, getComponent: () => undefined };
s.players.length = 0; s.players.push(explorer);
const scan = () => s.intervals.forEach((f) => { if (f.toString().includes("visit(")) f(); });
surface = "minecraft:oak_planks"; scan(); assert.equal(fills, 0, "must not build on player blocks");
delete s.store[`ah:cell:${cx},0`]; surface = "minecraft:grass_block"; scan(); assert(fills > 0 && chest.length > 0);
explorer.location = { x: site.x, y: 71, z: site.z }; scan(); scan(); assert.deepEqual(spawned, ["ah:" + site.kind]);
console.log("structures OK:", site.kind, "fills", fills);
// tracker: sorted, one entry per kind, and reachable from the menu
const sites = L.nearestSites({ location: { x: 0, y: 70, z: 0 } });
assert(sites.length >= 8 && new Set(sites.map((x) => x.kind)).size === sites.length);
assert(sites.every((x, i) => !i || sites[i - 1].distance <= x.distance) && sites.every((x) => x.direction));
const bodies = []; const F = s.ActionFormData.prototype, body = F.body; F.body = function (t) { bodies.push(t); return this; };
dim.id = "minecraft:overworld";
for (const pick of [5, 6]) { s.answers.length = 0; s.answers.push(pick); s.handlers.use({ source: player, itemStack: { typeId: "ah:dossier" } }); await tick(); }
assert(bodies.some((t) => t.includes("blocks")) && bodies.some((t) => t.includes("Getting a hero")));
F.body = body; console.log("tracker and help OK:", sites.length, "sites");

// fixes: pets are spared, and a villain killed by a helper still counts for the player
const hits = []; const pet = { ...mob, applyDamage: () => hits.push("pet"), getComponent: (n) => n === "minecraft:is_tamed" ? {} : undefined };
const foe = { ...mob, applyDamage: () => hits.push("foe") };
const smasher = HEROES.find((h) => h.primary.type === "smash");
const base2 = player.getComponent;
gear = Object.fromEntries([["Head","helmet"],["Chest","chest"],["Legs","legs"],["Feet","boots"]].map(([k, v]) => [k, { typeId: `ah:${smasher.id}_${v}` }]));
dim.getEntities = () => [pet, foe]; player.isSneaking = false; s.system.currentTick += 100000;
s.handlers.use({ source: player, itemStack: { typeId: "ah:power" } });
assert.deepEqual(hits, ["foe"]);
s.handlers.die({ deadEntity: { id: "v", typeId: "ah:ironmaw", location: p0, dimension: { getPlayers: () => [player] } }, damageSource: {} });
assert.equal(props["ah:kills:ah:ironmaw"], 1);
console.log("bug fixes OK");
// hovering flyer: sneak-use attacks; looking straight down lands
const flyer = HEROES.find((h) => h.secondary.type === "flight" && h.primary.type === "bolt");
gear = Object.fromEntries([["Head","helmet"],["Chest","chest"],["Legs","legs"],["Feet","boots"]].map(([k, v]) => [k, { typeId: `ah:${flyer.id}_${v}` }]));
let bar = ""; player.onScreenDisplay = { setActionBar: (t) => { bar = t; } };
const press = () => { s.system.currentTick += 100000; s.handlers.use({ source: player, itemStack: { typeId: "ah:power" } }); return bar; };
player.isSneaking = true;
s.handlers.die({ deadEntity: { id: player.id, typeId: "minecraft:player" }, damageSource: {} }); // start on the ground
assert(press().startsWith("Flight on"));
assert(press().includes(flyer.primary.label));
player.getViewDirection = () => ({ x: 0, y: -1, z: 0 });
assert.equal(press(), "Flight off");
console.log("hover attack and landing OK:", flyer.name);
// a built loot site stays on the tracker and never spawns anything
let px = 0; while (!L.PLACES[L.plan(px, 5).kind]) px++;
const place = L.plan(px, 5); spawned.length = 0; surface = "minecraft:grass_block";
explorer.location = { x: place.x + 40, y: 71, z: place.z }; s.players.length = 0; s.players.push(explorer); scan();
explorer.location = { x: place.x, y: 71, z: place.z }; scan();
assert.equal(spawned.length, 0);
assert(L.nearestSites(explorer).some((x) => x.kind === place.kind && x.built && x.distance === 0));
console.log("loot site tracked OK:", place.kind);

// a mob that burns to death still counts for whoever hit it last, but not for long
const burnt = (id) => ({ id, typeId: "minecraft:zombie", location: p0, dimension: dim });
const before = Number(props["ah:kills:zombie"] ?? 0);
s.handlers.hurt({ hurtEntity: burnt("z1"), damageSource: { damagingEntity: player } });
s.handlers.die({ deadEntity: burnt("z1"), damageSource: {} });
assert.equal(props["ah:kills:zombie"], before + 1);
s.handlers.hurt({ hurtEntity: burnt("z2"), damageSource: { damagingEntity: player } });
s.system.currentTick += 500;
s.handlers.die({ deadEntity: burnt("z2"), damageSource: {} });
assert.equal(props["ah:kills:zombie"], before + 1);
console.log("burn kills counted OK");

// a summoned helper's kill counts for its owner; a wild mob's does not
const helper = (tag) => ({ typeId: "minecraft:wolf", hasTag: () => tag, getDynamicProperty: () => player.id });
const count = () => Number(props["ah:kills:zombie"] ?? 0);
s.players.length = 0; s.players.push(player);
let was = count();
s.handlers.die({ deadEntity: burnt("z3"), damageSource: { damagingEntity: helper(true) } });
assert.equal(count(), was + 1);
s.handlers.die({ deadEntity: burnt("z4"), damageSource: { damagingEntity: helper(false) } });
assert.equal(count(), was + 1);
console.log("helper kills counted OK");

// lightning is refused at your own feet and allowed at range
const storm = HEROES.find((h) => h.primary.type === "lightning" || h.secondary.type === "lightning");
assert(storm);
gear = Object.fromEntries([["Head","helmet"],["Chest","chest"],["Legs","legs"],["Feet","boots"]].map(([k, v]) => [k, { typeId: `ah:${storm.id}_${v}` }]));
const struck = []; const spawn = dim.spawnEntity; dim.spawnEntity = (id) => { struck.push(id); return spawn(id); };
player.location = p0; player.isSneaking = storm.secondary.type === "lightning";
const aim = (at) => { struck.length = 0; s.system.currentTick += 100000; player.getEntitiesFromViewDirection = () => [{ entity: { ...mob, location: at }, distance: 1 }]; s.handlers.use({ source: player, itemStack: { typeId: "ah:power" } }); };
aim({ x: 1, y: 64, z: 1 }); assert.deepEqual(struck, []);
aim({ x: 20, y: 64, z: 0 }); assert.deepEqual(struck, ["minecraft:lightning_bolt"]);
console.log("lightning range OK:", storm.name);

// always-on powers must not overwrite a stronger boost, but do return afterwards
const tough = HEROES.find((h) => h.passives.some(([e]) => e === "resistance"));
gear = Object.fromEntries([["Head","helmet"],["Chest","chest"],["Legs","legs"],["Feet","boots"]].map(([k, v]) => [k, { typeId: `ah:${tough.id}_${v}` }]));
const active = {}; s.players.length = 0; s.players.push(player);
player.getEffect = (e) => active[e];
player.addEffect = (e, duration, o = {}) => { active[e] = { duration, amplifier: o.amplifier ?? 0 }; };
const beat = () => { for (const f of s.intervals) f(); };
active.resistance = { duration: 100, amplifier: 3 }; beat();
assert.equal(active.resistance.amplifier, 3);
delete active.resistance; beat();
assert.equal(active.resistance.duration, 300);
console.log("boosts survive passives OK:", tough.name);

// the tracker counts and marks beaten villains
props["ah:kills:ah:ironmaw"] = 1; player.location = p0; dim.id = "minecraft:overworld";
s.bodies.length = 0; s.answers.length = 0; s.answers.push(5);
s.handlers.use({ source: player, itemStack: { typeId: "ah:dossier" } }); await tick();
const seen = s.bodies.find((b) => b.startsWith("Villains beaten"));
assert(seen, "tracker body missing");
assert(seen.startsWith("Villains beaten: 1/10"));
assert(/Ironmaw[^\n]*\(beaten\)/.test(seen) || !seen.includes("Ironmaw"));
console.log("tracker shows beaten villains OK");

// healing reaches summoned helpers and pets, never wild mobs
const medic = HEROES.find((h) => h.primary.type === "heal" || h.secondary.type === "heal");
gear = Object.fromEntries([["Head","helmet"],["Chest","chest"],["Legs","legs"],["Feet","boots"]].map(([k, v]) => [k, { typeId: `ah:${medic.id}_${v}` }]));
const healed = [];
const creature = (name, tagged, tamed) => ({ ...mob, hasTag: () => tagged, getComponent: (n) => (n === "minecraft:is_tamed" && tamed ? {} : undefined), addEffect: () => healed.push(name) });
dim.getEntities = () => [creature("helper", true, false), creature("pet", false, true), creature("wild", false, false)];
dim.getPlayers = () => []; player.isSneaking = medic.secondary.type === "heal"; s.system.currentTick += 100000;
s.handlers.use({ source: player, itemStack: { typeId: "ah:power" } });
assert.deepEqual(healed, ["helper", "pet"]);
console.log("healing helpers OK:", medic.name);
