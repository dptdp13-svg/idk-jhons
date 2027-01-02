import { world, system, ItemStack, ItemLockMode, GameMode } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { HEROES } from "./roster.js";
import { VILLAINS } from "./villaindata.js";
import { summonVillain } from "./villains.js";
import { nearestSites, PLACES } from "./lairs.js";

const SLOTS = { Head: "helmet", Chest: "chest", Legs: "legs", Feet: "boots" };
const BY_ID = new Map(HEROES.map((h) => [h.id, h]));
const IGNORE = ["minecraft:item", "minecraft:xp_orb", "minecraft:armor_stand",
  "minecraft:villager_v2", "minecraft:wandering_trader", "minecraft:player",
  "minecraft:arrow", "minecraft:painting"];

const ALLY = "ah_ally"; // tag on summoned helpers
const cooldowns = new Map(); // "playerId:slot:heroId" -> tick when ready
const flying = new Set(); // player ids
const history = new Map(); // player id -> recent positions, for rewind

/** The hero whose full suit the player is wearing, if any. */
function heroOf(player) {
  const gear = player.getComponent("minecraft:equippable");
  const chest = gear?.getEquipment("Chest")?.typeId;
  const id = chest?.match(/^ah:(.+)_chest$/)?.[1];
  if (!id) return undefined;
  const full = Object.entries(SLOTS).every(
    ([slot, piece]) => gear.getEquipment(slot)?.typeId === `ah:${id}_${piece}`);
  return full ? BY_ID.get(id) : undefined;
}

function stow(player, stack) {
  const left = player.getComponent("minecraft:inventory").container.addItem(stack);
  if (left) player.dimension.spawnItem(left, player.location);
}

function ensureItem(player, typeId) {
  const box = player.getComponent("minecraft:inventory").container;
  for (let i = 0; i < box.size; i++) if (box.getItem(i)?.typeId === typeId) return;
  const stack = new ItemStack(typeId);
  stack.keepOnDeath = true;
  stow(player, stack);
}

function clearPowers(player, hero) {
  flying.delete(player.id);
  for (const [effect] of hero.passives) player.removeEffect(effect);
}

function suitDown(player) {
  const gear = player.getComponent("minecraft:equippable");
  const hero = heroOf(player);
  if (hero) clearPowers(player, hero);
  for (const slot of Object.keys(SLOTS)) {
    if (gear.getEquipment(slot)?.typeId.startsWith("ah:")) gear.setEquipment(slot, undefined);
  }
}

function suitUp(player, hero) {
  suitDown(player);
  const gear = player.getComponent("minecraft:equippable");
  for (const [slot, piece] of Object.entries(SLOTS)) {
    const worn = gear.getEquipment(slot);
    if (worn) stow(player, worn); // never destroy the player's own armour
    const stack = new ItemStack(`ah:${hero.id}_${piece}`);
    stack.lockMode = ItemLockMode.slot;
    stack.keepOnDeath = true;
    gear.setEquipment(slot, stack);
  }
  ensureItem(player, "ah:power");
  player.playSound("random.levelup");
  player.sendMessage(`§6${hero.name}§r: use the Power Core for §b${hero.primary.label}§r, ` +
    `sneak and use it for §b${hero.secondary.label}§r.`);
}

// ---- unlocking -------------------------------------------------------------

const HUNTED = new Set(HEROES.flatMap((h) => Object.keys(h.unlock.kills)));
const pretty = (id) => VILLAINS.find((v) => `ah:${v.id}` === id)?.name
  ?? (id === "evocation_illager" ? "evoker" : id.replaceAll("_", " "));
const read = (player, key) => Number(player.getDynamicProperty(key) ?? 0);
const isUnlocked = (player, hero) =>
  player.getGameMode() === GameMode.Creative || player.getDynamicProperty(`ah:has:${hero.id}`) === true;

