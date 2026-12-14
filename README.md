# hookset-fishing

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/adeqaila/hookset-fishing/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/adeqaila/hookset-fishing/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**HOOKSET! — Set the Hook in the Flash, Fight 48 Real Species, Land the 91 KG Bluefin**

The whole game is the strike. Cast a lure, wait, and the BITE flashes —
set the hook inside the flash. Early or late and the fish spits the lure for
0; a PERFECT set drives the barb home and doubles the price. Then the fight:
the fish runs, jumps and dives (NEXT / THEN intent), you REEL or GIVE LINE
against a live tension gauge, and at 100% the line snaps for 0.

Frame one is the strike mid-leap: an Atlantic Bluefin Tuna (torpedo body,
metallic blue back, silver belly, yellow finlets, sickle fins) surging
against a bent rod, reel and ring guides, one taut line to the minnow lure
and hook in its jaw, tension needle in the drag zone, NEXT JUMP then RUN,
REEL or EASE OFF. The strike specimen is straight from the species table:
base 45.5 kg × 2.0 LEGEND = 91 kg, price 320/kg, perfect set ×2,
land value 58,240, tension 72%. Frame two is the clean shop / fish-log
screen (Gear · Spots · Fish log tabs, big species cards, gear list, run
log, hand), frame three the spots map with the selected spot's real pool,
frame four a Blue Marlin boss strike at 84% tension — ease off or the
SURGE snaps the line.

Content is generated in code and asserted at load: 48 real species,
72 lure forms (12 types × 6 colors), 16 spots across all 9 habitats
(open sea, reef, coast, river, deep, lake, estuary, flats, pond — the union
of the spot pools is asserted to reach 48/48 species), 6 bosses, 8 rods,
8 reels, 6 lines, 40 casts a run. The live HUD reads every number from
game state — coins, cast, spot, fish, distance, stamina, tension, intent,
energy, landed count; only the frozen `?scene=1..4` preset frames show the
cover numbers.

## Play it

Serve `game/` with any static server, e.g. `python3 -m http.server -d game 8080`.
**C** / click casts and waits for the BITE flash; **SPACE** / click sets the
hook (timing is everything); **R** reels (distance closes, tension climbs),
**G** eases off (tension bleeds off, fish takes line). Keys **1–5** play
tackle cards, spent on use and energy-gated: Heavy Drag tension −20,
Braid Leader wider flash window, Minnow Lure bite comes 15 ticks sooner,
Gaff landed +10%, Chum Slick next fish ×2 size. **T** opens the gear
shop and **L** the fish log (one clean tabbed screen): keys **1–6** or
click a gear row to spend coins and equip at once (rod reel tension −5,
lever-drag reel +6 vs runs, 65 lb braid snaps at 110%, mackerel minnow
bite −15 ticks, chum/gaff consumables). **P** opens the spots map (click a
pin to travel); **M** moves spot — habitat and the real species pool
change with it. **B** casts at a named boss (×1.5 specimen, double
stamina, run/jump/surge intent) in its habitat.
The live scene animates via `requestAnimationFrame`: fish leaps and
thrashes, spray pulses, the rod shudders under tension, the BITE flash
blinks. `?scene=1..4` renders the frozen preset frames (strike, shop / fish log,
spots map, boss strike).
