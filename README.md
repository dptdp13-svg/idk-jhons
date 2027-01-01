# Original Heroes: a superhero addon for Minecraft Bedrock

24 original superheroes with full suits and two powers each. Version 0.2, not yet tested in the game.

## Install
Open `dist/OriginalHeroes.mcaddon` on the device that runs Minecraft, then turn on both
packs in your world's settings. Needs Minecraft 1.21.90 or newer.

## Play
1. You get a **Hero Dossier** when you first join (or craft one: paper + redstone).
2. Every hero starts locked. Pick one to see its challenge: defeat certain mobs and bring
   certain items, then **Claim hero**. Players in creative mode have everything unlocked.
   Then **Suit up**, which also gives you a **Power Core**.
3. Use the Power Core for the first power; sneak and use it for the second.
4. Use the Dossier and pick **Take off the suit** to change back.

Powers hit mobs, not players or villagers.

## Roster
| Hero | Tier | Powers | Defeat | Bring |
|---|---|---|---|---|
| Mossback | Rookie | Root Snare / Bark Skin | 20 spider | 32 moss block, 8 emerald |
| Kestrel Kite | Rookie | Line Shot / Updraft | 20 skeleton | 32 string, 24 feather |
| Tinkerjack | Rookie | Shock Mallet / Field Kit | 20 zombie | 24 iron ingot |
| Brassbound | Rookie | Piston Punch / Iron Friend | 15 pillager | 8 iron block |
| Cragwolf | Rookie | Pounce / Call the Pack | 30 skeleton, 15 spider | 48 bone |
| Cinderwing | Veteran | Ember Lance / Flame Flight | 40 blaze | 24 blaze rod, 32 magma block |
| Tidewarden | Veteran | Riptide / Sea Mend | 40 drowned, 10 guardian | 4 nautilus shell |
| Volt Courier | Veteran | Arc Dash / Called Strike | 40 creeper | 32 gold ingot, 8 redstone block |
| Frostbell | Veteran | Cold Note / Winter Chorus | 30 stray | 32 blue ice, 24 amethyst shard |
| Skylark Vale | Veteran | High Note / Soar | 20 phantom | 16 phantom membrane |
| Duskmoth | Veteran | Dust Kiss / Dim | 10 witch, 10 phantom | 32 glowstone |
| Saltspear | Veteran | Harpoon Throw / Haul Line | 60 drowned | 1 trident |
| Boulderheart | Elite | Faultline / Rockslide Leap | 3 ravager, 30 vindicator | 4 diamond block |
| Nightjar | Elite | Shadow Step / Nightfall | 60 enderman | 32 ender pearl, 32 obsidian |
| Sunsmith | Elite | Solar Rivet / Dawn Rig | 60 blaze, 5 piglin brute | 16 gold block |
| Pale Lantern | Elite | Soul Draw / Banish | 40 wither skeleton, 5 ghast | 6 ghast tear |
| Glacierjaw | Elite | Deep Freeze / Ice Plate | 3 elder guardian | 2 heart of the sea, 64 blue ice |
| Wick | Elite | Flicker / Relight | 5 evoker | 2 totem of undying |
| Meridian | Elite | Fold / Crossroads | 20 shulker, 40 enderman | 8 shulker shell |
| Graveclock | Legend | Stopped Second / Rewind | 1 warden | 4 clock, 8 echo shard |
| Starwell | Legend | Collapse / Orbit | 1 ender dragon | 2 nether star, 8 dragon breath |
| Ashen Regent | Legend | Cinder Decree / Scorched Court | 1 wither | 2 netherite ingot |
| Stormmother | Legend | Judgement / Ride the Gale | 2 wither, 30 breeze | 1 nether star, 16 lightning rod |
| The Last Ward | Legend | Aegis Burst / Unbroken | 2 ender dragon, 3 wither, 2 warden | 3 nether star, 1 netherite block |

## Add a hero
Add an entry to `src/roster.json`, then run (needs Python with Pillow):

```bash
python3 tools/build.py
```

The suit textures, icons, items and menu entry are generated from that one entry.