function countItem(player, typeId) {
  const box = player.getComponent("minecraft:inventory").container;
  let total = 0;
  for (let i = 0; i < box.size; i++) {
    const stack = box.getItem(i);
    if (stack?.typeId === typeId) total += stack.amount;
  }
  return total;
}

function takeItem(player, typeId, amount) {
  const box = player.getComponent("minecraft:inventory").container;
  for (let i = 0; i < box.size && amount > 0; i++) {
    const stack = box.getItem(i);
    if (stack?.typeId !== typeId) continue;
    const used = Math.min(amount, stack.amount);
    amount -= used;
    if (used === stack.amount) box.setItem(i, undefined);
    else {
      stack.amount -= used;
      box.setItem(i, stack);
    }
  }
}

function progress(player, hero) {
  const rows = [
    ...Object.entries(hero.unlock.kills).map(([mob, need]) =>
      ({ text: `Defeat ${pretty(mob)}`, have: read(player, `ah:kills:${mob}`), need })),
    ...Object.entries(hero.unlock.items).map(([item, need]) =>
      ({ text: `Bring ${pretty(item)}`, have: countItem(player, `minecraft:${item}`), need })),
  ];
  return {
    ready: rows.every((r) => r.have >= r.need),
    text: rows.map((r) => `${r.have >= r.need ? "§a" : "§c"}${r.text}: ${Math.min(r.have, r.need)}/${r.need}§r`).join("\n"),
  };
}

async function openChallenge(player, hero) {
  const state = progress(player, hero);
  const card = await new ActionFormData().title(`${hero.name} (locked)`)
    .body(`${hero.tagline}\n\n§6${hero.unlock.tier} challenge§r\n${state.text}\n\nItems are used up when you claim.`)
    .button(state.ready ? "§2Claim hero" : "Not ready yet").button("Back").show(player);
  if (card.selection === 1) return openDossier(player);
  if (card.selection !== 0 || !progress(player, hero).ready) return;
  for (const [item, need] of Object.entries(hero.unlock.items)) takeItem(player, `minecraft:${item}`, need);
  player.setDynamicProperty(`ah:has:${hero.id}`, true);
  player.playSound("random.totem");
  player.sendMessage(`§6You unlocked ${hero.name}!§r Open the Hero Dossier to suit up.`);
}

const TIERS = ["Rookie", "Veteran", "Elite", "Legend"];

async function openDossier(player) {
  const menu = new ActionFormData().title("Hero Dossier").body("Choose a tier.");
  for (const tier of TIERS) {
    const list = HEROES.filter((h) => h.unlock.tier === tier);
    menu.button(`${tier}\n§8${list.filter((h) => isUnlocked(player, h)).length}/${list.length} unlocked`);
  }
  menu.button("§4Take off the suit");
  menu.button("Villain tracker");
  menu.button("How to play");
  const picked = await menu.show(player);
  if (picked.canceled || picked.selection === undefined) return;
  if (picked.selection === TIERS.length) return suitDown(player);
  if (picked.selection === TIERS.length + 1) return showTracker(player);
  if (picked.selection === TIERS.length + 2) return showHelp(player);
  return openTier(player, TIERS[picked.selection]);
}

const HELP = [
  "§6Getting a hero§r", "Pick a tier, then a hero, to see its challenge. Defeat the mobs, carry the items and claim.", "",
  "§6Using powers§r", "Suit up, then use the Power Core. Sneak and use it for the second power.", "",
  "§6Flying§r", "Look where you want to go. Sneak to hover, and sneak-use to attack from the air. Look straight down and sneak-use to land.", "",
  "§6Villains§r", "Walk into a lair, or craft a signal. Legend heroes each need a villain beaten.", "",
  "§6Places to explore§r", "Outposts, craters, training courses, labs and halls of heroes all hold loot.",
].join("\n");

async function showHelp(player) {
  const reply = await new ActionFormData().title("How to play").body(HELP).button("Back").show(player);
  if (reply.selection === 0) return openDossier(player);
}

