'use strict';
/* HOOKSET! — Set the Hook in the Flash, Fight 48 Real Species, Land the 91 KG Bluefin
   The whole game is the strike: cast a lure, wait, the BITE flashes, and you
   set the hook inside the flash. Early or late and the fish spits the lure;
   a PERFECT set drives the barb home and doubles the price. Then the fight:
   the fish runs, jumps and dives (NEXT / THEN intent), you REEL or EASE OFF
   against a live tension needle — 100% and the line snaps for 0.
   Frames: 1 strike scene, 2 clean shop / fish-log tabs, 3 spots map,
   4 boss strike. Cover specimen, straight from the species table below:
   Atlantic Bluefin Tuna, OPEN SEA, base 45.5 kg, price 320/kg; the strike
   fish is a x2.0 LEGEND specimen = 91.0 kg, perfect set x2, land 58,240. */

// ---- honest content tables (asserted at load) ----------------------------
// [name, habitat, base kg, price per kg] — 48 real species.
const SPECIES = [
  ['Atlantic Bluefin Tuna','OPEN SEA',45.5,320],['Yellowfin Tuna','OPEN SEA',38.0,240],
  ['Bigeye Tuna','OPEN SEA',34.0,230],['Albacore Tuna','OPEN SEA',18.0,180],
  ['Skipjack Tuna','OPEN SEA',9.0,120],['Atlantic Mackerel','COAST',1.2,60],
  ['King Mackerel','COAST',12.0,150],['Spanish Mackerel','COAST',3.5,110],
  ['Mahi-Mahi','OPEN SEA',14.0,210],['Wahoo','OPEN SEA',22.0,260],
  ['Atlantic Sailfish','OPEN SEA',41.0,300],['Blue Marlin','OPEN SEA',120.0,420],
  ['Striped Marlin','OPEN SEA',68.0,340],['Swordfish','DEEP',95.0,380],
  ['Giant Trevally','REEF',28.0,200],['Amberjack','REEF',24.0,170],
  ['Red Snapper','REEF',8.5,190],['Grouper','REEF',16.0,185],
  ['Barracuda','REEF',11.0,140],['Cobia','COAST',20.0,175],
  ['Tarpon','ESTUARY',36.0,160],['Bonefish','FLATS',4.2,130],
  ['Permit','FLATS',9.5,155],['Red Drum','ESTUARY',13.0,145],
  ['Striped Bass','COAST',15.0,165],['Bluefish','COAST',6.0,105],
  ['Atlantic Salmon','RIVER',7.5,220],['Chinook Salmon','RIVER',14.5,215],
  ['Rainbow Trout','RIVER',2.8,135],['Brown Trout','RIVER',3.4,140],
  ['Largemouth Bass','LAKE',4.6,125],['Smallmouth Bass','LAKE',2.9,120],
  ['Northern Pike','LAKE',9.8,115],['Muskellunge','LAKE',17.0,195],
  ['Walleye','LAKE',4.1,150],['Channel Catfish','RIVER',10.5,95],
  ['Blue Catfish','RIVER',26.0,110],['Common Carp','LAKE',12.5,70],
  ['Koi Carp','POND',8.0,160],['European Perch','LAKE',1.8,100],
  ['Atlantic Cod','DEEP',19.0,145],['Halibut','DEEP',55.0,250],
  ['Lingcod','DEEP',21.0,155],['Pacific Halibut','DEEP',72.0,270],
  ['Yellowtail','COAST',16.5,205],['Bonito','COAST',5.5,115],
  ['Dorado','RIVER',19.5,190],['Arapaima','RIVER',85.0,310],
];
const LURE_TYPES = ['Minnow Plug','Spoon','Jig','Popper','Soft Shad','Crankbait',
  'Stickbait','Metal Slug','Swimbait','Topwater Walker','Blade Bait','Bucktail'];
const LURE_COLORS = ['Silver','Chartreuse','Mackerel','Sardine','Pink','Glow'];
const LURES = [];
for (const t of LURE_TYPES) for (const c of LURE_COLORS) LURES.push(c + ' ' + t);
const RODS = ['Ultralight 6ft','Light 6.6ft','Medium 7ft','Medium-Heavy 7.3ft',
  'Heavy 7.6ft','Jigging 5.8ft','Popping 8.2ft','Tuna Stand-Up 5.5ft'];
const REELS = ['1000 Spinning','2500 Spinning','4000 Spinning','6000 Spinning',
  '8000 Spinning','Baitcaster 200','Lever Drag 30','Lever Drag 50W'];
const LINES = ['6 lb Mono','10 lb Mono','20 lb Braid','40 lb Braid','65 lb Braid','80 lb Fluoro'];
// 16 spots across ALL 9 species habitats, so every one of the 48 species is
// in some reachable pool (M cycles spots). SPOTS[8] is the cover spot.
const SPOTS = ['OPEN SEA SPOT 1','REEF SPOT 1','COAST SPOT 1','RIVER SPOT 1',
  'DEEP SPOT 1','LAKE SPOT 1','ESTUARY SPOT 1','FLATS SPOT 1','OPEN SEA SPOT 2',
  'REEF SPOT 2','COAST SPOT 2','RIVER SPOT 2','DEEP SPOT 2','LAKE SPOT 2',
  'POND SPOT 1','OPEN SEA SPOT 3'];
function spotHabitats() { return [...new Set(SPOTS.map(s => s.replace(/ SPOT \d+$/, '')))]; }
function reachableSpecies() { // union of every spot pool (no chum size filter)
  const hab = spotHabitats();
  return SPECIES.filter(s => hab.includes(s[1]));
}
const BOSSES = ['Blue Marlin','Swordfish','Arapaima','Pacific Halibut','Atlantic Sailfish','Atlantic Bluefin Tuna'];
const CASTS_PER_RUN = 40;
const MOVES = [ // fish fight intent: [name, tension delta, distance delta]
  ['RUN', 16, 14], ['JUMP', 12, 4], ['DIVE', 10, 9], ['SHAKE', 8, 2], ['SURGE', 18, 11],
];
function assert(cond, msg) { if (!cond) throw new Error('HOOKSET assert: ' + msg); }
assert(SPECIES.length === 48, '48 species');
assert(LURES.length === 72, '72 lure forms');
assert(RODS.length === 8 && REELS.length === 8 && LINES.length === 6, 'tackle');
assert(SPOTS.length === 16 && BOSSES.length === 6, 'spots+bosses');
assert(spotHabitats().length === 9, 'spots cover 9 habitats');
assert(reachableSpecies().length === 48,
  '48/48 species reachable, got ' + reachableSpecies().length);
const BLUEFIN = SPECIES[0];
assert(BLUEFIN[0] === 'Atlantic Bluefin Tuna' && BLUEFIN[2] * 2 === 91 && BLUEFIN[3] === 320, 'bluefin cover row');
assert(91 * 320 * 2 === 58240, 'cover PLAN');

