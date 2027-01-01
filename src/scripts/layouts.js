// Structure blueprints. Each returns fills [x1, y1, z1, x2, y2, z2, block],
// relative to the centre of the floor. Pure data, so it can be checked outside the game.
export const RADIUS = 10;
export const HEIGHT = 14;
const R = RADIUS;

export function layout(spec) {
  const { style, floor, wall, accent, light } = spec;
  const ops = [];
  const fill = (x1, y1, z1, x2, y2, z2, block) => ops.push([Math.min(x1, x2), Math.min(y1, y2), Math.min(z1, z2),
    Math.max(x1, x2), Math.max(y1, y2), Math.max(z1, z2), block]);
  const set = (x, y, z, block) => fill(x, y, z, x, y, z, block);
  const corners = (d, fn) => { for (const x of [-d, d]) for (const z of [-d, d]) fn(x, z); };
  const walls = (d, y1, y2, block) => {
    fill(-d, y1, -d, d, y2, -d, block); fill(-d, y1, d, d, y2, d, block);
    fill(-d, y1, -d, -d, y2, d, block); fill(d, y1, -d, d, y2, d, block);
  };
  fill(-R, 1, -R, R, HEIGHT, R, "minecraft:air");
  fill(-R, -2, -R, R, -1, R, wall); // foundation, so nothing floats on a slope
  fill(-R, 0, -R, R, 0, R, floor);

  if (style === "arena") {
    walls(R, 1, 3, wall);
    for (let i = -8; i <= 8; i += 4) for (const e of [-R, R]) { set(i, 4, e, accent); set(e, 4, i, accent); }
    corners(6, (x, z) => { fill(x, 1, z, x, 5, z, wall); set(x, 6, z, light); });
  } else if (style === "tower") {
    walls(7, 1, 9, wall);
    for (const y of [4, 7]) for (const e of [-7, 7]) { fill(-2, y, e, 2, y, e, accent); fill(e, y, -2, e, y, 2, accent); }
    corners(8, (x, z) => { fill(x, 1, z, x, 12, z, wall); set(x, 13, z, light); });
    corners(6, (x, z) => set(x, 1, z, light));
  } else if (style === "keep") {
    walls(9, 1, 5, wall);
    for (let i = -9; i <= 9; i += 2) for (const e of [-9, 9]) { set(i, 6, e, wall); set(e, 6, i, wall); }
    corners(9, (x, z) => { fill(x - Math.sign(x), 1, z - Math.sign(z), x, 8, z, wall); set(x, 9, z, light); });
    for (const x of [-9, 9]) fill(x, 3, -3, x, 3, 3, accent);
  } else if (style === "shrine") {
    fill(-9, 1, -9, 9, 1, 9, wall); fill(-8, 1, -8, 8, 1, 8, floor);
    corners(8, (x, z) => { fill(x - Math.sign(x), 1, z - Math.sign(z), x, 3, z, wall); fill(x, 4, z, x, 6, z, accent); set(x, 7, z, light); });
    for (const d of [5, 3]) corners(d, (x, z) => set(x, 1, z, accent));
  } else { // spires
    const tall = [9, 6, 11, 7, 10, 5, 12, 8];
    [[-9, 0], [-6, -6], [0, -9], [6, -6], [9, 0], [6, 6], [-6, 6], [-3, -9]].forEach(([x, z], i) => {
      fill(x - (x > 0 ? 1 : 0), 1, z - (z > 0 ? 1 : 0), x - (x > 0 ? 1 : 0), tall[i], z - (z > 0 ? 1 : 0), wall);
      set(x - (x > 0 ? 1 : 0), tall[i] + 1, z - (z > 0 ? 1 : 0), i % 2 ? accent : light);
    });
    corners(4, (x, z) => set(x, 1, z, light));
  }
  // a doorway on the south side, and the altar the villain waits on
  fill(-2, 1, 7, 2, 3, R, "minecraft:air");
  if (style === "shrine") fill(-2, 1, 8, 2, 1, 9, "minecraft:air");
  fill(-2, 0, -2, 2, 0, 2, wall);
  corners(2, (x, z) => set(x, 0, z, light === "minecraft:lantern" || light === "minecraft:soul_lantern" ? "minecraft:shroomlight" : light));
  return ops;
}

/** Where the loot chest goes: against the back of the structure. */
export const CHEST = { x: 0, y: 1, z: -5 };

export const OUTPOST = { style: "tower", floor: "minecraft:smooth_stone", wall: "minecraft:stone_bricks",
  accent: "minecraft:glass", light: "minecraft:sea_lantern" };