async function showTracker(player) {
  const name = (kind) => PLACES[kind]?.name ?? VILLAINS.find((v) => v.id === kind).name;
  const lines = player.dimension.id !== "minecraft:overworld" ? ["Lairs are only in the overworld."]
    : nearestSites(player).map((s) =>
      `§6${name(s.kind)}§r${s.built ? " §a(built)§r" : ""}` +
      `${read(player, `ah:kills:ah:${s.kind}`) ? " §2(beaten)§r" : ""}\n  ${s.distance} blocks ${s.direction}  (x ${s.x}, z ${s.z})`);
  const beaten = VILLAINS.filter((v) => read(player, `ah:kills:ah:${v.id}`)).length;
  lines.unshift(`Villains beaten: ${beaten}/${VILLAINS.length}\n`);
  const note = "\n\nSites not marked built may not appear if the ground there is unsuitable.";
  const reply = await new ActionFormData().title("Villain tracker").body(lines.join("\n") + note).button("Back").show(player);
  if (reply.selection === 0) return openDossier(player);
}

async function openTier(player, tier) {
  const list = HEROES.filter((h) => h.unlock.tier === tier);
  const form = new ActionFormData().title(`${tier} heroes`).body("Choose who you are today.");
  for (const hero of list) {
    form.button(isUnlocked(player, hero) ? `${hero.name}\n§2Unlocked` : `${hero.name}\n§4Locked`);
  }
  form.button("Back");
  const reply = await form.show(player);
  if (reply.canceled || reply.selection === undefined) return;
  const hero = list[reply.selection];
  if (!hero) return openDossier(player);
  if (!isUnlocked(player, hero)) return openChallenge(player, hero);
  const card = await new ActionFormData().title(hero.name)
    .body(`${hero.tagline}\n\n§bPower:§r ${hero.primary.label}\n§bSneak power:§r ${hero.secondary.label}`)
    .button("Suit up").button("Back").show(player);
  if (card.selection === 0) suitUp(player, hero);
  else if (card.selection === 1) openDossier(player);
}

// ---- abilities -------------------------------------------------------------

function particle(dimension, id, at) {
  try { dimension.spawnParticle(id, at); } catch { /* unloaded chunk */ }
}

function along(from, dir, distance) {
  return { x: from.x + dir.x * distance, y: from.y + dir.y * distance, z: from.z + dir.z * distance };
}

function foes(dimension, location, radius) {
  return dimension.getEntities({ location, maxDistance: radius, excludeTypes: IGNORE,
    excludeTags: [ALLY], excludeFamilies: ["inanimate"] }).filter((e) => !e.getComponent("minecraft:is_tamed"));
}

const nearby = (player, radius) => foes(player.dimension, player.location, radius);

function hurt(target, amount, player) {
  target.applyDamage(amount, { cause: "entityAttack", damagingEntity: player });
}

function shove(target, from, strength, up) {
  const dx = target.location.x - from.x, dz = target.location.z - from.z;
  const len = Math.hypot(dx, dz) || 1;
  try { target.applyKnockback({ x: (dx / len) * strength, z: (dz / len) * strength }, up); } catch { /* immovable */ }
}

function firstTarget(player, range) {
  return player.getEntitiesFromViewDirection({ maxDistance: range, excludeTypes: IGNORE, excludeTags: [ALLY],
    excludeFamilies: ["inanimate"] }).find((hit) => !hit.entity.getComponent("minecraft:is_tamed"));
}

function beam(player, ability, length) {
  const eye = player.getHeadLocation(), dir = player.getViewDirection();
  for (let i = 1; i < length; i += 0.8) particle(player.dimension, ability.particle, along(eye, dir, i));
}

function ring(player, ability) {
  const { x, y, z } = player.location;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, r = ability.radius * 0.7;
    particle(player.dimension, ability.particle, { x: x + Math.cos(a) * r, y: y + 0.5, z: z + Math.sin(a) * r });
  }
}