// ---- live game state ------------------------------------------------------
function mulberry(seed) { let a = seed >>> 0; return function () {
  a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function newGame(seed) {
  return { rng: mulberry(seed), phase: 'idle', cast: 0, coins: 12480, energy: 3,
    fish: null, kg: 0, perfect: false, tension: 0, distance: 0, stamina: 0,
    intent: [MOVES[0], MOVES[1]], biteTick: 0, flashAt: 0, log: [],
    hand: ['Heavy Drag','Braid Leader','Minnow Lure','Gaff','Chum Slick'],
    wideWindow: false, gaffBonus: false, chum: false, landed: 0, snapped: 0, spat: 0,
    owned: {}, snapAt: 100, rodRelief: 0, dragBonus: 0, lureFast: false,
    shopOpen: false, tab: 'log', view: 'fight',
    spot: 8, boss: false, bossName: null, bestKg: 0, bestPay: 0,
    anim: { t: 0, fishY: 0, fishAng: 0, splash: 1, rodShake: 0, flashOn: true } };
}
function spotHabitat(g) { return SPOTS[g.spot].replace(/ SPOT \d+$/, ''); }
function spotPool(g) { // the species table you actually fish at this spot
  return SPECIES.filter(s => s[1] === spotHabitat(g) && s[2] >= (g.chum ? 14 : 0));
}
function moveSpot(g, i) { // M cycles spots; habitat + species pool change with it
  g.spot = ((i === undefined ? g.spot + 1 : i) % SPOTS.length + SPOTS.length) % SPOTS.length;
  g.log.push('moved to ' + SPOTS[g.spot] + ' (' + spotPool(g).length + ' species)');
  return SPOTS[g.spot];
}
function castLure(g) {
  assert(g.phase === 'idle' || g.phase === 'landed' || g.phase === 'spat' || g.phase === 'snapped', 'cast phase');
  g.cast++; g.phase = 'wait'; g.biteTick = 0; g.boss = false; g.bossName = null;
  g.flashAt = 30 + Math.floor(g.rng() * 40); // ticks until the BITE flash
  if (g.lureFast) g.flashAt = Math.max(5, g.flashAt - 15); // bought Mackerel Minnow
  let pool = spotPool(g);
  if (!pool.length) pool = SPECIES.filter(s => s[1] === spotHabitat(g));
  g.fish = pool[Math.floor(g.rng() * pool.length)];
  const mult = g.chum ? 2.0 : (0.7 + g.rng() * 0.9);
  g.kg = Math.round(g.fish[2] * mult * 10) / 10; g.chum = false;
  g.log.push('cast ' + g.cast + ' at ' + SPOTS[g.spot] + ': lure out, waiting');
  return g;
}
// Boss fight, playable end to end: B casts at a named boss in its habitat,
// same BITE flash + hookset timing, then a harder fight (more stamina,
// stronger intent) for a x1.5 specimen at species price, perfect set x2.
function startBoss(g, name) {
  assert(g.phase === 'idle' || g.phase === 'landed' || g.phase === 'spat' || g.phase === 'snapped', 'boss phase');
  const bossName = name || BOSSES[Math.floor(g.rng() * BOSSES.length)];
  const row = SPECIES.find(s => s[0] === bossName);
  assert(row && BOSSES.includes(bossName), 'boss species ' + bossName);
  const spotIdx = SPOTS.findIndex(s => s.startsWith(row[1] + ' SPOT'));
  if (spotIdx >= 0) g.spot = spotIdx; // travel to the boss habitat
  g.cast++; g.phase = 'wait'; g.biteTick = 0; g.boss = true; g.bossName = bossName;
  g.fish = row; g.kg = Math.round(row[2] * 1.5 * 10) / 10;
  g.flashAt = 24 + Math.floor(g.rng() * 30);
  if (g.lureFast) g.flashAt = Math.max(5, g.flashAt - 15);
  g.log.push('BOSS cast at ' + SPOTS[g.spot] + ': ' + bossName + ' ' + g.kg + ' kg');
  return bossName;
}
function tickWait(g) { // advance waiting; returns true on the bite flash tick
  if (g.phase !== 'wait') return false;
  g.biteTick++;
  if (g.biteTick >= g.flashAt) { g.phase = 'bite'; g.biteTick = 0; return true; }
  return false;
}
// offset = ticks from the flash when the player sets the hook (can be <0 early)
function hookset(g, offset) {
  const perfectW = g.wideWindow ? 6 : 3, goodW = g.wideWindow ? 14 : 9;
  g.wideWindow = false;
  if (Math.abs(offset) > goodW) {
    g.phase = 'spat'; g.spat++;
    g.log.push((offset < 0 ? 'early' : 'late') + ' set: fish spits the lure, 0');
    return 'spat';
  }
  g.perfect = Math.abs(offset) <= perfectW;
  g.phase = 'fight'; g.tension = g.boss ? 48 : 38;
  g.distance = 60 + Math.round(g.kg);
  g.stamina = (40 + Math.round(g.kg * 1.2)) * (g.boss ? 2 : 1);
  const strong = MOVES.filter(m => m[1] >= 12); // bosses only run/jump/surge
  const deck = g.boss ? strong : MOVES;
  g.intent = [deck[Math.floor(g.rng() * deck.length)], deck[Math.floor(g.rng() * deck.length)]];
  g.log.push((g.perfect ? 'PERFECT set x2' : 'hooked') + ': ' +
    (g.boss ? 'BOSS ' : '') + g.fish[0] + ' ' + g.kg + ' kg');
  return g.perfect ? 'perfect' : 'hooked';
}
function fishMove(g) {
  const deck = g.boss ? MOVES.filter(mv => mv[1] >= 12) : MOVES;
  const m = g.intent[0]; g.intent = [g.intent[1], deck[Math.floor(g.rng() * deck.length)]];
  g.tension += Math.max(2, m[1] - g.dragBonus); g.distance += m[2]; g.stamina -= 6;
  if (g.tension >= g.snapAt) { g.phase = 'snapped'; g.snapped++; g.log.push(m[0] + ': LINE SNAPS, pays 0'); return 'snapped'; }
  return m[0];
}
function reel(g) { // crank: close distance, tension climbs, fish tires
  assert(g.phase === 'fight', 'reel phase');
  g.distance -= 18; g.tension += Math.max(2, 7 - g.rodRelief); g.stamina -= 10;
  if (g.tension >= g.snapAt) { g.phase = 'snapped'; g.snapped++; g.log.push('reel: LINE SNAPS, pays 0'); return 'snapped'; }
  if (g.distance <= 0 || g.stamina <= 0) return landFish(g);
  return fishMove(g);
}
function giveLine(g) { // drop the rod tip: tension bleeds off, fish takes line
  assert(g.phase === 'fight', 'give phase');
  g.tension = Math.max(5, g.tension - 22 - g.dragBonus); g.distance += 10; g.stamina -= 4;
  return fishMove(g);
}
function payout(g) {
  let p = g.kg * g.fish[3] * (g.perfect ? 2 : 1);
  if (g.gaffBonus) p = Math.round(p * 1.1);
  return Math.round(p);
}
function landFish(g) {
  const p = payout(g); g.coins += p; g.phase = 'landed'; g.landed++; g.gaffBonus = false;
  if (g.kg > g.bestKg) g.bestKg = g.kg;
  if (p > g.bestPay) g.bestPay = p;
  g.log.push('LANDED ' + g.fish[0] + ' ' + g.kg + ' kg +' + p);
  return 'landed';
}
const CARD_COST = { 'Heavy Drag': 1, 'Braid Leader': 1, 'Minnow Lure': 1, 'Gaff': 2, 'Chum Slick': 2 };
function playCard(g, i) {
  const card = g.hand[i]; assert(card, 'card exists');
  assert(g.energy >= CARD_COST[card], 'energy for ' + card);
  g.energy -= CARD_COST[card]; g.hand.splice(i, 1);
  if (card === 'Heavy Drag') g.tension = Math.max(5, g.tension - 20);
  if (card === 'Braid Leader') g.wideWindow = true;
  if (card === 'Minnow Lure') g.flashAt = Math.max(5, g.flashAt - 15);
  if (card === 'Gaff') g.gaffBonus = true;
  if (card === 'Chum Slick') g.chum = true;
  g.log.push('card: ' + card);
  return card;
}
// ---- tackle shop: real purchases, coins spent, stats change -----------------
// [id, name, effect label, price, one-time?] — frame 4 renders exactly this.
const SHOP_ITEMS = [
  ['rod', 'TUNA STAND-UP 5.5FT', 'Rod · reel tension −5', 12000, true],
  ['reel', 'LEVER DRAG 50W', 'Reel · drag +6 vs runs', 18500, true],
  ['line', '65 LB BRAID', 'Line · snaps at 110%', 4200, true],
  ['lure', 'MACKEREL MINNOW', 'Lure · bite −15 ticks', 900, true],
  ['chum', 'CHUM SLICK', 'Next fish ×2 size', 2400, false],
  ['gaff', 'GAFF', 'Landed +10%', 3100, false],
];
function buyItem(g, i) {
  const it = SHOP_ITEMS[i]; assert(it, 'shop item exists');
  assert(!(it[4] && g.owned[it[0]]), it[1] + ' already owned');
  assert(g.coins >= it[3], 'need ' + it[3] + ' coins for ' + it[1] + ', have ' + g.coins);
  g.coins -= it[3]; g.owned[it[0]] = (g.owned[it[0]] || 0) + 1;
  if (it[0] === 'rod') g.rodRelief = 5;          // reeling adds 2 tension, not 7
  if (it[0] === 'reel') g.dragBonus = 6;         // runs surge less, give-line bleeds more
  if (it[0] === 'line') g.snapAt = 110;          // braid holds past 100%
  if (it[0] === 'lure') g.lureFast = true;       // bite flash comes 15 ticks sooner
  if (it[0] === 'chum') g.chum = true;           // next cast: double-size fish
  if (it[0] === 'gaff') g.gaffBonus = true;      // next landed fish +10%
  g.log.push('bought ' + it[1] + ' for ' + it[3] + ', coins ' + g.coins);
  return it[1];
}
// ---- live animation tick: pure state -> motion offsets ----------------------
// Driven by requestAnimationFrame in the browser; asserted headless below.
function animTick(g, dt) {
  const a = g.anim; a.t += dt;
  const fight = g.phase === 'fight' || g.phase === 'bite';
  a.fishY = Math.sin(a.t * (fight ? 3.4 : 1.6)) * (fight ? 16 : 7);       // leap / swim bob
  a.fishAng = Math.sin(a.t * 2.7) * (fight ? .09 : .04);                  // body thrash
  a.splash = 1 + Math.sin(a.t * 5.2) * .22;                               // spray pulsing
  a.rodShake = (g.tension / 100) * Math.sin(a.t * 31) * .05;              // blank shudders under load
  a.flashOn = Math.floor(a.t * 6) % 2 === 0;                              // BITE flash blink
  return a;
}

// ---- HUD: every number from live state; preset frames pass no game and
// get the exact cover numbers (cast 23, 91 KG bluefin, tension 72, ...). ----
function hud(g) {
  if (!g) return { cast: 23, coins: 12480, spotLabel: 'OPEN SEA · SPOT 9/16',
    kgLabel: '91 KG', landLabel: 'LAND +58,240', fishLabel: 'BLUEFIN TUNA · PERFECT SET ×2',
    fishName: 'Atlantic Bluefin Tuna', fishDetail: '91 kg · 320/kg · perfect set ×2',
    landValue: 58240, dist: 74, stamina: 52,
    next: 'JUMP +12', then: 'RUN +16', tension: 72, energy: 2, landed: 17,
    plan: '91 KG × 320 ×2 PERFECT SET = LAND 58,240',
    rows: [['Fish','BLUEFIN 91 KG'],['Price','320 ×2 SET'],['Distance','74 m'],
      ['Stamina','52'],['Drag','HEAVY'],['Snap risk','72%']] };
  const fish = g.fish, pay = fish ? payout(g) : 0;
  const short = fish ? fish[0].replace(/^Atlantic /, '').toUpperCase() : 'NO FISH YET';
  return { cast: g.cast, coins: g.coins,
    spotLabel: spotHabitat(g) + ' · SPOT ' + (g.spot + 1) + '/16',
    kgLabel: fish ? g.kg + ' KG' : '— KG',
    landLabel: 'LAND +' + pay.toLocaleString('en-US'),
    fishLabel: fish ? fish[0].toUpperCase() + (g.perfect ? ' · PERFECT SET ×2' : ' · ' + g.phase.toUpperCase())
                    : 'CAST A LURE · WAIT FOR THE FLASH',
    fishName: fish ? fish[0] : 'No fish yet',
    fishDetail: fish ? g.kg + ' kg · ' + fish[3] + '/kg' +
      (g.perfect ? ' · perfect set ×2' : ' · ' + g.phase) : 'cast a lure, wait for the flash',
    landValue: pay, dist: Math.max(0, Math.round(g.distance)),
    stamina: Math.max(0, Math.round(g.stamina)),
    next: g.intent[0][0] + ' +' + g.intent[0][1],
    then: g.intent[1][0] + ' +' + g.intent[1][1],
    tension: Math.round(g.tension), energy: g.energy, landed: g.landed,
    plan: fish ? g.kg + ' KG × ' + fish[3] + (g.perfect ? ' ×2 PERFECT SET' : '') +
            ' = LAND ' + pay.toLocaleString('en-US')
               : 'CAST A LURE — SET THE HOOK IN THE FLASH',
    rows: [['Fish', fish ? short + ' ' + g.kg + ' KG' : '—'],
      ['Price', fish ? fish[3] + (g.perfect ? ' ×2 SET' : ' / KG') : '—'],
      ['Distance', Math.max(0, Math.round(g.distance)) + ' m'],
      ['Stamina', String(Math.max(0, Math.round(g.stamina)))],
      ['Drag', g.owned.reel ? 'HEAVY' : 'STANDARD'],
      ['Snap risk', Math.round(g.tension) + '%']] };
}
function handCards(g) { // live hand -> card UI rows (spent cards disappear)
  if (!g) return CARDS_UI;
  return g.hand.map(name => CARDS_UI.find(c => c[0] === name)).filter(Boolean);
}

// ---- painted rendering ----------------------------------------------------
const W = 1280, H = 800;
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b);
  x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r);
  x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function txt(x, s, a, b, size, color, align, weight) {
  x.fillStyle = color; x.textAlign = align || 'center';
  x.font = (weight || 'bold') + ' ' + size + 'px Arial, Helvetica, sans-serif';
  x.fillText(s, a, b); }
function panel(x, a, b, w, h, fill) { rr(x, a, b, w, h, 12);
  x.fillStyle = fill || 'rgba(9,25,44,.94)'; x.fill();
  x.strokeStyle = 'rgba(84,130,170,.55)'; x.lineWidth = 1.6; x.stroke(); }

