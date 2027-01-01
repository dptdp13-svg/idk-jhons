# Original Heroes: a superhero addon for Minecraft Bedrock

12 original superheroes with full suits and two powers each. Version 0.1, not yet tested in the game.

## Install
Open `dist/OriginalHeroes.mcaddon` on the device that runs Minecraft, then turn on both
packs in your world's settings. Needs Minecraft 1.21.90 or newer.

## Play
1. You get a **Hero Dossier** when you first join (or craft one: paper + redstone).
2. Use it, pick a hero and **Suit up**. You also get a **Power Core**.
3. Use the Power Core for the first power; sneak and use it for the second.
4. Use the Dossier and pick **Take off the suit** to change back.

Powers hit mobs, not players or villagers.

## Roster
| Hero | Power | Sneak power |
|---|---|---|
| Cinderwing | Ember Lance | Flame Flight |
| Tidewarden | Riptide | Sea Mend |
| Mossback | Root Snare | Bark Skin |
| Volt Courier | Arc Dash | Called Strike |
| Graveclock | Stopped Second | Rewind |
| Boulderheart | Faultline | Rockslide Leap |
| Nightjar | Shadow Step | Nightfall |
| Frostbell | Cold Note | Winter Chorus |
| Kestrel Kite | Line Shot | Updraft |
| Sunsmith | Solar Rivet | Dawn Rig |
| Pale Lantern | Soul Draw | Banish |
| Tinkerjack | Shock Mallet | Field Kit |

## Add a hero
Add an entry to `src/roster.json`, then run (needs Python with Pillow):

```bash
python3 tools/build.py
```

The suit textures, icons, items and menu entry are generated from that one entry.