const softLanding = (player, seconds) =>
  player.addEffect("slow_falling", seconds * 20, { showParticles: false });

// Each ability returns false when it did nothing, so no cooldown is charged.
const ABILITIES = {
  meteor(player, a) {
    const at = firstTarget(player, a.range)?.entity.location
      ?? player.getBlockFromViewDirection({ maxDistance: a.range })?.block.location;
    if (!at) return false;
    for (let y = 12; y >= 0; y -= 0.8) particle(player.dimension, a.particle, { x: at.x, y: at.y + y, z: at.z });
    particle(player.dimension, "minecraft:large_explosion", at);
    for (const e of foes(player.dimension, at, a.radius)) {
      hurt(e, a.damage, player);
      if (e.isValid && a.fire) e.setOnFire(a.fire, true);
    }
    player.playSound("random.explode");
    return true;
  },
  barrage(player, a) {
    const targets = nearby(player, a.radius).filter((e) => e.getComponent("minecraft:health")).slice(0, a.targets);
    if (!targets.length) return false;
    const from = player.getHeadLocation();
    for (const e of targets) {
      const to = e.location;
      for (let i = 1; i <= 10; i++) {
        const t = i / 10;
        particle(player.dimension, a.particle, { x: from.x + (to.x - from.x) * t, y: from.y + (to.y + 1 - from.y) * t, z: from.z + (to.z - from.z) * t });
      }
      hurt(e, a.damage, player);
    }
    player.playSound("random.bow");
    return true;
  },
  yank(player, a) {
    const hit = firstTarget(player, a.range);
    if (!hit) return false;
    beam(player, a, hit.distance);
    shove(hit.entity, player.location, -Math.min(3, hit.distance * 0.18), 0.4); // negative pulls closer
    hurt(hit.entity, a.damage, player);
    return true;
  },
  swap(player, a) {
    const target = firstTarget(player, a.range)?.entity;
    if (!target) return false;
    const mine = player.location, theirs = target.location;
    if (!player.tryTeleport(theirs, { checkForBlocks: true })) return false;
    target.tryTeleport(mine, { checkForBlocks: true });
    player.playSound("mob.endermen.portal");
    return true;
  },
  frenzy(player, a) {
    for (const [effect, amplifier] of /** @type {[string, number][]} */ ([["strength", 2], ["speed", 2], ["haste", 2], ["resistance", 0]])) {
      player.addEffect(effect, a.duration * 20, { amplifier });
    }
    player.playSound("mob.ravager.roar");
    return true;
  },
  launch(player, a) {
    for (const e of nearby(player, a.radius)) {
      shove(e, player.location, 0.2, 1.4);
      hurt(e, a.damage, player);
    }
    ring(player, a);
    player.playSound("random.explode");
    return true;
  },
  swing(player) {
    const dir = player.getViewDirection();
    player.applyKnockback({ x: dir.x * 2.2, z: dir.z * 2.2 }, Math.max(0.5, dir.y + 0.6));
    for (let i = 1; i <= 10; i++) {
      particle(player.dimension, "minecraft:endrod", along(player.getHeadLocation(), { x: dir.x, y: dir.y + 0.5, z: dir.z }, i));
    }
    softLanding(player, 4);
    player.playSound("random.bow");
    return true;
  },
  vortex(player, a) {
    for (const e of nearby(player, a.radius)) {
      hurt(e, a.damage, player);
      if (e.isValid) shove(e, player.location, -1.4, 0.4); // negative pulls inward
    }
    ring(player, a);
    player.playSound("mob.endermen.portal");
    return true;
  },
  levitate(player, a) {
    for (const e of nearby(player, a.radius)) {
      e.addEffect("levitation", a.duration * 20, { amplifier: 2 });
      hurt(e, a.damage, player);
    }
    ring(player, a);
    return true;
  },
  summon(player, a) {
    for (let i = 0; i < a.count; i++) {
      const ally = player.dimension.spawnEntity(a.mob, along(player.location, { x: 1, y: 0, z: 0 }, i + 1));
      if (a.tame) ally.getComponent("minecraft:tameable")?.tame(player);
      ally.addTag(ALLY);
      ally.setDynamicProperty("ah:owner", player.id);
      ally.setDynamicProperty("ah:expires", world.getAbsoluteTime() + a.duration * 20);
    }
    return true;
  },
  bolt(player, a) {
    const hit = firstTarget(player, a.range);
    beam(player, a, hit?.distance ?? a.range);
    player.playSound("mob.blaze.shoot");
    if (!hit) return true;
    hurt(hit.entity, a.damage, player);
    if (!hit.entity.isValid) return true;
    if (a.fire) hit.entity.setOnFire(a.fire, true);
    if (a.slow) hit.entity.addEffect("slowness", a.slow * 20, { amplifier: 3 });
    return true;
  },
  drain(player, a) {
    const hit = firstTarget(player, a.range);
    if (!hit) return false;
    beam(player, a, hit.distance);
    hurt(hit.entity, a.damage, player);
    const health = player.getComponent("minecraft:health");
    health.setCurrentValue(Math.min(health.effectiveMax, health.currentValue + a.heal));
    return true;
  },
  smash(player, a) {
    for (const e of nearby(player, a.radius)) {
      hurt(e, a.damage, player);
      if (e.isValid) shove(e, player.location, a.push, 0.6);
    }
    ring(player, a);
    player.playSound("random.explode");
    return true;
  },
  wave(player, a) { return ABILITIES.smash(player, a); },
  freeze(player, a) {
    for (const e of nearby(player, a.radius)) {
      e.addEffect("slowness", a.duration * 20, { amplifier: 5 });
      e.addEffect("weakness", a.duration * 20, { amplifier: 1 });
      hurt(e, a.damage, player);
    }
    ring(player, a);
    player.playSound("random.glass");
    return true;
  },
  dash(player, a) {
    const dir = player.getViewDirection();
    player.applyKnockback({ x: dir.x * a.force, z: dir.z * a.force }, 0.25);
    for (let i = 1; i <= 8; i++) particle(player.dimension, a.particle, along(player.location, dir, i));
    for (const e of nearby(player, 4)) hurt(e, a.damage, player);
    return true;
  },
  leap(player, a) {
    const dir = player.getViewDirection();
    player.applyKnockback({ x: dir.x * a.force, z: dir.z * a.force }, a.up);
    softLanding(player, 5);
    return true;
  },
  grapple(player, a) {
    const hit = player.getBlockFromViewDirection({ maxDistance: a.range });
    if (!hit) return false;
    const to = hit.block.location, from = player.location;
    const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
    player.applyKnockback({ x: dx * 0.16, z: dz * 0.16 }, Math.min(2, Math.max(0.4, dy * 0.12 + 0.4)));
    softLanding(player, 5);
    player.playSound("random.bow");
    return true;
  },
  blink(player, a) {
    const eye = player.getHeadLocation(), dir = player.getViewDirection();
    const wall = player.getBlockFromViewDirection({ maxDistance: a.range });
    const reach = wall
      ? Math.hypot(wall.block.x - eye.x, wall.block.y - eye.y, wall.block.z - eye.z) - 1.5
      : a.range;
    for (let d = reach; d >= 2; d -= 1) {
      if (player.tryTeleport(along(player.location, dir, d), { checkForBlocks: true })) {
        player.playSound("mob.endermen.portal");
        return true;
      }
    }
    return false;
  },
  vanish(player, a) {
    player.addEffect("invisibility", a.duration * 20, { showParticles: false });
    player.addEffect("speed", a.duration * 20, { amplifier: 2, showParticles: false });
    return true;
  },
  shield(player, a) {
    player.addEffect("resistance", a.duration * 20, { amplifier: 3 });
    player.addEffect("absorption", a.duration * 20, { amplifier: 2 });
    return true;
  },
  heal(player, a) {
    const allies = player.dimension.getPlayers({ location: player.location, maxDistance: a.radius });
    const helpers = player.dimension.getEntities({ location: player.location, maxDistance: a.radius, excludeTypes: ["minecraft:player"] })
      .filter((e) => e.hasTag(ALLY) || e.getComponent("minecraft:is_tamed"));
    for (const e of [...allies, ...helpers]) e.addEffect("regeneration", 100, { amplifier: 2 });
    player.playSound("random.orb");
    return true;
  },
  lightning(player, a) {
    const target = firstTarget(player, a.range)?.entity.location
      ?? player.getBlockFromViewDirection({ maxDistance: a.range })?.block.location;
    if (!target) return false;
    const me = player.location;
    if (Math.hypot(target.x - me.x, target.y - me.y, target.z - me.z) < 5) {
      player.onScreenDisplay.setActionBar("Too close to call lightning");
      return false; // a bolt this near would hit you
    }
    player.dimension.spawnEntity("minecraft:lightning_bolt", target);
    return true;
  },
  rewind(player, a) {
    const past = history.get(player.id)?.[0];
    if (!past || past.dimension !== player.dimension.id) return false;
    player.teleport(past.location);
    const health = player.getComponent("minecraft:health");
    health.setCurrentValue(Math.min(health.effectiveMax, Math.max(health.currentValue, past.health)));
    player.playSound("mob.endermen.portal");
    return true;
  },
  flight(player) {
    if (flying.delete(player.id)) {
      softLanding(player, 8);
      player.onScreenDisplay.setActionBar("Flight off");
    } else {
      flying.add(player.id);
      player.onScreenDisplay.setActionBar("Flight on: sneak to hover. Look straight down and sneak-use to land");
    }
    return true;
  },
};

