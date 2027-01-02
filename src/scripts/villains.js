// Boss behaviour: special moves on a timer, and an enraged phase below half health.
import { world, system, GameMode, Difficulty } from "@minecraft/server";
import { VILLAINS } from "./villaindata.js";

const BY_TYPE = new Map(VILLAINS.map((v) => [`ah:${v.id}`, v]));
const ready = new Map(); // entity id -> tick of next move
const turn = new Map(); // entity id -> index into moves

function particle(dimension, id, at) {
  try { dimension.spawnParticle(id, at); } catch { /* unloaded chunk */ }
}

function hurt(player, amount, boss) {
  player.applyDamage(amount, { cause: "entityAttack", damagingEntity: boss });
}

function line(boss, to, id) {
  const from = boss.location;
  for (let i = 1; i <= 16; i++) {
    const t = i / 16;
    particle(boss.dimension, id, { x: from.x + (to.x - from.x) * t, y: from.y + 1.5 + (to.y - from.y - 0.5) * t, z: from.z + (to.z - from.z) * t });
  }
}

const MOVES = {
  slam(boss, targets) {
    particle(boss.dimension, "minecraft:large_explosion", boss.location);
    for (const p of targets) {
      const dx = p.location.x - boss.location.x, dz = p.location.z - boss.location.z;
      const len = Math.hypot(dx, dz);
      if (len > 7) continue;
      hurt(p, 10, boss);
      p.applyKnockback({ x: (dx / (len || 1)) * 1.8, z: (dz / (len || 1)) * 1.8 }, 0.7);
    }
  },
  zap(boss, targets) {
    line(boss, targets[0].location, "minecraft:electric_spark_particle");
    hurt(targets[0], 8, boss);
  },
  chill(boss, targets) {
    for (const p of targets) {
      particle(boss.dimension, "minecraft:snowflake_particle", p.location);
      p.addEffect("slowness", 100, { amplifier: 2 });
      p.addEffect("mining_fatigue", 100, { amplifier: 1 });
      hurt(p, 4, boss);
    }
  },
  drain(boss, targets) {
    line(boss, targets[0].location, "minecraft:endrod");
    hurt(targets[0], 7, boss);
    const health = boss.getComponent("minecraft:health");
    health.setCurrentValue(Math.min(health.effectiveMax, health.currentValue + 20));
  },
  venom(boss, targets) {
    for (const p of targets) {
      particle(boss.dimension, "minecraft:villager_happy", p.location);
      p.addEffect("poison", 100, { amplifier: 1 });
    }
    line(boss, targets[0].location, "minecraft:villager_happy");
    hurt(targets[0], 4, boss);
  },
  burn(boss, targets) {
    for (const p of targets) {
      line(boss, p.location, "minecraft:basic_flame_particle");
      p.setOnFire(5, true);
      hurt(p, 4, boss);
    }
  },
  blind(boss, targets) {
    for (const p of targets) {
      p.addEffect("blindness", 80);
      p.addEffect("hunger", 120, { amplifier: 1 });
      hurt(p, 3, boss);
    }
  },
  lift(boss, targets) {
    for (const p of targets) {
      p.addEffect("levitation", 60, { amplifier: 2 });
      particle(boss.dimension, "minecraft:endrod", p.location);
      hurt(p, 4, boss);
    }
  },
  blink(boss, targets) {
    const p = targets[0], dir = p.getViewDirection();
    boss.tryTeleport({ x: p.location.x - dir.x * 2, y: p.location.y, z: p.location.z - dir.z * 2 }, { checkForBlocks: true });
  },
  minions(boss, _targets, villain) {
    const near = boss.dimension.getEntities({ location: boss.location, maxDistance: 24, type: villain.minion });
    for (let i = near.length; i < Math.min(near.length + 2, 4); i++) {
      boss.dimension.spawnEntity(villain.minion, { x: boss.location.x + (i % 2 ? 2 : -2), y: boss.location.y, z: boss.location.z });
    }
  },
};

/** Use a signal: spawn its villain a few blocks in front of the player. */
export function summonVillain(player, typeId) {
  const villain = VILLAINS.find((v) => `ah:${v.id}_signal` === typeId);
  if (!villain) return false;
  if (world.getDifficulty() === Difficulty.Peaceful) {
    player.sendMessage("§cVillains cannot appear on Peaceful. Your signal was not used.");
    return true;
  }
  const dir = player.getViewDirection(), flat = Math.hypot(dir.x, dir.z) || 1;
  const at = { x: player.location.x + (dir.x / flat) * 6, y: player.location.y + 1, z: player.location.z + (dir.z / flat) * 6 };
  try {
    player.dimension.spawnEntity(`ah:${villain.id}`, at);
  } catch {
    player.sendMessage("§cThere is no room to summon here. Your signal was not used.");
    return true;
  }
  if (player.getGameMode() !== GameMode.Creative) {
    player.getComponent("minecraft:equippable").setEquipment("Mainhand", undefined);
  }
  world.sendMessage(`§4${villain.name} has arrived!`);
  return true;
}

system.runInterval(() => {
  for (const id of ["overworld", "nether", "the_end"]) {
    const dimension = world.getDimension(id);
    for (const boss of dimension.getEntities({ families: ["ah_villain"] })) {
      const villain = BY_TYPE.get(boss.typeId);
      if (!villain) continue;
      const targets = dimension.getPlayers({ location: boss.location, maxDistance: 24, closest: 8 })
        .filter((p) => p.getGameMode() !== GameMode.Creative && p.getGameMode() !== GameMode.Spectator);
      if (!targets.length || system.currentTick < (ready.get(boss.id) ?? 0)) continue;
      const health = boss.getComponent("minecraft:health");
      const enraged = health.currentValue < health.effectiveMax / 2;
      if (enraged) boss.addEffect("speed", 200, { amplifier: 1 });
      const index = turn.get(boss.id) ?? 0;
      // book the next move first, so a move that fails is not retried every second
      turn.set(boss.id, index + 1);
      ready.set(boss.id, system.currentTick + villain.cooldown * (enraged ? 12 : 20));
      try { MOVES[villain.moves[index % villain.moves.length]](boss, targets, villain); }
      catch (error) { console.warn(`${villain.id}: ${error}`); }
    }
  }
}, 20);
