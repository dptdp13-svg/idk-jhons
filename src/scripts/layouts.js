// Structure blueprints, sculpted block by block and then packed into fills
// [x1, y1, z1, x2, y2, z2, block], relative to the centre of the floor.
// Pure data (no game imports), so the shapes can be checked and drawn outside the game.
// North is -z; every structure is entered from the south (+z).
export const RADIUS = 15;
export const HEIGHT = 28;
export const CHEST = { x: 0, y: 1, z: -5 };
const R = RADIUS;

function canvas() {
  const map = new Map();
  const set = (x, y, z, b) => {
    x = Math.round(x); y = Math.round(y); z = Math.round(z);
    if (Math.abs(x) > R || Math.abs(z) > R || y > HEIGHT || y < -2) return;
    if (b) map.set(`${x},${y},${z}`, b); else map.delete(`${x},${y},${z}`);
  };
  const box = (x1, y1, z1, x2, y2, z2, b) => {
    for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++)
      for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++)
        for (let z = Math.min(z1, z2); z <= Math.max(z1, z2); z++) set(x, y, z, b);
  };
  /** A flat circle; `inner` above zero makes it a ring. */
  const disc = (cx, y, cz, r, b, inner = -1) => {
    for (let x = Math.floor(-r); x <= r; x++)
      for (let z = Math.floor(-r); z <= r; z++) {
        const d = Math.hypot(x, z);
        if (d <= r + 0.35 && d > inner) set(cx + x, y, cz + z, b);
      }
  };
  const cylinder = (cx, y1, y2, cz, r, b, inner) => { for (let y = y1; y <= y2; y++) disc(cx, y, cz, r, b, inner); };
  const cone = (cx, y, cz, r, h, b) => { for (let i = 0; i < h; i++) disc(cx, y + i, cz, r * (1 - i / h), b); };
  /** A thick straight line between two points. */
  const line = (a, z, b, thick = 0) => {
    const steps = Math.max(...a.map((v, i) => Math.abs(z[i] - v)), 1) * 2;
    for (let s = 0; s <= steps; s++) {
      const p = a.map((v, i) => Math.round(v + (z[i] - v) * (s / steps)));
      box(p[0] - thick, p[1], p[2] - thick, p[0] + thick, p[1], p[2] + thick, b);
    }
  };
  /** A smooth curve from a to c, pulled towards b. */
  const curve = (a, b, c, block, thick = 0) => {
    let last = a;
    for (let s = 1; s <= 12; s++) {
      const t = s / 12;
      const p = a.map((v, i) => Math.round(v * (1 - t) ** 2 + b[i] * 2 * t * (1 - t) + c[i] * t ** 2));
      line(last, p, block, thick);
      last = p;
    }
  };
  return { map, set, box, disc, cylinder, cone, line, curve };
}

/** Repeatable speckle so walls are not one flat colour. */
const mix = (x, y, z, n) => Math.abs((x * 73 + y * 151 + z * 283 + x * z * 7) % n) === 0;