function usePower(player) {
  const hero = heroOf(player);
  if (!hero) {
    player.onScreenDisplay.setActionBar("Suit up with the Hero Dossier first");
    return;
  }
  // Hovering flyers are sneaking, so there sneak-use fires the first power; looking
  // straight down while doing it lands.
  const hovering = flying.has(player.id) && player.isSneaking && player.getViewDirection().y > -0.9;
  const slot = player.isSneaking && !hovering ? "secondary" : "primary";
  const ability = hero[slot];
  const key = `${player.id}:${slot}:${hero.id}`;
  const wait = (cooldowns.get(key) ?? 0) - system.currentTick;
  if (wait > 0) {
    player.onScreenDisplay.setActionBar(`${ability.label}: ${Math.ceil(wait / 20)}s`);
    return;
  }
  if (ABILITIES[ability.type](player, ability) === false) return;
  cooldowns.set(key, system.currentTick + ability.cooldown * 20);
  if (ability.type !== "flight") player.onScreenDisplay.setActionBar(`§b${ability.label}`);
}

// ---- events ----------------------------------------------------------------

world.afterEvents.itemUse.subscribe(({ source, itemStack }) => {
  if (itemStack.typeId === "ah:dossier") openDossier(source);
  else if (itemStack.typeId === "ah:power") usePower(source);
  else summonVillain(source, itemStack.typeId);
});

