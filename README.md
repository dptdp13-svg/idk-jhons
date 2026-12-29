# Villager Life

A Minecraft Java mod that turns villagers into people you can get to know.
Built for Minecraft **26.4.1** with Fabric.

## Install (Windows PC)
1. Run Minecraft 26.4.1 once from the normal launcher, then close Minecraft and the launcher.
2. Download the Fabric installer from https://fabricmc.net/use/ and run it. Pick version 26.4.1, then **Install**.
3. Download **Fabric API** for 26.4.1 from https://modrinth.com/mod/fabric-api.
4. Press the Windows key + R, type `%appdata%\.minecraft` and press Enter. Open the `mods` folder (create it if missing).
5. Put both files in it: `villager-life-0.1.0.jar` and the Fabric API jar.
6. Open the launcher, choose the **fabric-loader-26.4.1** profile and press Play.

## Test step 1
Make a new Creative world with cheats allowed.

| Do this | You should see |
|---|---|
| Type `/summon villager ~ ~ ~2` | A villager with a name above its head |
| Empty your hand, hold Shift and right-click them | A greeting and `Friendship ...: 2 - Stranger (+2)` |
| Do it again | Still 2 (only one gain per Minecraft day) |
| Type `/time add 24000`, then chat again | 4 |
| Punch them once | A red message, -10 |
| Save and quit, reopen the world, chat again | The score you had is still there |

A normal right-click (no Shift) still opens trading for villagers with a job.

## Plan
1. **Talk and see friendship** (done)
2. Personalities, likes, dislikes and gifts
3. Discounts, higher prices, quests and rivals
4. Marriage between adults
5. Children by cradle or adoption
6. Jobs, house, bills, festivals and birthdays