const DESIGNS = {
  // A foundry fortress whose gate is a pair of iron jaws.
  ironmaw(c) {
    const wall = "deepslate_bricks", dark = "polished_deepslate", trim = "cut_copper";
    c.box(-13, 0, -13, 13, 0, 13, "smooth_stone");
    for (let i = -12; i <= 12; i++) {
      for (const [x, z] of [[i, -12], [i, 12], [-12, i], [12, i]]) {
        c.box(x, 1, z, x, 6, z, mix(x, 1, z, 5) ? "cracked_deepslate_bricks" : wall);
        c.set(x, 7, z, trim);
        if (i % 2 === 0) c.box(x, 8, z, x, 9, z, dark);
      }
    }
    for (const i of [-6, 0, 6]) for (const [x, z] of [[i, -13], [-13, i], [13, i]]) {
      c.box(x, 1, z, x, 5, z, dark); c.set(x, 6, z, "deepslate_brick_slab"); c.set(x, 3, z, "shroomlight");
    }
    for (const x of [-11, 11]) for (const z of [-11, 11]) {
      c.cylinder(x, 1, 12, z, 3, wall, 1.6);
      c.disc(x, 13, z, 4, trim);
      c.cone(x, 14, z, 3.4, 7, "dark_prismarine");
      for (const y of [5, 10]) for (const [dx, dz] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) c.set(x + dx, y, z + dz, "shroomlight");
    }
    for (const x of [-6, 6]) { c.cylinder(x, 1, 17, -10, 1.4, "brick_block", 0.5); c.disc(x, 18, -10, 2, dark, 0.5); c.set(x, 2, -10, "campfire"); }
    // the jaws
    c.box(-6, 1, 11, 6, 11, 13, wall); c.box(-4, 1, 11, 4, 7, 13, null);
    for (let x = -4; x <= 4; x += 2) { c.box(x, 6, 13, x, 7, 13, "quartz_block"); c.set(x, 5, 13, "quartz_slab"); }
    for (const x of [-3, 3]) { c.box(x, 1, 13, x, 2, 13, "quartz_block"); c.box(x - 1, 9, 13, x + 1, 10, 13, "magma"); }
    c.box(-6, 12, 11, 6, 12, 13, trim);
  },

  // A storm laboratory: four arching pylons holding a great coil over the arena.
  madamestatic(c) {
    c.disc(0, 0, 0, 14, "cut_copper"); c.disc(0, 0, 0, 10, "oxidized_cut_copper", 8); c.disc(0, 0, 0, 5, "waxed_copper", 3);
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      c.curve([sx * 11, 1, sz * 11], [sx * 12, 17, sz * 12], [sx * 3, 17, sz * 3], "oxidized_copper", 1);
      c.cylinder(sx * 11, 1, 3, sz * 11, 2.4, "deepslate_tiles");
      for (const y of [6, 10]) c.disc(sx * 11, y, sz * 11, 2, "copper_block", 1);
      c.cylinder(sx * 13, 1, 9, sz * 4, 1, "iron_block"); c.set(sx * 13, 10, sz * 4, "sea_lantern"); c.set(sx * 13, 11, sz * 4, "lightning_rod");
    }
    for (const [y, r] of [[17, 5], [19, 4], [21, 3]]) { c.disc(0, y, 0, r, "copper_block", r - 1.2); c.disc(0, y + 1, 0, r - 1, "purple_stained_glass", r - 2.4); }
    c.box(0, 16, 0, 0, 26, 0, "sea_lantern"); c.set(0, 27, 0, "lightning_rod");
    for (const [x, z] of [[4, 0], [-4, 0], [0, 4], [0, -4]]) c.box(x, 14, z, x, 16, z, "end_rod");
    c.box(-4, 1, -13, 4, 5, -11, "deepslate_tiles"); c.box(-3, 2, -11, 3, 4, -11, "purple_stained_glass");
    for (const x of [-3, 0, 3]) c.set(x, 6, -12, "lightning_rod");
  },

  // A palace grown out of ice.
  frostbaron(c) {
    c.disc(0, 0, 0, 14, "snow"); c.disc(0, 0, 0, 9, "packed_ice"); c.disc(0, 0, 0, 6, "blue_ice", 4.5);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2, x = Math.round(Math.sin(a) * 12), z = Math.round(Math.cos(a) * 12);
      const h = 5 + ((i * 7) % 5) * 2;
      c.cone(x, 1, z, 2.2, h, i % 3 ? "packed_ice" : "blue_ice"); c.set(x, 1 + h, z, "sea_lantern");
      c.line([x, 1, z], [Math.round(x * 1.15), 3, Math.round(z * 1.15)], "ice");
    }
    for (const [x, z, h, r] of [[0, -11, 27, 4], [-7, -10, 19, 3], [7, -10, 19, 3]]) {
      c.cylinder(x, 1, Math.floor(h * 0.45), z, r - 1, "packed_ice");
      c.disc(x, Math.floor(h * 0.45) + 1, z, r, "blue_ice");
      c.cone(x, Math.floor(h * 0.45) + 2, z, r - 0.5, Math.floor(h * 0.5), "blue_ice");
      for (let y = 4; y < h * 0.45; y += 4) c.set(x, y, z + r - 1, "sea_lantern");
    }
    c.box(-3, 1, -8, 3, 1, -7, "blue_ice"); c.box(-1, 2, -8, 1, 6, -8, "packed_ice"); c.set(0, 7, -8, "sea_lantern");
    for (const x of [-5, 5]) c.box(x, 1, 11, x, 8, 12, "blue_ice");
    c.curve([-5, 8, 12], [0, 15, 12], [5, 8, 12], "packed_ice", 1); c.set(0, 12, 12, "sea_lantern");
  },

  // A ruined cathedral: broken ribs, a rose window and a bell tower.
  hollowchoir(c) {
    const stone = "polished_blackstone_bricks", old = "cracked_polished_blackstone_bricks";
    c.box(-10, 0, -14, 10, 0, 13, "soul_soil"); c.box(-2, 0, -12, 2, 0, 13, "polished_blackstone");
    for (let z = -12; z <= 12; z += 6) {
      for (const s of [-1, 1]) {
        c.box(s * 9, 1, z, s * 9, 10, z, stone); c.box(s * 10, 1, z, s * 10, 6, z, "blackstone");
        const whole = !(s === 1 && (z === 0 || z === 6));
        c.curve([s * 9, 10, z], [s * 8, 18, z], whole ? [0, 18, z] : [s * 5, 15, z], stone);
        c.set(s * 8, 6, z, "ochre_froglight");
      }
    }
    for (const s of [-1, 1]) for (let z = -11; z <= 11; z++) {
      if (z % 6 === 0) continue;
      const top = 7 - ((Math.abs(z * 7 + s * 3)) % 5);
      for (let y = 1; y <= top; y++) c.set(s * 9, y, z, mix(s, y, z, 4) ? old : stone);
      if (Math.abs(z % 6) === 3) c.box(s * 9, 3, z, s * 9, 5, z, "purple_stained_glass");
    }
    c.box(0, 18, -12, 0, 18, -2, "polished_blackstone");
    // east end with its rose window
    c.box(-9, 1, -14, 9, 12, -13, stone);
    for (let x = -7; x <= 7; x++) for (let y = 13; y <= 20 - Math.abs(x); y++) c.set(x, y, -13, stone);
    for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) {
      const d = Math.hypot(x, y);
      if (d <= 4.6) c.box(x, 11 + y, -14, x, 11 + y, -13, d > 3.6 ? "chiseled_polished_blackstone"
        : x === 0 || y === 0 || Math.abs(x) === Math.abs(y) ? "iron_bars" : "light_blue_stained_glass");
    }
    c.box(-4, 1, -11, 4, 1, -9, "polished_blackstone"); for (const x of [-4, 4]) c.box(x, 2, -10, x, 3, -10, "soul_lantern");
    // bell tower
    c.box(9, 1, 8, 15, 20, 14, stone); c.box(10, 1, 9, 14, 20, 13, null); c.box(9, 15, 10, 15, 18, 12, null); c.box(11, 15, 8, 13, 18, 14, null);
    c.box(12, 17, 11, 12, 20, 11, "iron_bars"); c.box(11, 15, 10, 13, 16, 12, "gold_block"); c.cone(12, 21, 11, 4, 7, "blackstone");
  },

  // A vast dead tree over a bog, with huts on stilts.
  mothermire(c) {
    c.disc(0, 0, 0, 15, "mud"); for (const [x, z] of [[9, 6], [-10, 3], [7, -6], [-6, 10]]) c.disc(x, 0, z, 2.5, "moss_block");
    const bark = "mangrove_log";
    c.curve([0, 1, -10], [-3, 10, -11], [1, 18, -8], bark, 2);
    for (const [end, bend] of [[[-14, 8, -6], [-9, 3, -11]], [[13, 7, -8], [9, 4, -12]], [[-9, 1, 4], [-10, 8, -6]], [[10, 1, 3], [11, 8, -5]]])
      c.curve([0, 4, -10], bend, [end[0], 1, end[2]], "mangrove_roots", 1);
    for (const [end, bend] of [[[-12, 15, 2], [-9, 23, -6]], [[11, 17, 3], [8, 26, -5]], [[-6, 24, -12], [-5, 20, -9]], [[8, 22, -13], [5, 16, -9]], [[1, 19, 6], [0, 26, -3]]]) {
      c.curve([1, 16, -8], bend, end, bark, 0);
      [2.2, 3.4, 3.6, 2.8, 1.5].forEach((r, i) => c.disc(end[0], end[1] - 1 + i, end[2], r, "mangrove_leaves"));
      c.box(end[0], end[1] - 4, end[2], end[0], end[1] - 1, end[2], "mangrove_fence"); c.set(end[0], end[1] - 5, end[2], "shroomlight");
    }
    for (const [x, z] of [[-10, 8], [10, 9]]) {
      for (const dx of [-2, 2]) for (const dz of [-2, 2]) c.box(x + dx, 1, z + dz, x + dx, 3, z + dz, "mangrove_fence");
      c.box(x - 3, 4, z - 3, x + 3, 4, z + 3, "mangrove_planks");
      c.box(x - 2, 5, z - 2, x + 2, 7, z + 2, "mud_bricks"); c.box(x - 1, 5, z - 1, x + 1, 7, z + 1, null);
      c.box(x, 5, z + 2, x, 6, z + 2, null); c.box(x - 2, 6, z, x - 2, 6, z, "ochre_froglight"); c.box(x + 2, 6, z, x + 2, 6, z, "ochre_froglight");
      c.cone(x, 8, z, 4.2, 5, "moss_block");
    }
    c.set(0, 12, -8, "ochre_froglight"); c.set(-2, 12, -8, "ochre_froglight");
  },

  // A wrecked ship, torn open on one side.
  captainbrine(c) {
    c.disc(0, 0, 0, 15, "sandstone"); c.disc(-9, 0, 6, 3, "prismarine"); c.disc(10, 0, -3, 3, "prismarine");
    const half = (z) => Math.round(8 * Math.sqrt(Math.max(0, 1 - (z / 15.5) ** 2)));
    for (let z = -14; z <= 14; z++) {
      const w = half(z);
      c.box(-w, 0, z, w, 0, z, "spruce_planks");
      for (const s of [-1, 1]) {
        const top = (z > 9 ? 7 : z < -9 ? 8 : 5) - (s === 1 && z > -3 && z < 5 ? 3 : 0);
        for (let y = 1; y <= top; y++) c.set(s * (w + (y > 2 ? 1 : 0)), y, z, y === top ? "stripped_dark_oak_log" : y === 3 ? "dark_oak_planks" : "spruce_planks");
        if (z % 4 === 0) c.set(s * (w + 1), 4, z, "sea_lantern");
        c.set(s * (w + 1), top + 1, z, "dark_oak_fence");
      }
    }
    // stern cabin at the back, bowsprit at the front
    c.box(-6, 6, -13, 6, 6, -9, "dark_oak_planks"); c.box(-4, 7, -13, 4, 10, -10, "spruce_planks"); c.box(-3, 7, -12, 3, 10, -11, null);
    for (const x of [-2, 0, 2]) c.box(x, 8, -10, x, 9, -10, "yellow_stained_glass");
    c.box(-5, 11, -14, 5, 11, -9, "dark_oak_slab"); c.box(0, 12, -13, 0, 15, -13, "dark_oak_fence"); c.set(0, 16, -13, "sea_lantern");
    c.line([0, 5, 13], [0, 11, 15], "stripped_dark_oak_log");
    for (const [z, h] of [[-7, 22], [7, 19]]) {
      c.box(0, 1, z, 0, h, z, "stripped_dark_oak_log");
      for (const [y, w, tall] of [[h - 3, 8, 6], [h - 12, 9, 5]]) {
        c.box(-w, y + 1, z, w, y + 1, z, "stripped_spruce_log");
        for (let x = -w + 1; x < w; x++) for (let dy = 0; dy < tall; dy++) {
          if (y - dy < 7 || mix(x, y - dy, z, 11)) continue; // torn cloth
          c.set(x, y - dy, z + (Math.abs(x) < w / 2 && dy > 0 && dy < tall - 1 ? 1 : 0), Math.abs(x) < 2 ? "red_wool" : "white_wool");
        }
      }
      c.disc(0, h + 1, z, 2, "dark_oak_planks"); c.set(0, h + 2, z, "sea_lantern");
    }
  },

  // The floor of a volcano crater, walled by jagged black rock.
  cindercolossus(c) {
    c.disc(0, 0, 0, 15, "blackstone");
    for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
      const d = Math.hypot(x, z), a = Math.atan2(x, z);
      if (d < 9 || d > 15.3) continue;
      const peak = 9 + 4 * Math.sin(a * 5) + 3 * Math.sin(a * 11 + 1) - (a * a < 0.15 ? 20 : 0);
      const h = Math.round(peak * (1 - Math.abs(d - 12.5) / 3.6));
      for (let y = 1; y <= h; y++) c.set(x, y, z, mix(x, y, z, 9) ? "magma" : y > h - 2 ? "blackstone" : mix(z, y, x, 3) ? "smooth_basalt" : "basalt");
    }
    for (let i = 1; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      c.line([Math.round(Math.sin(a) * 4), 0, Math.round(Math.cos(a) * 4)], [Math.round(Math.sin(a + 0.25) * 9), 0, Math.round(Math.cos(a + 0.25) * 9)], "magma");
      c.cone(Math.round(Math.sin(a) * 13), 6, Math.round(Math.cos(a) * 13), 2, 9 + (i % 3) * 4, "blackstone");
    }
    c.box(-4, 1, -10, 4, 2, -8, "polished_blackstone_bricks"); c.box(-2, 3, -10, 2, 9, -10, "gilded_blackstone");
    for (const x of [-4, 4]) { c.box(x, 3, -9, x, 7, -9, "polished_blackstone_bricks"); c.set(x, 8, -9, "shroomlight"); }
  },

  // A stepped pyramid, obelisks and an avenue of columns.
  dunetyrant(c) {
    c.box(-14, 0, -14, 14, 0, 14, "sandstone"); c.box(-2, 0, -2, 2, 0, 14, "cut_sandstone");
    for (let i = 0; i < 10; i++) c.box(-11 + i, 1 + i * 2, -15, 11 - i, 2 + i * 2, -7 - i, i % 3 === 2 ? "orange_terracotta" : i % 2 ? "smooth_sandstone" : "sandstone");
    c.box(-1, 21, -15, 1, 22, -15, "gold_block");
    for (let i = 0; i < 8; i++) c.box(-2, 1, -7 - i, 2, 1 + i * 2, -7 - i, i % 2 ? "cut_sandstone" : "chiseled_sandstone");
    c.box(-2, 1, -7, 2, 6, -9, null); c.box(-3, 1, -7, -3, 7, -7, "chiseled_sandstone"); c.box(3, 1, -7, 3, 7, -7, "chiseled_sandstone");
    c.box(-4, 8, -7, 4, 8, -7, "gold_block");
    for (const x of [-12, 12]) {
      c.box(x - 1, 1, 9, x + 1, 2, 11, "cut_sandstone"); c.box(x, 3, 10, x, 16, 10, "smooth_sandstone");
      for (const y of [6, 11]) c.set(x, y, 10, "blue_terracotta");
      c.set(x, 17, 10, "gold_block"); c.set(x, 18, 10, "glowstone");
    }
    for (const x of [-7, 7]) for (let z = -4; z <= 8; z += 4) {
      c.cylinder(x, 1, 7, z, 1, "sandstone"); c.disc(x, 1, z, 1.5, "cut_sandstone"); c.disc(x, 8, z, 1.8, "orange_terracotta"); c.set(x, 9, z, "glowstone");
    }
  },

  // A clock tower with lit faces, standing on a floor of brass gears.
  clockworkjudge(c) {
    c.disc(0, 0, 0, 14, "quartz_bricks");
    for (const [x, z, r] of [[0, 0, 8], [-9, 6, 4], [9, 6, 4]]) {
      c.disc(x, 0, z, r, "cut_copper", r - 1.5);
      for (let i = 0; i < 12; i++) c.set(x + Math.sin((i / 12) * Math.PI * 2) * (r + 1), 0, z + Math.cos((i / 12) * Math.PI * 2) * (r + 1), "copper_block");
    }
    c.box(-5, 1, -15, 5, 20, -8, "brick_block"); c.box(-4, 1, -14, 4, 19, -9, null);
    for (const x of [-5, 5]) for (const z of [-15, -8]) { c.box(x, 1, z, x, 22, z, "polished_deepslate"); c.set(x, 23, z, "ochre_froglight"); }
    for (const y of [7, 20]) c.box(-5, y, -8, 5, y, -8, "cut_copper");
    for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) {
      const d = Math.hypot(x, y);
      if (d <= 4.4) c.set(x, 14 + y, -8, d > 3.4 ? "gold_block" : "pearlescent_froglight");
    }
    c.box(0, 14, -7, 0, 17, -7, "black_concrete"); c.box(0, 14, -7, 2, 14, -7, "black_concrete");
    for (let i = 0; i < 7; i++) c.box(-6 + i, 21 + i, -15 + Math.floor(i / 2), 6 - i, 21 + i, -8 - Math.floor(i / 2), "dark_prismarine");
    c.box(-2, 1, -8, 2, 5, -8, null);
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2, x = Math.round(Math.sin(a) * 13.5), z = Math.round(Math.cos(a) * 13.5);
      if (z < -7) continue;
      c.box(x, 1, z, x, 2, z, "polished_deepslate"); c.set(x, 3, z, "waxed_cut_copper");
      if (i % 6 === 0) { c.box(x, 3, z, x, 9, z, "quartz_pillar"); c.set(x, 10, z, "gold_block"); c.set(x, 11, z, "ochre_froglight"); }
    }
    c.box(0, 7, -7, 0, 10, -7, "iron_bars"); c.box(-1, 6, -7, 1, 7, -7, "gold_block");
    for (const x of [-11, 11]) for (const z of [-4, 10]) { c.box(x, 1, z, x, 6, z, "polished_deepslate"); c.disc(x, 7, z, 2, "cut_copper", 0.8); c.set(x, 7, z, "ochre_froglight"); }
  },

  // Colossal claws closing over a throne, under floating shards.
  unmaker(c) {
    c.disc(0, 0, 0, 15, "obsidian"); c.disc(0, 0, 0, 11, "crying_obsidian", 10); c.disc(0, 0, 0, 5, "crying_obsidian", 4);
    for (let i = 1; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, sx = Math.sin(a), sz = Math.cos(a);
      if (i === 5) continue; // the throne stands here
      c.cone(sx * 13, 1, sz * 13, 2.6, 9, "blackstone");
      c.curve([sx * 13, 3, sz * 13], [sx * 16, 23, sz * 16], [sx * 6, 20, sz * 6], "obsidian", 0);
      c.curve([sx * 12, 3, sz * 12], [sx * 15, 21, sz * 15], [sx * 6, 20, sz * 6], "blackstone", 0);
      c.line([sx * 6, 20, sz * 6], [sx * 5, 16, sz * 5], "quartz_block");
      c.set(sx * 10, 1, sz * 10, "soul_lantern");
    }
    for (const [x, y, z, r] of [[0, 25, 0, 3], [-7, 22, 5, 1.6], [8, 24, -3, 1.6], [3, 20, 9, 1.2]]) {
      for (let i = 0; i <= r + 1; i++) { c.disc(x, y + i, z, r * (1 - i / (r + 2)), "amethyst_block"); c.disc(x, y - i, z, r * (1 - i / (r + 2)), "crying_obsidian"); }
    }
    c.box(-6, 1, -13, 6, 2, -8, "polished_blackstone"); c.box(-4, 3, -13, 4, 4, -10, "polished_blackstone_bricks");
    c.box(-2, 5, -12, 2, 5, -11, "red_nether_brick"); c.box(-3, 5, -13, 3, 15, -13, "obsidian"); c.box(-1, 7, -13, 1, 12, -13, "crying_obsidian");
    for (const x of [-3, 3]) { c.box(x, 5, -12, x, 7, -11, "obsidian"); c.cone(x, 16, -13, 1.2, 6, "blackstone"); }
    c.set(0, 14, -12, "shroomlight");
  },

  // A friendly watchtower and bunkhouse.
  outpost(c) {
    c.disc(0, 0, 0, 13, "grass_block"); c.box(-1, 0, 2, 1, 0, 14, "cobblestone");
    c.box(-6, 0, -12, 6, 0, -3, "spruce_planks");
    c.box(-6, 1, -12, 6, 5, -3, "stripped_oak_log"); c.box(-5, 1, -11, 5, 5, -4, null);
    for (const x of [-6, 0, 6]) for (const z of [-12, -3]) c.box(x, 1, z, x, 5, z, "spruce_log");
    for (const x of [-4, -3, 3, 4]) c.box(x, 2, -3, x, 3, -3, "glass_pane");
    c.box(-1, 1, -3, 1, 3, -3, null); c.set(-5, 1, -11, "crafting_table"); c.set(5, 1, -11, "furnace"); c.set(0, 5, -8, "ochre_froglight");
    for (let i = 0; i < 6; i++) { c.box(-7, 6 + i, -13 + i, 7, 6 + i, -13 + i, "dark_oak_planks"); c.box(-7, 6 + i, -2 - i, 7, 6 + i, -2 - i, "dark_oak_planks"); }
    for (const x of [-6, 6]) for (let i = 0; i < 5; i++) c.box(x, 6 + i, -12 + i, x, 6 + i, -3 - i, "spruce_planks");
    c.cylinder(9, 1, 14, -6, 3, "stone_bricks", 1.8); c.disc(9, 15, -6, 4, "spruce_planks"); c.disc(9, 16, -6, 4, "spruce_fence", 3);
    for (const [x, z] of [[6, -6], [12, -6], [9, -9], [9, -3]]) c.box(x, 16, z, x, 19, z, "spruce_fence");
    c.cone(9, 20, -6, 4.4, 5, "dark_oak_planks"); c.set(9, 16, -6, "campfire"); c.box(9, 1, -3, 9, 2, -3, null);
    for (let y = 3; y <= 12; y += 4) c.set(9, y, -3, "glass_pane");
    for (const x of [-9, -5, 5, 9]) { c.box(x, 1, 8, x, 2, 8, "spruce_fence"); c.set(x, 3, 8, "sea_lantern"); }
  },
};