/** The player behind an attacker: the attacker itself, or whoever summoned it. */
function playerBehind(entity) {
  try {
    if (entity?.typeId === "minecraft:player") return entity;
    if (!entity?.hasTag(ALLY)) return undefined;
    const owner = entity.getDynamicProperty("ah:owner");
    return world.getAllPlayers().find((p) => p.id === owner);
  } catch { return undefined; } // attacker no longer loaded
}

// Fire and falls do not name a killer, so remember who hit each hunted mob last.
const lastHit = new Map(); // mob id -> { player, tick }
world.afterEvents.entityHurt.subscribe(({ hurtEntity, damageSource }) => {
  const by = playerBehind(damageSource.damagingEntity);
  if (!by) return;
  try {
    if (HUNTED.has(hurtEntity.typeId.replace("minecraft:", "").replace("_v2", ""))) {
      lastHit.set(hurtEntity.id, { player: by, tick: system.currentTick });
    }
  } catch { /* already gone */ }
});
system.runInterval(() => {
  for (const [id, hit] of lastHit) if (system.currentTick - hit.tick > 200) lastHit.delete(id);
}, 200);

// Count defeats for unlock challenges.
world.afterEvents.entityDie.subscribe(({ deadEntity, damageSource }) => {
  let mob;
  try { mob = deadEntity.typeId.replace("minecraft:", ""); } catch { return; }
  mob = mob.replace("_v2", "");
  if (!HUNTED.has(mob)) return;
  const recent = lastHit.get(deadEntity.id);
  lastHit.delete(deadEntity.id);
  const killer = playerBehind(damageSource.damagingEntity)
    ?? (recent && system.currentTick - recent.tick <= 200 ? recent.player : undefined);
  // everyone who was in a boss fight gets the credit, whatever landed the last hit
  let credited = killer ? [killer] : [];
  if (mob.startsWith("ah:")) {
    try { credited = deadEntity.dimension.getPlayers({ location: deadEntity.location, maxDistance: 48 }); } catch { /* gone */ }
  }
  for (const p of credited) p.setDynamicProperty(`ah:kills:${mob}`, read(p, `ah:kills:${mob}`) + 1);
});

