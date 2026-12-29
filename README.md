# Villager Life

A Minecraft Java mod that turns villagers into people you can get to know.
Built for Minecraft **26.4.1** with Fabric.

## Install (Windows PC)
1. Run Minecraft 26.4.1 once from the normal launcher, then close Minecraft and the launcher.
2. Download the Fabric installer from https://fabricmc.net/use/ and run it. Pick version 26.4.1, then **Install**.
3. Download **Fabric API** for 26.4.1 from https://modrinth.com/mod/fabric-api.
4. Press the Windows key + R, type `%appdata%\.minecraft` and press Enter. Open the `mods` folder (create it if missing).
5. Put both files in it: `villager-life-0.2.0.jar` and the Fabric API jar.
6. Open the launcher, choose the **fabric-loader-26.4.1** profile and press Play.

## How to play
| You want to | Do this |
|---|---|
| Chat | Shift + right-click with an empty hand |
| Give a gift (one a day) | Shift + right-click holding the item |
| Trade | Normal right-click |
| See your day, job, bills, partner and quest | `/villagerlife` |
| Take a job | `/villagerlife job farmer` (or miner, lumberjack, guard) |
| Claim a house | Stand near a bed, `/villagerlife home` |
| Pay bills | Carry emeralds, `/villagerlife pay` |

- **Friends** (40+) ask favours and give discounts. **Enemies** raise prices and set you a challenge.
- **Marriage:** at 70+ friendship, give an adult villager a wedding ring (craft: diamond on top, a gold ingot
  left and right below it, one more at the bottom middle). Then ring a bell with them and two other villagers nearby.
- Treat a partner badly (friendship under 10) and they leave.
- **Jobs** pay 6 emeralds a day: farmer 16 ripe crops, miner 10 ores, lumberjack 20 logs, guard 6 monsters.
- **House bills** are 8 emeralds a week. Unpaid bills raise prices.
- **Festivals** come every 10 days and **birthdays** every 30: gifts count double.

## Quick tests
In a Creative world with cheats, type `/summon villager ~ ~ ~2` three times.

| Do this | You should see |
|---|---|
| Chat with one | Greeting, score 2, personality and birthday |
| Give bread, then give it again | A reaction, then "has had a gift from you today" |
| Punch one twice, then chat | A lower score and a challenge |
| `/villagerlife job lumberjack`, then break 20 logs | "Payday!" |
| Sleep by a bed, `/villagerlife home`, `/time add 168000` | A house bill |

For marriage, gifts raise friendship by at most one a day: give a gift, `/time add 24000`, and repeat.
Then get a ring with `/give @s villagerlife:wedding_ring`.