// Places to explore that hold loot but no villain.
Object.assign(DESIGNS, {
  // A smoking crater around a fallen star.
  meteor(c) {
    c.disc(0, 0, 0, 14, "coarse_dirt");
    for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
      const d = Math.hypot(x, z);
      if (d > 8 && d < 13) for (let y = 1; y <= Math.round(3 - Math.abs(d - 10.5)) + (mix(x, 0, z, 5) ? 1 : 0); y++)
        c.set(x, y, z, mix(x, y, z, 6) ? "magma" : mix(z, y, x, 3) ? "blackstone" : "coarse_dirt");
    }
    for (let y = 0; y <= 8; y++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++)
      if (Math.hypot(x, y - 4, z) <= 4.6) c.set(x, y + 1, z - 10, mix(x, y, z, 7) ? "crying_obsidian" : mix(z, x, y, 5) ? "amethyst_block" : "obsidian");
    c.line([1, 8, -11], [9, 20, -15], "black_stained_glass", 1);
    for (const [x, z] of [[6, 4], [-7, 2], [4, -5], [-5, -4]]) c.set(x, 1, z, "campfire");
  },

  // An obstacle course: rising platforms, rings and a lookout.
  training(c) {
    c.disc(0, 0, 0, 14, "smooth_stone"); c.disc(0, 0, 0, 10, "red_concrete", 8.5);
    [[10, 4, 2], [9, -3, 4], [6, -9, 6], [0, -11, 8], [-6, -9, 10], [-9, -3, 12], [-10, 4, 14]].forEach(([x, z, h], i) => {
      c.box(x, 1, z, x, h - 1, z, "polished_andesite");
      c.box(x - 1, h, z - 1, x + 1, h, z + 1, i % 2 ? "yellow_concrete" : "blue_concrete");
    });
    c.box(-11, 1, 7, -9, 16, 9, "stone_bricks"); c.box(-12, 17, 6, -8, 17, 10, "spruce_planks"); c.set(-10, 18, 8, "sea_lantern");
    for (const z of [-2, 4]) for (let x = -6; x <= 6; x++) for (let y = 7; y <= 15; y++) {
      const d = Math.hypot(x, y - 11);
      if (d > 2.6 && d <= 3.6) c.set(x, y, z - 4, "gold_block");
    }
    for (const x of [6, 10]) for (const z of [8, 11]) { c.box(x, 1, z, x, 2, z, "hay_block"); c.set(x, 3, z, "carved_pumpkin"); }
  },

  // A half-hidden laboratory with specimen tanks.
  lab(c) {
    c.box(-11, 0, -14, 11, 0, 8, "smooth_quartz");
    c.box(-11, 1, -14, 11, 7, -13, "white_concrete");
    for (const s of [-1, 1]) {
      c.box(s * 11, 1, -14, s * 11, 5, 8, "white_concrete"); c.box(s * 11, 2, -10, s * 11, 3, 4, "light_blue_stained_glass");
      for (const z of [-9, -2, 5]) {
        c.box(s * 8 - 1, 1, z - 1, s * 8 + 1, 1, z + 1, "iron_block"); c.box(s * 8 - 1, 6, z - 1, s * 8 + 1, 6, z + 1, "iron_block");
        c.box(s * 8 - 1, 2, z - 1, s * 8 + 1, 5, z + 1, "lime_stained_glass"); c.box(s * 8, 2, z, s * 8, 5, z, "verdant_froglight");
      }
    }
    for (const z of [-14, -7, 0, 8]) c.box(-11, 8, z, 11, 8, z, "iron_block");
    for (const x of [-6, 0, 6]) for (const z of [-11, -4]) c.set(x, 7, z, "sea_lantern");
    c.box(-4, 1, -12, 4, 2, -11, "iron_block"); for (let x = -4; x <= 4; x += 2) c.box(x, 3, -12, x, 4, -12, "black_stained_glass");
  },

  // A quiet hall of statues to heroes.
  monument(c) {
    c.disc(0, 0, 0, 14, "polished_diorite"); c.box(-2, 0, -13, 2, 0, 14, "blue_concrete");
    for (const s of [-1, 1]) for (const z of [-7, 0, 7]) {
      const x = s * 8, cape = z === 0 ? "red_wool" : "blue_wool";
      c.box(x - 2, 1, z - 1, x + 2, 2, z + 1, "chiseled_stone_bricks");
      c.box(x - 1, 3, z, x - 1, 5, z, "smooth_stone"); c.box(x + 1, 3, z, x + 1, 5, z, "smooth_stone");
      c.box(x - 1, 6, z, x + 1, 9, z, "stone"); c.box(x - 2, 7, z, x - 2, 9, z, "smooth_stone"); c.box(x + 2, 9, z, x + 2, 12, z, "smooth_stone");
      c.box(x - 1, 10, z - 1, x + 1, 12, z, "smooth_stone"); c.box(x - 1, 3, z - 1, x + 1, 9, z - 1, cape);
    }
    for (const x of [-6, -2, 2, 6]) c.cylinder(x, 1, 10, -12, 0.8, "quartz_pillar");
    c.box(-8, 11, -13, 8, 11, -11, "smooth_quartz");
    for (let i = 0; i < 4; i++) c.box(-7 + i * 2, 12 + i, -13, 7 - i * 2, 12 + i, -11, "smooth_quartz");
    c.box(0, 16, -12, 0, 17, -12, "gold_block"); c.set(0, 18, -12, "sea_lantern");
  },
});