world.afterEvents.playerSpawn.subscribe(({ player }) => {
  if (player.getDynamicProperty("ah:welcomed")) return;
  player.setDynamicProperty("ah:welcomed", true);
  ensureItem(player, "ah:dossier");
});

world.afterEvents.entityDie.subscribe(({ deadEntity }) => {
  flying.delete(deadEntity.id);
  history.delete(deadEntity.id);
});

world.afterEvents.playerLeave.subscribe(({ playerId }) => {
  flying.delete(playerId);
  history.delete(playerId);
});

// Passive powers, and position history for rewind.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const hero = heroOf(player);
    if (!hero) {
      flying.delete(player.id);
      continue;
    }
    for (const [effect, amplifier] of /** @type {[string, number][]} */ (hero.passives)) {
      // Never weaken a stronger boost (shield, frenzy, a potion), and only top up near
      // the end: night vision flickers under 200 ticks.
      const now = player.getEffect(effect);
      if (now && (now.amplifier > amplifier || (now.amplifier === amplifier && now.duration > 220))) continue;
      player.addEffect(effect, 300, { amplifier, showParticles: false });
    }
    if (hero.secondary.type === "rewind") {
      const trail = history.get(player.id) ?? [];
      trail.push({ location: player.location, dimension: player.dimension.id,
        health: player.getComponent("minecraft:health").currentValue });
      while (trail.length > hero.secondary.seconds) trail.shift();
      history.set(player.id, trail);
    }
  }
}, 20);

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    if (!flying.has(player.id)) continue;
    const dir = player.getViewDirection();
    const speed = player.isSneaking ? 0 : 0.9;
    player.applyKnockback({ x: dir.x * speed, z: dir.z * speed }, player.isSneaking ? 0.05 : dir.y * 0.7 + 0.08);
    softLanding(player, 2);
  }
}, 2);

// Send summoned helpers home when their time is up.
system.runInterval(() => {
  for (const id of ["overworld", "nether", "the_end"]) {
    for (const ally of world.getDimension(id).getEntities({ tags: [ALLY] })) {
      if (world.getAbsoluteTime() >= Number(ally.getDynamicProperty("ah:expires") ?? 0)) ally.remove();
    }
  }
}, 20);

// Wall climbing: hold jump while facing a wall.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    if (!player.isJumping || !heroOf(player)?.climb) continue;
    const wall = player.getBlockFromViewDirection({ maxDistance: 1.5 });
    if (!wall) continue;
    player.applyKnockback({ x: 0, z: 0 }, 0.35);
    softLanding(player, 2);
  }
}, 3);