function skySea(x, horizon) {
  const g = x.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, '#1d0b45'); g.addColorStop(.34, '#5e2568'); g.addColorStop(.62, '#b23a5e');
  g.addColorStop(.84, '#e2603f'); g.addColorStop(1, '#f7b733');
  x.fillStyle = g; x.fillRect(0, 0, W, horizon);
  x.fillStyle = 'rgba(255,244,214,.8)'; // early stars in the violet band
  for (let i = 0; i < 46; i++) { const sx = (i * 271) % 1280, sy = 52 + (i * 53) % 130;
    x.globalAlpha = .25 + (i % 4) * .18; x.fillRect(sx, sy, 2.4, 2.4); }
  x.globalAlpha = 1;
  // sun with layered halo + rays, low over the water
  for (const [r, a] of [[150, .10], [112, .16], [82, .24]]) {
    x.fillStyle = 'rgba(255,196,110,' + a + ')';
    x.beginPath(); x.arc(905, horizon - 92, r, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(255,214,140,.30)'; x.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105);
    x.beginPath(); x.moveTo(905 + Math.cos(a) * 70, horizon - 92 + Math.sin(a) * 70);
    x.lineTo(905 + Math.cos(a) * 128, horizon - 92 + Math.sin(a) * 128); x.stroke(); }
  const sun = x.createRadialGradient(888, horizon - 112, 8, 905, horizon - 92, 60);
  sun.addColorStop(0, '#fff3cf'); sun.addColorStop(.7, '#ffd98a'); sun.addColorStop(1, '#f7a83c');
  x.fillStyle = sun; x.beginPath(); x.arc(905, horizon - 92, 58, 0, 7); x.fill();
  // shaded cloud banks: dark violet bellies, lit rims
  for (const [cx, cy, s] of [[220,122,1],[520,86,.72],[1085,112,.92],[745,158,.55],[90,196,.6]]) {
    x.fillStyle = 'rgba(74,34,92,.78)';
    x.beginPath(); x.ellipse(cx, cy + 9 * s, 100 * s, 19 * s, 0, 0, 7); x.fill();
    x.fillStyle = 'rgba(255,205,170,.82)';
    x.beginPath(); x.ellipse(cx - 14 * s, cy, 92 * s, 18 * s, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(cx + 48 * s, cy + 4 * s, 66 * s, 14 * s, 0, 0, 7); x.fill();
    x.fillStyle = 'rgba(255,236,205,.9)';
    x.beginPath(); x.ellipse(cx - 30 * s, cy - 8 * s, 52 * s, 11 * s, 0, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(30,16,54,.85)'; x.lineWidth = 2.4; // distant gulls
  for (const [gx, gy, s] of [[360,205,1],[412,222,.75],[1010,196,.85]]) {
    x.beginPath(); x.moveTo(gx - 13 * s, gy); x.quadraticCurveTo(gx - 4 * s, gy - 8 * s, gx, gy);
    x.quadraticCurveTo(gx + 5 * s, gy - 8 * s, gx + 14 * s, gy); x.stroke(); }
  // three headland layers with sunset rim light
  const ridge = (pts, fill, rim) => { x.fillStyle = fill; x.beginPath();
    x.moveTo(pts[0][0], horizon); for (const p of pts) x.lineTo(p[0], horizon + p[1]);
    x.lineTo(pts[pts.length - 1][0], horizon); x.closePath(); x.fill();
    x.strokeStyle = rim; x.lineWidth = 2.6; x.beginPath();
    x.moveTo(pts[0][0], horizon + pts[0][1]);
    for (const p of pts.slice(1)) x.lineTo(p[0], horizon + p[1]); x.stroke(); };
  ridge([[0,-96],[210,-168],[430,-118],[640,-152],[830,-70]], '#4a2568', 'rgba(255,170,120,.55)');
  ridge([[700,-58],[930,-138],[1120,-92],[1280,-122]], '#3a1c5e', 'rgba(255,170,120,.45)');
  ridge([[0,-118],[300,-185],[560,-95],[760,-8]], '#2c154e', 'rgba(255,150,105,.6)');
  ridge([[820,-6],[1050,-130],[1280,-70]], '#1e0e3c', 'rgba(255,150,105,.5)');
  // tiny distant boat silhouette on the glitter
  x.fillStyle = 'rgba(20,12,40,.9)';
  x.beginPath(); x.moveTo(1122, horizon - 4); x.lineTo(1178, horizon - 4);
  x.lineTo(1166, horizon + 7); x.lineTo(1134, horizon + 7); x.closePath(); x.fill();
  x.fillRect(1147, horizon - 26, 3, 23);
  x.beginPath(); x.moveTo(1150, horizon - 26); x.lineTo(1150, horizon - 5);
  x.lineTo(1172, horizon - 5); x.closePath(); x.fill();
  const sea = x.createLinearGradient(0, horizon, 0, H);
  sea.addColorStop(0, '#2a93a0'); sea.addColorStop(.22, '#177084');
  sea.addColorStop(.55, '#0d4f6e'); sea.addColorStop(1, '#06223a');
  x.fillStyle = sea; x.fillRect(0, horizon, W, H - horizon);
  x.fillStyle = 'rgba(255,190,110,.20)'; x.fillRect(0, horizon, W, 5); // horizon glow line
  for (let i = 0; i < 7; i++) { // rolling swell bands, darker toward viewer
    const y = horizon + 26 + i * 42;
    x.fillStyle = 'rgba(6,34,58,' + (.10 + i * .035) + ')';
    x.beginPath(); x.moveTo(0, y);
    for (let sx = 0; sx <= 1280; sx += 160)
      x.quadraticCurveTo(sx + 80, y - 13 - (i % 3) * 4, sx + 160, y);
    x.lineTo(1280, y + 22); x.lineTo(0, y + 22); x.closePath(); x.fill(); }
  x.strokeStyle = 'rgba(255,216,140,.65)'; x.lineWidth = 3.4; // sun glitter path
  for (let i = 0; i < 17; i++) { const y = horizon + 13 + i * 16, w = 36 + i * 14;
    const off = ((i * 47) % 53) - 26;
    x.beginPath(); x.moveTo(905 - w / 2 + off, y); x.lineTo(905 + w / 2 + off * .4, y); x.stroke(); }
  x.strokeStyle = 'rgba(190,240,248,.42)'; x.lineWidth = 2.2; // foam-capped wavelets
  for (let i = 0; i < 30; i++) { const y = horizon + 12 + (i * 41) % 300, sx = (i * 173) % 1220;
    x.beginPath(); x.moveTo(sx, y); x.quadraticCurveTo(sx + 26, y - 7, sx + 56, y); x.stroke();
    if (i % 3 === 0) { x.fillStyle = 'rgba(235,252,255,.75)';
      x.beginPath(); x.ellipse(sx + 28, y - 5, 9, 2.6, 0, 0, 7); x.fill(); } }
  // foreground spray droplets framing the action
  x.fillStyle = 'rgba(228,248,255,.85)';
  for (let i = 0; i < 20; i++) { const fx = i < 10 ? (i * 37) % 210 : 1080 + (i * 41) % 190;
    const fy = horizon + 44 + (i * 61) % 150;
    x.beginPath(); x.arc(fx, fy, 2 + (i % 3), 0, 7); x.fill(); }
  // visible brushwork: broken horizontal strokes in sky and sea (deterministic)
  const rnd = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  x.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const inSky = i < 62, bx = rnd(i) * 1240, by = inSky ? 56 + rnd(i + 500) * (horizon - 90)
      : horizon + 14 + rnd(i + 500) * 270;
    const len = 34 + rnd(i + 900) * 96;
    x.strokeStyle = inSky ? 'rgba(255,190,150,' + (.05 + rnd(i + 7) * .09) + ')'
      : 'rgba(170,235,245,' + (.05 + rnd(i + 7) * .10) + ')';
    x.lineWidth = 3 + rnd(i + 13) * 7;
    x.beginPath(); x.moveTo(bx, by);
    x.quadraticCurveTo(bx + len / 2, by - 3 + rnd(i + 21) * 6, bx + len, by); x.stroke();
  }
  for (let i = 0; i < 60; i++) { // darker impasto flecks for depth
    const bx = rnd(i + 2000) * 1260, by = 60 + rnd(i + 2500) * 690;
    x.strokeStyle = 'rgba(16,8,44,' + (.05 + rnd(i + 3) * .08) + ')';
    x.lineWidth = 2.5 + rnd(i + 31) * 5;
    x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + 22 + rnd(i + 41) * 52, by - 2); x.stroke();
  }
}
// Painterly finish over the whole frame: canvas grain + soft vignette.
// Deterministic hash placement so every render is byte-identical.
function paintFinish(x) {
  const rnd = i => { const v = Math.sin(i * 269.5 + 183.3) * 28001.8384; return v - Math.floor(v); };
  for (let i = 0; i < 1100; i++) {
    x.fillStyle = i % 2 ? 'rgba(255,246,224,' + (.03 + rnd(i) * .06) + ')'
      : 'rgba(10,6,32,' + (.03 + rnd(i) * .06) + ')';
    x.fillRect(rnd(i + 4000) * W, rnd(i + 6000) * 779, 1.7, 1.7);
  }
  const vg = x.createRadialGradient(640, 390, 360, 640, 405, 880);
  vg.addColorStop(0, 'rgba(12,6,36,0)'); vg.addColorStop(1, 'rgba(12,6,36,.30)');
  x.fillStyle = vg; x.fillRect(0, 0, W, 781);
}
function splash(x, cx, cy, s) {
  x.fillStyle = 'rgba(230,250,255,.92)';
  for (let i = 0; i < 26; i++) { const a = Math.PI * (0.08 + 0.84 * (i / 25));
    const r = (46 + (i * 37) % 70) * s;
    x.beginPath(); x.arc(cx + Math.cos(a) * r * 1.5, cy - Math.sin(a) * r, (3 + (i % 4)) * s, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(230,250,255,.8)'; x.lineWidth = 3 * s;
  x.beginPath(); x.ellipse(cx, cy + 6 * s, 120 * s, 17 * s, 0, 0, 7); x.stroke();
  x.beginPath(); x.ellipse(cx, cy + 12 * s, 175 * s, 23 * s, 0, 0, 7); x.stroke();
}
// Bluefin tuna, species-true: torpedo body, metallic blue back, silver belly,
// yellow finlets, sickle pectoral + second dorsal, forked tail, gill plate.
function drawTuna(x, cx, cy, s, ang) {
  x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(s, s);
  const body = x.createLinearGradient(0, -95, 0, 95);
  body.addColorStop(0, '#123a6e'); body.addColorStop(.38, '#1d5f9e');
  body.addColorStop(.58, '#7fb6c9'); body.addColorStop(.78, '#e8f0ee'); body.addColorStop(1, '#cfd8d2');
  x.fillStyle = body; x.beginPath(); // torpedo body, nose left
  x.moveTo(-285, 6); x.quadraticCurveTo(-235, -78, -90, -94);
  x.quadraticCurveTo(120, -104, 238, -30); x.quadraticCurveTo(262, -12, 262, 0);
  x.quadraticCurveTo(262, 14, 236, 34); x.quadraticCurveTo(110, 100, -95, 92);
  x.quadraticCurveTo(-232, 76, -285, 6); x.closePath(); x.fill();
  x.save(); x.clip(); // painted detail kept inside the torpedo silhouette
  const sheen = x.createLinearGradient(-285, -95, 262, 60);
  sheen.addColorStop(0, 'rgba(255,255,255,.30)'); sheen.addColorStop(.35, 'rgba(255,255,255,0)');
  sheen.addColorStop(.72, 'rgba(90,200,220,.16)'); sheen.addColorStop(1, 'rgba(6,26,58,.28)');
  x.fillStyle = sheen; x.fillRect(-290, -110, 560, 220);
  x.fillStyle = 'rgba(16,64,120,.55)'; // dark blue back saddle
  x.beginPath(); x.moveTo(-285, -18); x.quadraticCurveTo(-120, -104, 120, -100);
  x.quadraticCurveTo(230, -70, 262, -22); x.quadraticCurveTo(80, -46, -90, -40);
  x.quadraticCurveTo(-220, -34, -285, -18); x.closePath(); x.fill();
  x.fillStyle = 'rgba(64,190,205,.5)'; // iridescent lateral stripe
  x.beginPath(); x.moveTo(-268, -6); x.quadraticCurveTo(0, -34, 252, -8);
  x.quadraticCurveTo(0, 6, -252, 14); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(220,242,248,.34)'; x.lineWidth = 1.7; // scale rows
  for (let r = 0; r < 6; r++) for (let i = 0; i < 15; i++) {
    const sx = -205 + i * 31 + (r % 2) * 15, sy = -52 + r * 21;
    x.beginPath(); x.arc(sx, sy, 17, .25, 2.55); x.stroke(); }
  x.strokeStyle = 'rgba(10,44,84,.30)';
  for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) {
    const sx = -180 + i * 34 + (r % 2) * 16, sy = 8 + r * 20;
    x.beginPath(); x.arc(sx, sy, 18, .25, 2.55); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.20)'; // wet highlight along the flank
  x.beginPath(); x.ellipse(-40, -58, 190, 17, -.05, 0, 7); x.fill();
  x.lineCap = 'round'; // broken brush strokes following the body curve
  for (let i = 0; i < 34; i++) {
    const bx = -250 + (i * 67) % 480, by = -78 + (i * 37) % 150;
    x.strokeStyle = by < -18 ? 'rgba(120,205,235,' + (.10 + (i % 4) * .05) + ')'
      : 'rgba(255,255,250,' + (.12 + (i % 4) * .05) + ')';
    x.lineWidth = 3 + (i % 3) * 2.4;
    x.beginPath(); x.moveTo(bx, by);
    x.quadraticCurveTo(bx + 30, by - 5, bx + 62, by + 2); x.stroke();
  }
  x.restore();
  x.strokeStyle = 'rgba(10,40,80,.55)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(-285, 6); x.quadraticCurveTo(-235, -78, -90, -94);
  x.quadraticCurveTo(120, -104, 238, -30); x.quadraticCurveTo(262, -12, 262, 0);
  x.quadraticCurveTo(262, 14, 236, 34); x.quadraticCurveTo(110, 100, -95, 92);
  x.quadraticCurveTo(-232, 76, -285, 6); x.closePath(); x.stroke();
  x.fillStyle = '#0f2c56'; // first dorsal
  x.beginPath(); x.moveTo(-70, -90); x.quadraticCurveTo(-30, -150, 28, -96);
  x.quadraticCurveTo(-20, -84, -70, -90); x.fill();
  x.fillStyle = '#e8c832'; // sickle second dorsal + anal fin (bluefin yellow)
  x.beginPath(); x.moveTo(150, -66); x.quadraticCurveTo(196, -122, 214, -60);
  x.quadraticCurveTo(180, -50, 150, -66); x.fill();
  x.beginPath(); x.moveTo(148, 66); x.quadraticCurveTo(194, 120, 212, 58);
  x.quadraticCurveTo(178, 50, 148, 66); x.fill();
  for (let i = 0; i < 7; i++) { // yellow finlets toward tail, top and bottom
    const fx = 196 + i * 11, fy = 44 - i * 5;
    x.beginPath(); x.moveTo(fx, -fy); x.lineTo(fx + 13, -fy - 17); x.lineTo(fx + 15, -fy + 3); x.fill();
    x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + 13, fy + 17); x.lineTo(fx + 15, fy - 3); x.fill(); }
  x.fillStyle = '#123a6e'; // forked crescent tail
  x.beginPath(); x.moveTo(252, -8); x.quadraticCurveTo(330, -96, 352, -118);
  x.quadraticCurveTo(330, -40, 306, -4); x.quadraticCurveTo(332, 38, 350, 116);
  x.quadraticCurveTo(326, 92, 252, 10); x.closePath(); x.fill();
  x.fillStyle = '#1d5f9e'; // long sickle pectoral fin
  x.beginPath(); x.moveTo(-128, 34); x.quadraticCurveTo(-58, 118, 6, 128);
  x.quadraticCurveTo(-66, 62, -104, 26); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(16,52,96,.65)'; x.lineWidth = 4; // gill plate curve
  x.beginPath(); x.moveTo(-168, -72); x.quadraticCurveTo(-128, 0, -166, 74); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; // lateral sheen + scale arcs
  x.beginPath(); x.moveTo(-240, -18); x.quadraticCurveTo(0, -44, 240, -12); x.stroke();
  for (let i = 0; i < 9; i++) { x.beginPath();
    x.arc(-90 + i * 38, -34 + (i % 2) * 26, 21, .4, 2.4); x.stroke(); }
  x.fillStyle = '#0a1626'; x.beginPath(); x.arc(-222, -26, 13, 0, 7); x.fill(); // eye
  x.fillStyle = '#fff'; x.beginPath(); x.arc(-226, -31, 4.5, 0, 7); x.fill();
  x.strokeStyle = '#0a2c50'; x.lineWidth = 5; // mouth, slightly open on the hook
  x.beginPath(); x.moveTo(-286, 8); x.quadraticCurveTo(-248, 26, -206, 20); x.stroke();
  x.restore();
  return { mouthX: cx + Math.cos(ang) * -285 * s - Math.sin(ang) * 10 * s,
           mouthY: cy + Math.sin(ang) * -285 * s + Math.cos(ang) * 10 * s };
}
// Angler leaning into the fight, bent rod, reel, guides, line to the hook.
function drawAnglerRod(x, mouthX, mouthY, bend, dy) {
  dy = dy || 0; x.save(); x.translate(0, dy); mouthY -= dy;
  x.fillStyle = '#5a3a22'; x.beginPath(); // boat hull + gunwale
  x.moveTo(58, 612); x.lineTo(430, 612); x.lineTo(392, 668); x.lineTo(104, 668); x.closePath(); x.fill();
  x.save(); x.clip(); // hull planks + sunset sheen + waterline
  x.strokeStyle = 'rgba(30,16,6,.55)'; x.lineWidth = 3;
  for (const py of [626, 642, 656]) { x.beginPath(); x.moveTo(50, py); x.lineTo(438, py); x.stroke(); }
  x.fillStyle = 'rgba(255,170,100,.22)'; x.fillRect(50, 612, 388, 10);
  x.fillStyle = 'rgba(10,60,80,.5)'; x.fillRect(50, 652, 388, 18);
  x.restore();
  x.fillStyle = '#7a4e2c'; x.fillRect(50, 598, 388, 17);
  x.fillStyle = '#96683a'; x.fillRect(50, 598, 388, 5);
  x.fillStyle = '#14405e'; rr(x, 96, 566, 62, 34, 6); x.fill(); // tackle box on deck
  x.fillStyle = '#e8b64c'; x.fillRect(96, 580, 62, 5); x.fillRect(120, 574, 14, 9);
  x.fillStyle = '#8a2f28'; x.beginPath(); // bait bucket
  x.moveTo(356, 570); x.lineTo(392, 570); x.lineTo(387, 600); x.lineTo(361, 600); x.closePath(); x.fill();
  x.strokeStyle = '#c8ccd2'; x.lineWidth = 2.6;
  x.beginPath(); x.arc(374, 570, 16, Math.PI, 0); x.stroke();
  x.fillStyle = '#2c4a6e'; x.fillRect(196, 520, 26, 82); x.fillRect(232, 520, 26, 82); // legs braced
  x.fillStyle = '#1c1c22'; x.fillRect(190, 596, 38, 12); x.fillRect(226, 596, 38, 12);
  x.save(); x.translate(228, 522); x.rotate(-.34); // torso leaning back against the fish
  const jacket = x.createLinearGradient(-34, -118, 36, 6);
  jacket.addColorStop(0, '#d64535'); jacket.addColorStop(.6, '#b8322a'); jacket.addColorStop(1, '#8a2018');
  x.fillStyle = jacket; rr(x, -34, -118, 70, 124, 22); x.fill();
  x.fillStyle = '#e8b64c'; x.fillRect(-34, -26, 70, 11); // belt
  x.fillStyle = 'rgba(255,220,150,.85)'; x.fillRect(-4, -116, 7, 88); // zipper placket
  x.fillStyle = '#14405e'; rr(x, -30, -92, 24, 30, 6); x.fill(); // chest pocket
  x.fillStyle = '#ffd98a'; x.fillRect(-30, -92, 24, 6);
  x.restore();
  x.fillStyle = '#f2c49b'; x.beginPath(); x.arc(196, 392, 27, 0, 7); x.fill(); // head
  x.fillStyle = '#6e4a2f'; x.beginPath(); // beard + jaw shade
  x.arc(202, 404, 19, .15, Math.PI - .4); x.quadraticCurveTo(196, 424, 184, 406); x.closePath(); x.fill();
  x.fillStyle = '#241a12'; x.beginPath(); x.arc(210, 390, 3.2, 0, 7); x.fill(); // eye on the fish
  x.strokeStyle = '#a86a42'; x.lineWidth = 2.6; // nose + grin strain
  x.beginPath(); x.moveTo(220, 394); x.lineTo(226, 400); x.stroke();
  x.fillStyle = '#14405e'; x.beginPath(); x.ellipse(196, 370, 46, 13, -.12, 0, 7); x.fill(); // cap
  x.fillRect(172, 340, 50, 32);
  x.fillStyle = '#e8b64c'; x.fillRect(172, 362, 50, 7); // cap band
  x.fillStyle = '#0e2c44'; x.beginPath(); x.ellipse(228, 374, 24, 7, .18, 0, 7); x.fill(); // peak
  const handX = 292, handY = 468, tipX = 640, tipY = 300 - bend * 60;
  x.strokeStyle = '#b8322a'; x.lineWidth = 21; x.lineCap = 'round'; // arms to the grip
  x.beginPath(); x.moveTo(216, 448); x.quadraticCurveTo(268, 452, handX, handY); x.stroke();
  x.beginPath(); x.moveTo(224, 478); x.quadraticCurveTo(262, 500, 282, 496); x.stroke();
  x.fillStyle = '#e8b64c'; // fighting gloves gripping butt + foregrip
  x.beginPath(); x.arc(handX, handY, 13, 0, 7); x.fill();
  x.beginPath(); x.arc(282, 496, 12, 0, 7); x.fill();
  x.strokeStyle = '#8a6a1e'; x.lineWidth = 2.4;
  x.beginPath(); x.arc(handX, handY, 8, -.6, 2.2); x.stroke();
  x.strokeStyle = '#26303c'; x.lineWidth = 9; // rod butt + grip
  x.beginPath(); x.moveTo(262, 508); x.lineTo(handX + 26, handY - 8); x.stroke();
  x.fillStyle = '#c8ccd2'; x.beginPath(); x.arc(306, 492, 21, 0, 7); x.fill(); // reel body
  x.fillStyle = '#39424e'; x.beginPath(); x.arc(306, 492, 12, 0, 7); x.fill();
  x.strokeStyle = '#39424e'; x.lineWidth = 5;
  x.beginPath(); x.moveTo(306, 492); x.lineTo(332, 518); x.stroke(); // reel handle
  x.fillStyle = '#e8b64c'; x.beginPath(); x.arc(334, 520, 7, 0, 7); x.fill();
  // bent blank: quadratic from grip through a deep belly to the tip
  const bellyX = 470, bellyY = 420 - bend * 30;
  x.strokeStyle = '#1d2733'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(handX + 20, handY - 10);
  x.quadraticCurveTo(bellyX, bellyY, tipX, tipY); x.stroke();
  x.lineWidth = 3.5;
  x.beginPath(); x.moveTo(bellyX + 60, bellyY - 38 - bend * 18);
  x.quadraticCurveTo(580, 340 - bend * 44, tipX, tipY); x.stroke();
  const guides = []; // ring guides along the blank
  for (const t of [.18, .38, .58, .78, .95]) {
    const gx = (1-t)*(1-t)*(handX+20) + 2*(1-t)*t*bellyX + t*t*tipX;
    const gy = (1-t)*(1-t)*(handY-10) + 2*(1-t)*t*bellyY + t*t*tipY;
    guides.push([gx, gy]);
    x.strokeStyle = '#c8ccd2'; x.lineWidth = 3;
    x.beginPath(); x.arc(gx, gy + 9, 8 - t * 3.5, 0, 7); x.stroke(); }
  // one unbroken line: reel -> guides -> tip -> hook in the mouth, taut with sag
  x.strokeStyle = 'rgba(245,250,255,.95)'; x.lineWidth = 2.6;
  x.beginPath(); x.moveTo(306, 476);
  for (const [gx, gy] of guides) x.lineTo(gx, gy + 9);
  x.lineTo(tipX, tipY);
  x.quadraticCurveTo((tipX + mouthX) / 2, (tipY + mouthY) / 2 + 5, mouthX, mouthY); // taut
  x.stroke();
  // minnow lure + treble hook at the mouth: silver-blue plug, lip, two trebles
  x.save(); x.translate(mouthX - 6, mouthY + 16); x.rotate(.5);
  const lg = x.createLinearGradient(0, -11, 0, 11);
  lg.addColorStop(0, '#1d5f9e'); lg.addColorStop(.6, '#cfe3ea'); lg.addColorStop(1, '#f4f7f5');
  x.fillStyle = lg; x.beginPath(); x.ellipse(0, 0, 34, 11, 0, 0, 7); x.fill();
  x.fillStyle = '#e2603f'; x.beginPath(); x.ellipse(-24, 3, 9, 6, 0, 0, 7); x.fill();
  x.fillStyle = '#0a1626'; x.beginPath(); x.arc(-22, -4, 3.4, 0, 7); x.fill();
  x.strokeStyle = '#9aa4ae'; x.lineWidth = 3;
  for (const hx of [-12, 16]) { x.beginPath(); x.moveTo(hx, 10); x.lineTo(hx, 20); x.stroke();
    for (const d of [-7, 0, 7]) { x.beginPath(); x.moveTo(hx, 20);
      x.quadraticCurveTo(hx + d, 30, hx + d * 1.5, 22); x.stroke(); } }
  x.restore();
  x.strokeStyle = '#d7dde3'; x.lineWidth = 4; // hook shank + barb in the jaw
  x.beginPath(); x.moveTo(mouthX - 2, mouthY + 2);
  x.quadraticCurveTo(mouthX + 16, mouthY + 26, mouthX + 30, mouthY + 12); x.stroke();
  x.beginPath(); x.moveTo(mouthX + 30, mouthY + 12); x.lineTo(mouthX + 20, mouthY + 6); x.stroke();
  x.restore();
}
const TAB_DEFS = [['gear', 'Gear'], ['spots', 'Spots'], ['log', 'Fish log']];
const TAB_X = [216, 356, 496], TAB_W = 128;
function header(x, o) { // clean top bar; tabs only on shop / spots screens
  x.fillStyle = '#071426'; x.fillRect(0, 0, W, 64);
  x.fillStyle = 'rgba(84,130,170,.5)'; x.fillRect(0, 64, W, 1.6);
  txt(x, 'HOOKSET!', 24, 42, 27, '#ffd98a', 'left');
  if (o.tabs) TAB_DEFS.forEach((t, i) => {
    const on = o.active === t[0];
    rr(x, TAB_X[i], 14, TAB_W, 36, 10);
    x.fillStyle = on ? '#e8b64c' : '#102a44'; x.fill();
    x.strokeStyle = on ? '#ffd98a' : 'rgba(84,130,170,.6)'; x.lineWidth = 1.6; x.stroke();
    txt(x, t[1], TAB_X[i] + TAB_W / 2, 38, 18, on ? '#241040' : '#cfe9f5');
  });
  else txt(x, o.spotLabel, 640, 40, 18, '#cfe9f5');
  txt(x, '◎ ' + o.coins.toLocaleString('en-US'), 1256, 30, 20, '#ffe9b0', 'right');
  txt(x, 'Cast ' + o.cast + ' of 40' + (o.tabs ? ' · ' + o.spotLabel : ''),
      1256, 53, 14, '#9fc3d8', 'right', 'normal');
}
function uiBg(x) { // quiet dark backdrop for shop / log / spots screens
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#081a30'); g.addColorStop(.6, '#0a2340'); g.addColorStop(1, '#061222');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(90,150,200,.10)'; x.lineWidth = 2;
  for (let i = 0; i < 6; i++) { x.beginPath();
    x.ellipse(1120, 760, 180 + i * 90, 70 + i * 34, -.25, 0, 7); x.stroke(); }
  x.fillStyle = 'rgba(160,210,240,.16)';
  for (let i = 0; i < 40; i++) x.fillRect((i * 173) % 1260, 84 + (i * 97) % 660, 2, 2);
}
function strikeTag(x, title, sub, accent) { // small label, never a banner
  panel(x, 24, 80, 356, 66);
  x.fillStyle = accent || '#e8b64c'; x.fillRect(24, 80, 6, 66);
  txt(x, title, 48, 109, 22, '#fff3d6', 'left');
  txt(x, sub, 48, 133, 15, '#9fc3d8', 'left', 'normal');
}
function tensionNeedle(x, a, b, w, pct) { // needle over SAFE / DRAG / SNAP zones
  txt(x, 'TENSION', a, b, 15, '#9fc3d8', 'left');
  txt(x, pct + '%', a + w, b, 17, pct >= 80 ? '#f2a49a' : '#fff3d6', 'right');
  const y = b + 12, zones = [[0, 55, '#2f9e4f'], [55, 80, '#e8b64c'], [80, 100, '#d63a2a']];
  for (const [lo, hi, c] of zones) { x.fillStyle = c;
    rr(x, a + w * lo / 100, y, w * (hi - lo) / 100, 13, 6); x.fill(); }
  x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 1.4;
  for (const t of [0, 25, 55, 80, 100]) { const tx = a + w * t / 100;
    x.beginPath(); x.moveTo(tx, y - 3); x.lineTo(tx, y + 16); x.stroke(); }
  const nx = a + w * Math.min(100, pct) / 100;
  x.fillStyle = '#fff'; x.strokeStyle = '#241040'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(nx, y - 2); x.lineTo(nx - 8, y - 15); x.lineTo(nx + 8, y - 15);
  x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(nx, y - 2); x.lineTo(nx, y + 16); x.stroke();
  txt(x, 'SAFE', a + w * .27, y + 31, 11, '#9fe8b0');
  txt(x, 'DRAG', a + w * .675, y + 31, 11, '#ffd98a');
  txt(x, 'SNAP', a + w * .90, y + 31, 11, '#f2a49a');
}
function strikeControls(x, h, o) { // one quiet bar: fish · intent+needle · reel/ease
  o = o || {};
  panel(x, 24, 672, 1232, 100);
  txt(x, h.fishName, 48, 706, 23, '#ffffff', 'left');
  txt(x, h.fishDetail, 48, 731, 16, '#cfe9f5', 'left', 'normal');
  txt(x, 'Land value ' + h.landValue.toLocaleString('en-US') + ' · ' + h.dist +
      ' m out · stamina ' + h.stamina, 48, 756, 16, '#ffd98a', 'left');
  x.fillStyle = 'rgba(84,130,170,.45)'; x.fillRect(432, 688, 1.6, 68);
  x.fillRect(900, 688, 1.6, 68);
  rr(x, 456, 686, 204, 30, 9); x.fillStyle = '#a52a20'; x.fill();
  txt(x, 'NEXT ' + h.next, 558, 707, 16, '#ffffff');
  rr(x, 672, 686, 204, 30, 9); x.fillStyle = '#14405e'; x.fill();
  x.strokeStyle = 'rgba(84,130,170,.7)'; x.lineWidth = 1.4; x.stroke();
  txt(x, 'THEN ' + h.then, 774, 707, 16, '#cfe9f5');
  tensionNeedle(x, 456, 736, 420, h.tension);
  const btn = (a, label, fill, fg, hot) => {
    rr(x, a, 688, 152, 46, 11); x.fillStyle = fill; x.fill();
    x.strokeStyle = hot ? '#ffd98a' : 'rgba(160,210,240,.55)';
    x.lineWidth = hot ? 3 : 1.6; x.stroke();
    txt(x, label, a + 76, 718, 19, fg);
  };
  btn(924, 'REEL  [R]', o.easeHot ? '#102a44' : '#1e7a3c', '#ffffff', !o.easeHot);
  btn(1088, 'EASE OFF  [G]', o.easeHot ? '#b96a1e' : '#102a44', '#ffffff', !!o.easeHot);
  txt(x, o.hint || ('Snap at ' + (o.snap || 100) + '% · pays 0'), 1082, 758, 15,
      o.easeHot ? '#ffd98a' : '#9fc3d8');
}
function fishArt(x, cx, cy, s, color, accent, bill) { // big readable card fish
  x.save(); x.translate(cx, cy); x.scale(s, s);
  const g = x.createLinearGradient(0, -42, 0, 42);
  g.addColorStop(0, color); g.addColorStop(.62, accent); g.addColorStop(1, '#eef3ee');
  x.fillStyle = g; x.beginPath();
  x.moveTo(-112, 2); x.quadraticCurveTo(-70, -40, 8, -42);
  x.quadraticCurveTo(66, -40, 88, -10); x.quadraticCurveTo(94, 0, 88, 12);
  x.quadraticCurveTo(62, 40, 4, 42); x.quadraticCurveTo(-72, 40, -112, 2);
  x.closePath(); x.fill();
  x.fillStyle = color; // forked tail + dorsal + pectoral
  x.beginPath(); x.moveTo(84, -8); x.quadraticCurveTo(116, -38, 124, -42);
  x.quadraticCurveTo(112, -12, 104, 0); x.quadraticCurveTo(114, 14, 122, 42);
  x.quadraticCurveTo(112, 34, 84, 10); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(-16, -40); x.quadraticCurveTo(8, -66, 34, -38);
  x.quadraticCurveTo(8, -32, -16, -40); x.fill();
  x.globalAlpha = .85;
  x.beginPath(); x.moveTo(-44, 22); x.quadraticCurveTo(-16, 52, 14, 54);
  x.quadraticCurveTo(-22, 34, -34, 16); x.closePath(); x.fill();
  x.globalAlpha = 1;
  x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 3;
  for (let i = 0; i < 4; i++) { x.beginPath();
    x.arc(-38 + i * 34, -6, 24, .5, 2.3); x.stroke(); }
  x.strokeStyle = 'rgba(8,30,54,.55)'; x.lineWidth = 3.4; // gill + mouth
  x.beginPath(); x.moveTo(-66, -30); x.quadraticCurveTo(-48, 0, -64, 32); x.stroke();
  x.beginPath(); x.moveTo(-112, 3); x.quadraticCurveTo(-92, 14, -72, 11); x.stroke();
  if (bill) { x.fillStyle = '#2a3a4e'; x.beginPath();
    x.moveTo(-108, -4); x.lineTo(-152, 8); x.lineTo(-106, 10); x.closePath(); x.fill(); }
  x.fillStyle = '#0a1626'; x.beginPath(); x.arc(-84, -12, 6, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(-86, -14, 2.2, 0, 7); x.fill();
  x.restore();
}
// Blue marlin boss: long bill, sail dorsal, vertical bars, forked tail.
function drawMarlin(x, cx, cy, s, ang) {
  x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(s, s);
  const body = x.createLinearGradient(0, -80, 0, 80);
  body.addColorStop(0, '#14295e'); body.addColorStop(.45, '#1d5f9e');
  body.addColorStop(.72, '#8fc3d4'); body.addColorStop(1, '#e8f0ee');
  x.fillStyle = '#1a3a72'; // tall sail dorsal
  x.beginPath(); x.moveTo(-120, -52); x.quadraticCurveTo(-40, -150, 70, -70);
  x.quadraticCurveTo(96, -52, 120, -34); x.quadraticCurveTo(0, -58, -120, -52);
  x.fill();
  x.fillStyle = body; x.beginPath(); // slender torpedo, nose left
  x.moveTo(-252, 8); x.quadraticCurveTo(-190, -58, -60, -66);
  x.quadraticCurveTo(130, -72, 246, -24); x.quadraticCurveTo(264, -8, 264, 2);
  x.quadraticCurveTo(262, 16, 240, 30); x.quadraticCurveTo(110, 76, -80, 66);
  x.quadraticCurveTo(-200, 54, -252, 8); x.closePath(); x.fill();
  x.save(); x.clip();
  x.fillStyle = 'rgba(16,52,110,.5)'; // vertical bars
  for (let i = 0; i < 8; i++) { const bx = -150 + i * 52;
    x.beginPath(); x.moveTo(bx, -72); x.quadraticCurveTo(bx + 16, 0, bx, 72);
    x.lineTo(bx + 20, 72); x.quadraticCurveTo(bx + 34, 0, bx + 20, -72);
    x.closePath(); x.fill(); }
  x.fillStyle = 'rgba(255,255,255,.22)';
  x.beginPath(); x.ellipse(-30, -44, 180, 14, -.04, 0, 7); x.fill();
  x.restore();
  x.fillStyle = '#2a3a4e'; // the bill, straight and hard
  x.beginPath(); x.moveTo(-248, -4); x.lineTo(-398, 26); x.lineTo(-246, 16);
  x.closePath(); x.fill();
  x.fillStyle = '#14295e'; // forked crescent tail + long pectoral
  x.beginPath(); x.moveTo(254, -10); x.quadraticCurveTo(332, -98, 356, -120);
  x.quadraticCurveTo(334, -40, 308, -4); x.quadraticCurveTo(334, 38, 352, 118);
  x.quadraticCurveTo(326, 92, 254, 12); x.closePath(); x.fill();
  x.fillStyle = '#1d5f9e';
  x.beginPath(); x.moveTo(-120, 30); x.quadraticCurveTo(-40, 112, 30, 124);
  x.quadraticCurveTo(-52, 56, -96, 22); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(16,52,96,.65)'; x.lineWidth = 4; // gill plate
  x.beginPath(); x.moveTo(-168, -54); x.quadraticCurveTo(-132, 0, -166, 56); x.stroke();
  x.fillStyle = '#0a1626'; x.beginPath(); x.arc(-214, -18, 12, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(-218, -23, 4.2, 0, 7); x.fill();
  x.strokeStyle = '#0a2c50'; x.lineWidth = 5; // jaw clamped on the hook
  x.beginPath(); x.moveTo(-252, 10); x.quadraticCurveTo(-218, 28, -182, 20); x.stroke();
  x.restore();
  return { mouthX: cx + Math.cos(ang) * -250 * s - Math.sin(ang) * 14 * s,
           mouthY: cy + Math.sin(ang) * -250 * s + Math.cos(ang) * 14 * s };
}
const GEAR_ROW_Y = 196, GEAR_ROW_H = 60;
function cardArt(x, name, cx, cy) { // mini painted art per tackle card
  x.save(); x.translate(cx, cy); x.lineCap = 'round';
  if (name === 'Heavy Drag') { // lever-drag reel with star drag
    x.fillStyle = '#39424e'; x.beginPath(); x.arc(0, 0, 15, 0, 7); x.fill();
    x.fillStyle = '#c8ccd2'; x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fill();
    x.strokeStyle = '#7a4e2c'; x.lineWidth = 2.4;
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
      x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 9, Math.sin(a) * 9); x.stroke(); }
    x.strokeStyle = '#39424e'; x.lineWidth = 4;
    x.beginPath(); x.moveTo(10, 8); x.lineTo(24, 16); x.stroke();
    x.fillStyle = '#e8b64c'; x.beginPath(); x.arc(26, 17, 5, 0, 7); x.fill();
    x.strokeStyle = '#d63a2a'; x.lineWidth = 3; // drag arrow easing tension
    x.beginPath(); x.arc(0, 0, 21, -2.4, -.7); x.stroke();
    x.beginPath(); x.moveTo(19, -9); x.lineTo(24, -3); x.lineTo(15, -2); x.closePath();
    x.fillStyle = '#d63a2a'; x.fill();
  } else if (name === 'Braid Leader') { // braided leader + snap swivel + hook
    x.strokeStyle = '#14405e'; x.lineWidth = 3;
    for (const d of [-4, 4]) { x.beginPath();
      for (let i = 0; i <= 6; i++) { const px = -26 + i * 7, py = d * (i % 2 ? 1 : -1) - 6;
        i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
    x.strokeStyle = '#9aa4ae'; x.lineWidth = 3;
    x.beginPath(); x.arc(20, -4, 6, 0, 7); x.stroke(); // swivel ring
    x.beginPath(); x.moveTo(24, 2); x.quadraticCurveTo(34, 14, 22, 18);
    x.quadraticCurveTo(13, 20, 14, 11); x.stroke(); // hook curve
    x.beginPath(); x.moveTo(14, 11); x.lineTo(20, 8); x.stroke(); // barb
  } else if (name === 'Minnow Lure') { // silver-blue minnow plug with trebles
    const lg = x.createLinearGradient(0, -10, 0, 10);
    lg.addColorStop(0, '#1d5f9e'); lg.addColorStop(.6, '#cfe3ea'); lg.addColorStop(1, '#f4f7f5');
    x.fillStyle = lg; x.beginPath(); x.ellipse(0, -2, 27, 10, -.12, 0, 7); x.fill();
    x.fillStyle = '#e2603f'; x.beginPath(); x.ellipse(-19, 1, 7, 5, 0, 0, 7); x.fill();
    x.fillStyle = '#0a1626'; x.beginPath(); x.arc(-17, -6, 3, 0, 7); x.fill();
    x.strokeStyle = '#9aa4ae'; x.lineWidth = 2.4;
    for (const hx of [-8, 14]) { x.beginPath(); x.moveTo(hx, 7); x.lineTo(hx, 14); x.stroke();
      for (const d of [-5, 0, 5]) { x.beginPath(); x.moveTo(hx, 14);
        x.quadraticCurveTo(hx + d, 21, hx + d * 1.5, 15); x.stroke(); } }
  } else if (name === 'Gaff') { // gaff pole + steel hook
    x.strokeStyle = '#7a4e2c'; x.lineWidth = 5;
    x.beginPath(); x.moveTo(-24, 18); x.lineTo(14, -12); x.stroke();
    x.strokeStyle = '#c8ccd2'; x.lineWidth = 4;
    x.beginPath(); x.moveTo(14, -12); x.quadraticCurveTo(30, -20, 28, -4);
    x.quadraticCurveTo(27, 4, 19, 2); x.stroke();
    x.fillStyle = '#e8b64c'; x.fillRect(-28, 12, 10, 7); // grip wrap
  } else { // Chum Slick: bucket + oil slick calling fish up
    x.fillStyle = '#5e2d7a'; x.beginPath();
    x.moveTo(-15, -8); x.lineTo(15, -8); x.lineTo(11, 16); x.lineTo(-11, 16); x.closePath(); x.fill();
    x.fillStyle = '#8a5aa8'; x.fillRect(-16, -13, 32, 7);
    x.strokeStyle = '#39424e'; x.lineWidth = 2.4;
    x.beginPath(); x.arc(0, -12, 14, Math.PI, 0); x.stroke();
    x.fillStyle = 'rgba(94,45,122,.55)';
    x.beginPath(); x.ellipse(4, 21, 26, 5, 0, 0, 7); x.fill();
    x.fillStyle = '#e8c832';
    for (const [dx, dy] of [[-18, 18], [16, 24], [26, 16]]) {
      x.beginPath(); x.arc(dx, dy, 2.6, 0, 7); x.fill(); }
  }
  x.restore();
}
function footer(x) {
  x.fillStyle = 'rgba(4,10,24,.97)'; x.fillRect(0, 781, W, 19);
  x.fillStyle = 'rgba(232,182,76,.55)'; x.fillRect(0, 781, W, 1.6);
  txt(x, '48 SPECIES · 72 LURE FORMS · 16 SPOTS · 9 HABITATS · 6 BOSSES · 8 RODS · 8 REELS · 6 LINES · 5 FIGHT MOVES · 40 CASTS',
      640, 795.5, 14.5, '#ffd98a');
}
const CARDS_UI = [
  ['Heavy Drag','Tension −20','#7a4e2c',1],['Braid Leader','Wider flash','#14405e',1],
  ['Minnow Lure','Bite comes fast','#1d7a8e',1],['Gaff','Landed +10%','#a52a20',2],
  ['Chum Slick','Next fish ×2','#5e2d7a',2],
];

// ---- the four preset frames -------------------------------------------------
function scene1(x, a, g) { // STRIKE: hook set in the flash, fish fighting back
  a = a || { fishY: 0, fishAng: 0, splash: 1, rodShake: 0 };
  const h = hud(g);
  skySea(x, 560);
  splash(x, 865, 570, 1.12 * a.splash);
  const m = drawTuna(x, 865, 358 + a.fishY, 1.02, -.38 + a.fishAng);
  drawAnglerRod(x, m.mouthX, m.mouthY, 1 + a.rodShake, -64);
  header(x, { coins: h.coins, cast: h.cast, spotLabel: h.spotLabel });
  const bite = g && g.phase === 'bite';
  strikeTag(x, bite ? 'BITE — STRIKE NOW' : 'STRIKE — PERFECT SET ×2',
    bite ? 'Set the hook inside the flash' : 'Hook in the jaw · fish surging against the drag',
    bite ? '#d63a2a' : '#e8b64c');
  strikeControls(x, h, { easeHot: h.tension >= 80, snap: g ? g.snapAt : 100 });
  paintFinish(x); footer(x);
}
const LOG_SPECIES = [ // fish-log cards: name -> card colours
  ['Atlantic Bluefin Tuna', '#1d5f9e', '#7fb6c9'], ['Blue Marlin', '#14295e', '#4a86c2'],
  ['Mahi-Mahi', '#1e7a5e', '#7ac74f'], ['Tarpon', '#5a7a8e', '#c8d8de'],
  ['Arapaima', '#7a3a2a', '#c2784a'], ['Swordfish', '#2a3a6e', '#8a9ac2'],
];
function scene2(x, g) { // SHOP / FISH LOG: clean tabs, big fish cards, gear list
  const h = hud(g), coins = g ? g.coins : 12480;
  const stats = g ? [g.landed, g.snapped, g.spat, g.bestKg, g.bestPay]
                  : [17, 3, 5, 91, 58240];
  uiBg(x);
  header(x, { tabs: true, active: g ? g.tab : 'log', coins, cast: h.cast,
              spotLabel: h.spotLabel });
  txt(x, 'Fish log', 24, 104, 30, '#ffffff', 'left');
  txt(x, '48 species · base kg & price/kg from the species table', 168, 104, 16,
      '#9fc3d8', 'left', 'normal');
  LOG_SPECIES.forEach(([name, c1, c2], i) => {
    const row = SPECIES.find(s => s[0] === name);
    const a = 24 + (i % 3) * 278, b = 124 + Math.floor(i / 3) * 232;
    panel(x, a, b, 264, 218, '#0e2742');
    rr(x, a + 14, b + 14, 104, 26, 8); x.fillStyle = '#14405e'; x.fill();
    txt(x, row[1], a + 66, b + 32, 13, '#bfe3f2');
    if (BOSSES.includes(name)) { rr(x, a + 186, b + 14, 64, 26, 8);
      x.fillStyle = '#a52a20'; x.fill(); txt(x, 'BOSS', a + 218, b + 32, 13, '#ffffff'); }
    fishArt(x, a + 132, b + 94, .92, c1, c2, /Marlin|Swordfish/.test(name));
    txt(x, name, a + 132, b + 160, 20, '#ffffff');
    txt(x, row[2] + ' kg base · ' + row[3] + '/kg', a + 132, b + 186, 16, '#ffd98a');
    txt(x, SPECIES.filter(s => s[1] === row[1]).length + ' species in ' + row[1] + ' pool',
        a + 132, b + 206, 13.5, '#9fc3d8', 'center', 'normal');
  });
  panel(x, 868, 124, 388, 450); // gear shop, same screen as the log
  txt(x, 'Gear shop', 892, 160, 24, '#ffffff', 'left');
  txt(x, 'Keys 1–6 or click · equipped at once', 892, 184, 14.5, '#9fc3d8', 'left', 'normal');
  const colors = ['#7a4e2c','#14405e','#1d7a8e','#a52a20','#5e2d7a','#1e7a3c'];
  SHOP_ITEMS.forEach((it, i) => {
    const b = GEAR_ROW_Y + i * GEAR_ROW_H;
    const owned = g && it[4] && g.owned[it[0]];
    const afford = coins >= it[3];
    rr(x, 884, b, 356, 54, 10); x.fillStyle = '#0a1f36'; x.fill();
    x.strokeStyle = 'rgba(84,130,170,.4)'; x.lineWidth = 1.4; x.stroke();
    x.fillStyle = colors[i]; x.fillRect(884, b, 5, 54);
    if (it[0] === 'rod') { x.strokeStyle = '#c8ccd2'; x.lineWidth = 4; x.lineCap = 'round';
      x.beginPath(); x.moveTo(900, b + 42); x.quadraticCurveTo(918, b + 14, 940, b + 10);
      x.stroke(); }
    else cardArt(x, { reel: 'Heavy Drag', line: 'Braid Leader', lure: 'Minnow Lure',
      chum: 'Chum Slick', gaff: 'Gaff' }[it[0]], 920, b + 27);
    txt(x, it[1], 952, b + 24, 15.5, '#ffffff', 'left');
    txt(x, it[2], 952, b + 44, 13.5, '#9fc3d8', 'left', 'normal');
    txt(x, '◎ ' + it[3].toLocaleString('en-US'), 1232, b + 22, 16, '#ffe9b0', 'right');
    rr(x, 1148, b + 28, 84, 22, 8);
    x.fillStyle = owned ? '#3a4a5a' : afford ? '#1e7a3c' : '#26303c'; x.fill();
    txt(x, owned ? 'OWNED' : afford ? 'BUY [' + (i + 1) + ']' : 'NEED ◎',
        1190, b + 44, 13, owned || afford ? '#ffffff' : '#8aa4b8');
  });
  panel(x, 24, 590, 1232, 174); // run log + hand, one quiet strip
  txt(x, 'Run log', 48, 624, 22, '#ffffff', 'left');
  [['Landed', stats[0]], ['Snapped', stats[1]], ['Spat lure', stats[2]],
   ['Best', stats[3] + ' kg']].forEach((s, i) => {
    const a = 48 + i * 158;
    rr(x, a, 640, 144, 66, 10); x.fillStyle = '#0a1f36'; x.fill();
    x.strokeStyle = 'rgba(84,130,170,.4)'; x.lineWidth = 1.4; x.stroke();
    txt(x, String(s[1]), a + 72, 672, 26, '#ffd98a');
    txt(x, s[0], a + 72, 694, 14, '#9fc3d8', 'center', 'normal');
  });
  txt(x, 'Best payout +' + stats[4].toLocaleString('en-US') + ' · [B] boss cast · [M] move spot',
      48, 736, 15, '#9fc3d8', 'left', 'normal');
  txt(x, 'In hand · keys 1–5 · energy ' + h.energy + '/3', 720, 624, 18, '#ffffff', 'left');
  handCards(g).forEach((c, i) => {
    const a = 720 + i * 106;
    rr(x, a, 640, 98, 88, 10); x.fillStyle = '#f6ecd8'; x.fill();
    rr(x, a + 6, 646, 86, 30, 7); x.fillStyle = c[2]; x.fill();
    txt(x, c[0].split(' ')[0], a + 49, 659, 13, '#ffffff');
    txt(x, c[0].split(' ').slice(1).join(' '), a + 49, 674, 13, '#ffffff');
    txt(x, c[1], a + 49, 696, 11.5, '#3a2c18', 'center', 'normal');
    txt(x, 'cost ' + c[3], a + 49, 716, 12, '#7a4e2c');
  });
  footer(x);
}
const SPOT_PINS = [[700,210],[610,300],[545,455],[300,300],[760,560],[210,470],
  [470,500],[560,600],[640,190],[660,360],[535,340],[250,220],[790,430],
  [150,530],[330,580],[760,260]];
function scene3(x, g) { // SPOTS: clean map, one selected spot, its real pool
  const h = hud(g), sel = g ? g.spot : 8;
  const hab = SPOTS[sel].replace(/ SPOT \d+$/, '');
  const pool = SPECIES.filter(s => s[1] === hab);
  uiBg(x);
  header(x, { tabs: true, active: 'spots', coins: h.coins, cast: h.cast,
              spotLabel: h.spotLabel });
  txt(x, 'Fishing spots', 24, 104, 30, '#ffffff', 'left');
  txt(x, '16 spots · 9 habitats · M moves · click a pin', 238, 104, 16,
      '#9fc3d8', 'left', 'normal');
  panel(x, 24, 124, 820, 640);
  x.save(); rr(x, 24, 124, 820, 640, 12); x.clip();
  const sea = x.createLinearGradient(0, 124, 0, 764);
  sea.addColorStop(0, '#0d3a5e'); sea.addColorStop(1, '#082a48');
  x.fillStyle = sea; x.fillRect(24, 124, 820, 640);
  x.strokeStyle = 'rgba(120,190,230,.16)'; x.lineWidth = 2; // depth contours
  for (let i = 0; i < 5; i++) { x.beginPath();
    x.ellipse(760, 300, 90 + i * 62, 60 + i * 48, .3, 0, 7); x.stroke(); }
  x.fillStyle = '#2e4a3a'; // landmass
  x.beginPath(); x.moveTo(60, 200);
  x.quadraticCurveTo(240, 150, 400, 210); x.quadraticCurveTo(560, 270, 545, 420);
  x.quadraticCurveTo(530, 540, 430, 610); x.quadraticCurveTo(320, 700, 180, 690);
  x.quadraticCurveTo(60, 680, 52, 520); x.quadraticCurveTo(44, 340, 60, 200);
  x.closePath(); x.fill();
  x.strokeStyle = '#c2a878'; x.lineWidth = 4; x.stroke(); // sandy coast
  x.fillStyle = '#17557e'; // lake
  x.beginPath(); x.ellipse(205, 485, 86, 52, -.2, 0, 7); x.fill();
  x.strokeStyle = '#3a9ec2'; x.lineWidth = 5; x.lineCap = 'round'; // river to estuary
  x.beginPath(); x.moveTo(250, 220); x.quadraticCurveTo(330, 320, 300, 400);
  x.quadraticCurveTo(360, 470, 470, 500); x.stroke();
  x.fillStyle = 'rgba(232,200,50,.5)'; // reef shallows
  for (let i = 0; i < 14; i++) { x.beginPath();
    x.arc(585 + (i * 37) % 110, 275 + (i * 53) % 120, 5, 0, 7); x.fill(); }
  x.fillStyle = '#17557e'; // pond
  x.beginPath(); x.ellipse(330, 580, 44, 26, .1, 0, 7); x.fill();
  x.fillStyle = 'rgba(140,220,200,.28)'; // flats
  x.beginPath(); x.ellipse(560, 612, 96, 40, .15, 0, 7); x.fill();
  const zone = (s, a, b) => txt(x, s, a, b, 14, 'rgba(200,230,245,.75)');
  zone('OPEN SEA', 724, 178); zone('DEEP', 762, 622); zone('REEF', 612, 268);
  zone('COAST', 492, 472); zone('RIVER', 352, 262); zone('LAKE', 205, 420);
  zone('ESTUARY', 470, 548); zone('FLATS', 560, 664); zone('POND', 330, 622);
  SPOT_PINS.forEach(([px, py], i) => {
    const on = i === sel;
    if (on) { x.strokeStyle = '#ffd98a'; x.lineWidth = 3;
      x.beginPath(); x.arc(px, py, 21, 0, 7); x.stroke(); }
    x.fillStyle = on ? '#e8b64c' : '#bfe3f2';
    x.beginPath(); x.arc(px, py, on ? 14 : 11, 0, 7); x.fill();
    x.strokeStyle = '#071426'; x.lineWidth = 2; x.stroke();
    txt(x, String(i + 1), px, py + 4.5, on ? 13 : 11, '#071426');
  });
  const [sx, sy] = SPOT_PINS[sel];
  rr(x, sx - 86, sy - 58, 172, 30, 9); x.fillStyle = 'rgba(6,16,36,.94)'; x.fill();
  x.strokeStyle = '#ffd98a'; x.lineWidth = 1.8; x.stroke();
  txt(x, SPOTS[sel], sx, sy - 38, 15, '#ffd98a');
  txt(x, '● selected   ○ spot — every habitat pool is reachable', 48, 744, 14,
      '#9fc3d8', 'left', 'normal');
  x.restore();
  panel(x, 868, 124, 388, 640); // selected spot + the pool you cast into
  txt(x, SPOTS[sel], 892, 166, 26, '#ffffff', 'left');
  rr(x, 892, 182, 116, 28, 8); x.fillStyle = '#14405e'; x.fill();
  txt(x, hab, 950, 201, 14, '#bfe3f2');
  txt(x, pool.length + ' species here', 1024, 201, 15, '#ffd98a', 'left');
  txt(x, 'Cast hooks only this pool:', 892, 240, 15, '#9fc3d8', 'left', 'normal');
  pool.forEach((s, i) => { const b = 270 + i * 36;
    if (i % 2 === 0) { x.fillStyle = 'rgba(20,64,94,.35)'; x.fillRect(884, b - 22, 356, 34); }
    txt(x, s[0], 892, b, 16, '#ffffff', 'left', 'normal');
    txt(x, s[2] + ' kg · ' + s[3] + '/kg', 1232, b, 15, '#ffd98a', 'right');
  });
  const ny = 270 + pool.length * 36 + 24;
  txt(x, '[M] move spot — habitat & pool change', 892, ny, 15, '#cfe9f5', 'left', 'normal');
  txt(x, '[B] boss cast in the boss habitat', 892, ny + 26, 15, '#cfe9f5', 'left', 'normal');
  txt(x, '6 bosses · 40 casts a run', 892, ny + 52, 15, '#9fc3d8', 'left', 'normal');
  footer(x);
}
function scene4(x) { // BOSS STRIKE: marlin surging, ease off or snap
  const row = SPECIES.find(s => s[0] === 'Blue Marlin');
  const kg = Math.round(row[2] * 1.5 * 10) / 10; // 180 kg boss specimen
  const h = { fishName: 'Blue Marlin — boss', coins: 12480, cast: 24,
    spotLabel: 'OPEN SEA · SPOT 1/16',
    fishDetail: kg + ' kg · ' + row[3] + '/kg · perfect set ×2',
    landValue: Math.round(kg * row[3] * 2), dist: 168, stamina: 386,
    next: 'SURGE +18', then: 'RUN +16', tension: 84 };
  skySea(x, 560);
  splash(x, 885, 570, 1.18);
  const m = drawMarlin(x, 885, 352, 1.0, -.30);
  drawAnglerRod(x, m.mouthX, m.mouthY, 1.15, -64);
  header(x, { coins: h.coins, cast: h.cast, spotLabel: h.spotLabel });
  strikeTag(x, 'BOSS STRIKE', 'Blue Marlin · stamina ×2 · run / jump / surge', '#d63a2a');
  strikeControls(x, h, { easeHot: true,
    hint: 'Ease off now — surge takes tension to 102%' });
  paintFinish(x); footer(x);
}
const SCENES = [scene1, scene2, scene3, scene4];

// ---- live play + simulation ---------------------------------------------------
function simulate() {
  const out = [];
  // perfect set on a chummed bluefin-sized fish, fight to landed
  let g = newGame(7); g.chum = true; castLure(g);
  g.fish = BLUEFIN; g.kg = 91; // cover specimen: 45.5 x2 legend
  let guard = 0; while (!tickWait(g) && guard++ < 200) {}
  assert(g.phase === 'bite', 'bite flash reached');
  assert(hookset(g, 2) === 'perfect', 'perfect window');
  assert(payout(g) === 58240, 'cover payout 58240, got ' + payout(g));
  out.push('perfect set bluefin 91kg payout=' + payout(g));
  guard = 0;
  while (g.phase === 'fight' && guard++ < 60) {
    if (g.tension > 68) giveLine(g); else reel(g);
  }
  out.push('fight end=' + g.phase + ' coins=' + g.coins + ' tension=' + g.tension);
  assert(g.phase === 'landed' && g.coins === 12480 + 58240, 'landed pays cover PLAN');
  // early and late sets spit the lure for 0
  for (const off of [-20, 20]) {
    g = newGame(11); castLure(g); guard = 0; while (!tickWait(g) && guard++ < 200) {}
    assert(hookset(g, off) === 'spat' && g.coins === 12480, 'spat at offset ' + off);
  }
  out.push('early/late set: spat, pays 0');
  // good (not perfect) set pays single price
  g = newGame(3); castLure(g); g.fish = BLUEFIN; g.kg = 91;
  guard = 0; while (!tickWait(g) && guard++ < 200) {}
  assert(hookset(g, 7) === 'hooked' && payout(g) === 29120, 'good set single price');
  out.push('good set payout=' + payout(g));
  // reeling into a running fish snaps the line for 0
  g = newGame(5); castLure(g); g.fish = BLUEFIN; g.kg = 91;
  guard = 0; while (!tickWait(g) && guard++ < 200) {}
  hookset(g, 0); g.tension = 96; g.intent = [MOVES[4], MOVES[0]];
  assert(reel(g) === 'snapped' && g.coins === 12480, 'snap pays 0');
  out.push('snap at tension>=100: pays 0');
  // cards are real and spent
  g = newGame(9); castLure(g); const before = g.flashAt;
  playCard(g, g.hand.indexOf('Minnow Lure'));
  assert(g.flashAt === Math.max(5, before - 15) && g.hand.length === 4 && g.energy === 2, 'minnow card');
  playCard(g, g.hand.indexOf('Chum Slick')); g.phase = 'idle'; castLure(g);
  assert(g.kg >= 28, 'chum doubles size, kg=' + g.kg);
  out.push('cards spent+real: minnow flash ' + before + '->' + Math.max(5, before - 15) + ', chum kg=' + g.kg);
  // shop: coins spent, tackle equipped, stats really change the fight
  g = newGame(13); g.coins = 70720;
  buyItem(g, 0); buyItem(g, 1); buyItem(g, 2); buyItem(g, 3);
  assert(g.coins === 70720 - 12000 - 18500 - 4200 - 900, 'shop coins deducted: ' + g.coins);
  assert(g.rodRelief === 5 && g.dragBonus === 6 && g.snapAt === 110 && g.lureFast, 'tackle equipped');
  let threw = false; try { buyItem(g, 0); } catch (e) { threw = /already owned/.test(e.message); }
  assert(threw, 'one-time rod cannot be rebought');
  g.phase = 'idle'; castLure(g); const fastFlash = g.flashAt;
  assert(fastFlash <= 55, 'bought lure: bite sooner, flashAt=' + fastFlash);
  guard = 0; while (!tickWait(g) && guard++ < 200) {}
  g.fish = BLUEFIN; g.kg = 91; hookset(g, 0);
  g.tension = 90; g.distance = 90; g.stamina = 200; g.intent = [MOVES[0], MOVES[0]];
  const t0 = g.tension; reel(g); // rod relief + drag: 90 +2 +10 = 102 < 110 braid
  assert(g.phase === 'fight' && g.tension === 102, 'braid holds at 102, tension=' + g.tension);
  out.push('shop buy: coins 70720->' + g.coins + ' rod/reel/line/lure equipped, braid holds tension ' + t0 + '->102 (snap 110)');
  g = newGame(13); threw = false;
  try { buyItem(g, 1); } catch (e) { threw = /need 18500/.test(e.message); }
  assert(threw && g.coins === 12480, 'cannot buy what you cannot afford');
  buyItem(g, 4); assert(g.coins === 12480 - 2400 && g.chum, 'chum consumable bought');
  out.push('shop guard: unaffordable reel refused, chum bought coins->' + g.coins);
  // animation tick moves fish, splash, rod and flash over time
  g = newGame(17); g.phase = 'fight'; g.tension = 72;
  const a1 = Object.assign({}, animTick(g, .1));
  const a2 = Object.assign({}, animTick(g, .23));
  assert(a1.fishY !== a2.fishY && a1.splash !== a2.splash && a1.rodShake !== a2.rodShake,
    'animTick moves fish/splash/rod');
  let blinks = new Set();
  for (let i = 0; i < 20; i++) blinks.add(animTick(g, .05).flashOn);
  assert(blinks.size === 2, 'bite flash blinks');
  out.push('anim tick: fishY ' + a1.fishY.toFixed(1) + '->' + a2.fishY.toFixed(1) +
    ', splash ' + a1.splash.toFixed(2) + '->' + a2.splash.toFixed(2) +
    ', rodShake ' + a1.rodShake.toFixed(3) + '->' + a2.rodShake.toFixed(3) + ', flash blinks');
  // spots: moving changes habitat and the real species pool you cast into
  g = newGame(19);
  assert(spotHabitat(g) === 'OPEN SEA' && spotPool(g).every(s => s[1] === 'OPEN SEA'), 'open sea pool');
  const seaPool = spotPool(g).map(s => s[0]).join(',');
  moveSpot(g, SPOTS.indexOf('RIVER SPOT 1'));
  assert(spotHabitat(g) === 'RIVER' && spotPool(g).length > 0 &&
    spotPool(g).every(s => s[1] === 'RIVER'), 'river pool');
  assert(spotPool(g).map(s => s[0]).join(',') !== seaPool, 'pool changed with spot');
  castLure(g);
  assert(g.fish[1] === 'RIVER', 'cast at river spot hooks river species: ' + g.fish[0]);
  out.push('spot move: OPEN SEA pool -> RIVER SPOT 1 pool (' + spotPool(g).length +
    ' river species), cast fish=' + g.fish[0] + ' [' + g.fish[1] + ']');
  // boss fight playable: travel, flash, hookset, hard fight, landed payout
  g = newGame(23); buyItem(g, 2); // braid, snap 110 — boss runs hard
  const bn = startBoss(g, 'Blue Marlin');
  assert(bn === 'Blue Marlin' && g.boss && g.kg === 180 && spotHabitat(g) === 'OPEN SEA',
    'boss specimen 120x1.5=180kg');
  guard = 0; while (!tickWait(g) && guard++ < 200) {}
  assert(g.phase === 'bite' && hookset(g, 1) === 'perfect', 'boss perfect set');
  assert(g.stamina === (40 + Math.round(180 * 1.2)) * 2, 'boss double stamina ' + g.stamina);
  assert(payout(g) === 180 * 420 * 2, 'boss payout ' + payout(g));
  guard = 0;
  while (g.phase === 'fight' && guard++ < 200) {
    if (g.tension > 72) giveLine(g); else reel(g);
  }
  out.push('boss fight: Blue Marlin 180kg perfect payout=' + (180 * 420 * 2) +
    ' end=' + g.phase + ' coins=' + g.coins + ' casts=' + g.cast);
  assert(g.phase === 'landed' && g.coins === 12480 - 4200 + 180 * 420 * 2, 'boss landed pays');
  // every species reachable: union of the actual spot pools (M cycles spots)
  g = newGame(29); const union = new Set(), perHab = {};
  for (let i = 0; i < SPOTS.length; i++) { moveSpot(g, i);
    for (const s of spotPool(g)) union.add(s[0]);
    perHab[spotHabitat(g)] = spotPool(g).length; }
  assert(union.size === 48, 'union of spot pools = 48, got ' + union.size);
  assert(Object.keys(perHab).length === 9, '9 habitats have spots');
  out.push('reachable: union spot pools=' + union.size + '/48 species, habitats=' +
    Object.entries(perHab).map(([k, v]) => k + ':' + v).join(' '));
  // HUD is live state, not hardcoded: numbers move as the game moves
  g = newGame(31); const h0 = hud(g);
  assert(h0.cast === 0 && h0.coins === 12480 && h0.tension === 0 &&
    h0.spotLabel === 'OPEN SEA · SPOT 9/16' && h0.landed === 0, 'hud initial state');
  castLure(g); g.fish = BLUEFIN; g.kg = 91;
  guard = 0; while (!tickWait(g) && guard++ < 200) {}
  hookset(g, 2); const h1 = hud(g);
  assert(h1.cast === 1 && h1.kgLabel === '91 KG' && h1.tension === 38 &&
    h1.plan === '91 KG × 320 ×2 PERFECT SET = LAND 58,240' &&
    h1.rows[2][1] === g.distance + ' m' && h1.rows[3][1] === String(g.stamina),
    'hud fight state: ' + JSON.stringify(h1.rows));
  moveSpot(g, SPOTS.indexOf('POND SPOT 1')); g.coins += 5000; g.tension = 64;
  const h2 = hud(g);
  assert(h2.spotLabel === 'POND · SPOT 15/16' && h2.coins === 17480 && h2.tension === 64,
    'hud follows spot/coins/tension');
  const hp = hud(null); // preset frame keeps exact cover numbers
  assert(hp.cast === 23 && hp.kgLabel === '91 KG' && hp.tension === 72 && hp.landed === 17,
    'preset hud = cover');
  out.push('hud live: cast ' + h0.cast + '->' + h1.cast + ', tension ' + h0.tension +
    '->' + h1.tension + '->' + h2.tension + ', coins ' + h0.coins + '->' + h2.coins +
    ', spot ' + h0.spotLabel + ' -> ' + h2.spotLabel + ', plan=' + h1.plan);
  out.push('content: 48 species, 72 lures, 16 spots, 6 bosses, 8 rods, 8 reels, 40 casts');
  return out;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SPECIES, LURES, RODS, REELS, LINES, SPOTS, BOSSES, MOVES,
    newGame, castLure, tickWait, hookset, reel, giveLine, payout, playCard,
    SHOP_ITEMS, buyItem, animTick, spotHabitat, spotPool, moveSpot, startBoss,
    reachableSpecies, hud, simulate };
}
if (typeof document !== 'undefined') {
  const cv = document.getElementById('c'), x = cv.getContext('2d');
  const q = new URLSearchParams(location.search).get('scene');
  if (q) { SCENES[Math.min(4, Math.max(1, +q)) - 1](x); }
  else {
    const g = newGame(42);
    let msg = 'C / click: cast · T gear · L fish log · P spots';
    const draw = () => {
      if (g.view === 'spots') scene3(x, g);
      else if (g.shopOpen) scene2(x, g);
      else { scene1(x, g.anim, g); // HUD numbers all read from live state
        if (g.phase === 'bite' && g.anim.flashOn) {
          panel(x, 540, 206, 200, 52, 'rgba(165,42,32,.94)');
          txt(x, 'BITE!', 640, 242, 34, '#fff'); } }
      if (g.view === 'spots' || g.shopOpen) {
        panel(x, 760, 70, 496, 34, 'rgba(6,16,36,.92)');
        txt(x, msg, 1008, 93, 15, '#fff3d6');
      } else {
        panel(x, 290, 626, 700, 36, 'rgba(6,16,36,.92)');
        txt(x, msg, 640, 650, 17, '#fff3d6');
      } };
    let lastT = performance.now(); // live motion: fish, spray, rod, flash
    const frame = now => { animTick(g, Math.min(.05, (now - lastT) / 1000));
      lastT = now; draw(); requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
    const step = () => {
      if (g.phase === 'idle' || g.phase === 'landed' || g.phase === 'spat' || g.phase === 'snapped') {
        castLure(g); msg = 'Lure out... wait for the BITE flash';
        const iv = setInterval(() => { if (tickWait(g)) { clearInterval(iv);
          msg = 'BITE! Press SPACE / click NOW to set the hook';
          g.biteStart = performance.now(); draw(); } }, 50);
      } else if (g.phase === 'bite') {
        const off = Math.round((performance.now() - g.biteStart) / 50);
        const r = hookset(g, off);
        msg = r === 'spat' ? 'Too late — it spat the lure. C to cast again'
          : (r === 'perfect' ? 'PERFECT SET x2! ' : 'Hooked! ') + g.fish[0] + ' ' + g.kg +
            ' kg — R reel, G ease off. Tension ' + g.tension + '%';
      } else if (g.phase === 'fight') {
        msg = g.fish[0] + ' ' + g.kg + ' kg · tension ' + g.tension + '% · distance ' +
          g.distance + 'm · NEXT ' + g.intent[0][0] + ' — R reel / G ease off';
      }
      draw();
    };
    document.addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      if (k === 't' || k === 'l' || k === 'p' || k === 'escape') {
        if (k === 'escape') { g.shopOpen = false; g.view = 'fight'; }
        else if (k === 'p') { g.view = g.view === 'spots' ? 'fight' : 'spots';
          g.shopOpen = false; }
        else { const want = k === 't' ? 'gear' : 'log';
          g.shopOpen = !(g.shopOpen && g.tab === want);
          g.tab = want; g.view = 'fight'; }
        msg = g.view === 'spots' ? 'SPOTS: click a pin or M to move · P close'
          : g.shopOpen ? 'SHOP/LOG: keys 1–6 buy · T/L close · coins ' + g.coins
          : 'C / click: cast · T gear · L fish log · P spots'; draw(); }
      else if (g.shopOpen && k >= '1' && k <= '6') {
        try { msg = 'Bought ' + buyItem(g, +k - 1) + ' · coins ' + g.coins; }
        catch (err) { msg = err.message.replace('HOOKSET assert: ', ''); } draw(); }
      else if (k === 'm') { msg = 'Moved: ' + moveSpot(g) + ' · ' +
        spotPool(g).length + ' species here · C cast, B boss'; draw(); }
      else if (k === 'b' && !g.shopOpen && g.view !== 'spots' &&
               ['idle','landed','spat','snapped'].includes(g.phase)) {
        const bn = startBoss(g);
        msg = 'BOSS ' + bn + ' ' + g.kg + ' kg at ' + SPOTS[g.spot] + ' — wait for the flash';
        const iv = setInterval(() => { if (tickWait(g)) { clearInterval(iv);
          msg = 'BOSS BITE! SPACE now to set the hook'; g.biteStart = performance.now(); draw(); } }, 50);
        draw(); }
      else if (k === 'c' || k === ' ') { e.preventDefault();
        if (!g.shopOpen) { g.view = 'fight'; step(); } }
      else if (k === 'r' && g.phase === 'fight') { const r = reel(g);
        msg = r === 'landed' ? 'LANDED! coins ' + g.coins + ' — C to cast again'
          : r === 'snapped' ? 'LINE SNAPS — pays 0. C to cast again'
          : 'Reeling... tension ' + g.tension + '% distance ' + g.distance + 'm NEXT ' + g.intent[0][0]; draw(); }
      else if (k === 'g' && g.phase === 'fight') { const r = giveLine(g);
        msg = r === 'snapped' ? 'LINE SNAPS — pays 0. C to cast again'
          : 'Easing off... tension ' + g.tension + '% NEXT ' + g.intent[0][0]; draw(); }
      else if (k >= '1' && k <= '5' && g.hand[+k - 1]) {
        try { msg = 'Played ' + playCard(g, +k - 1); } catch (err) { msg = err.message; } draw(); }
    });
    cv.addEventListener('click', e => {
      const r = cv.getBoundingClientRect();
      const mx = (e.clientX - r.left) * W / r.width, my = (e.clientY - r.top) * H / r.height;
      if (g.shopOpen || g.view === 'spots') { // tabs switch screens
        for (let i = 0; i < 3; i++)
          if (mx >= TAB_X[i] && mx <= TAB_X[i] + TAB_W && my >= 14 && my <= 50) {
            if (TAB_DEFS[i][0] === 'spots') { g.view = 'spots'; g.shopOpen = false; }
            else { g.tab = TAB_DEFS[i][0]; g.view = 'fight'; g.shopOpen = true; }
            draw(); return; }
      }
      if (g.view === 'spots') { // click a pin to travel there
        for (let i = 0; i < SPOT_PINS.length; i++) {
          const [px, py] = SPOT_PINS[i];
          if ((mx - px) ** 2 + (my - py) ** 2 <= 24 ** 2) {
            msg = 'Moved: ' + moveSpot(g, i) + ' · ' + spotPool(g).length + ' species here';
            draw(); return; } }
        return;
      }
      if (!g.shopOpen) { step(); return; }
      for (let i = 0; i < 6; i++) { const b = GEAR_ROW_Y + i * GEAR_ROW_H;
        if (mx >= 884 && mx <= 1240 && my >= b && my <= b + 54) {
          try { msg = 'Bought ' + buyItem(g, i) + ' · coins ' + g.coins; }
          catch (err) { msg = err.message.replace('HOOKSET assert: ', ''); }
          draw(); return; } }
    });
    draw();
  }
}