/** Turns the block map into as few fills as a simple greedy pass manages. */
function pack(map) {
  const rows = new Map(); // "y,z,block" -> sorted x runs
  for (const [key, block] of map) {
    const [x, y, z] = key.split(",").map(Number);
    const row = `${y},${z},${block}`;
    if (!rows.has(row)) rows.set(row, []);
    rows.get(row).push(x);
  }
  const slabs = new Map(); // "y,x1,x2,block" -> z values
  for (const [row, xs] of rows) {
    const [y, z, block] = row.split(",");
    xs.sort((a, b) => a - b);
    for (let i = 0, start = xs[0]; i < xs.length; i++) {
      if (xs[i + 1] === xs[i] + 1) continue;
      const id = `${y},${start},${xs[i]},${block}`;
      if (!slabs.has(id)) slabs.set(id, []);
      slabs.get(id).push(Number(z));
      start = xs[i + 1];
    }
  }
  const ops = [];
  for (const [id, zs] of slabs) {
    const [y, x1, x2, block] = id.split(",");
    zs.sort((a, b) => a - b);
    for (let i = 0, start = zs[0]; i < zs.length; i++) {
      if (zs[i + 1] === zs[i] + 1) continue;
      ops.push([Number(x1), Number(y), start, Number(x2), Number(y), zs[i], `minecraft:${block}`]);
      start = zs[i + 1];
    }
  }
  return ops.sort((a, b) => a[1] - b[1]); // ground up
}

export function layout(kind) {
  const c = canvas();
  DESIGNS[kind](c);
  // keep the way in, the fighting floor and the chest open
  c.box(-2, 1, 4, 2, 4, R, null);
  c.disc(0, 1, 0, 4, null);
  for (let y = 1; y <= 6; y++) c.disc(0, y, 0, 4, null);
  c.box(CHEST.x - 1, 1, CHEST.z, CHEST.x + 1, 3, CHEST.z, null);
  c.box(-3, 0, CHEST.z - 1, 3, 0, 3, null);
  c.box(-3, 0, CHEST.z - 1, 3, 0, 3, kind === "outpost" ? "cobblestone" : "chiseled_stone_bricks");
  for (const x of [-3, 3]) for (const z of [-3, 3]) c.set(x, 0, z, "ochre_froglight");
  const clear = [-R, 1, -R, R, HEIGHT, R, "minecraft:air"];
  const base = [-R, -7, -R, R, -1, R, "minecraft:stone"]; // nothing floats on a slope
  const turf = [-R, 0, -R, R, 0, R, "minecraft:grass_block"];
  return [clear, base, turf, ...pack(c.map)];
}
