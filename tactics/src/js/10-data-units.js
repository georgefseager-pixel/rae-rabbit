// ================= Factions =================
// Each campaign is played as one faction; any faction can also be the enemy.
const FACTIONS = {
  rae:   {name: 'Raepublic',    currency: 'Thread', playerLine: 'THE RAEPUBLIC MARCHES',     enemyLine: 'THE REBELS ADVANCE',
          band: '#a8281f', text: '#f3e7cb', sub: '#f0c98a', coaster: 'rgba(150,32,28,.75)', stitch: 'rgba(239,227,200,.7)',
          fort: ['#b5302a', '#2e3d66'], letter: 'R'},
  frog:  {name: 'Friggliarchy', currency: 'Crowns', playerLine: 'THE FRIGGLIARCHY COMMANDS', enemyLine: 'THE FRIGGLIARCHY STIRS',
          band: '#2c4419', text: '#dbeeaa', sub: '#b9d27a', coaster: 'rgba(30,48,16,.8)', stitch: 'rgba(220,235,150,.6)',
          fort: ['#4c6e2a', '#6b4a8a'], letter: 'F'},
  // Chapter Three: Monkeyland, a conquered state that serves the Friggliarchy (its soldiers fight for whichever side holds them)
  monkey: {name: 'Monkeyland',   currency: 'Petals', playerLine: 'MONKEYLAND RALLIES',       enemyLine: 'THE MONKEYS SWARM',
          band: '#8a4a2a', text: '#f6e2c4', sub: '#f2b8c6', coaster: 'rgba(150,84,40,.82)', stitch: 'rgba(250,225,190,.65)',
          fort: ['#c0763a', '#e0a0b8'], letter: 'M'},
  // Chapter Four: pirates from beyond the shore (placeholder art: plush sharks)
  pirate: {name: 'The Pirates',  currency: 'Doubloons', playerLine: 'THE CREW SWAGGERS',     enemyLine: 'THE PIRATES BOARD',
          band: '#1f4a5a', text: '#e2f2f0', sub: '#9fd3cf', coaster: 'rgba(22,62,78,.85)', stitch: 'rgba(200,236,232,.6)',
          fort: ['#2a6a7a', '#c9a24a'], letter: 'P'},
  mouse: {name: 'Scrumbly Mischief', currency: 'Crumbs', playerLine: 'THE MISCHIEF SCURRIES', enemyLine: 'THE MISCHIEF SCURRIES',
          band: '#4a3c34', text: '#f1e2d0', sub: '#d7b9a0', coaster: 'rgba(70,56,48,.8)', stitch: 'rgba(240,220,200,.6)',
          fort: ['#8a6a50', '#d8c8b0'], letter: 'S'},
};

// ================= Classes =================
// base = level 1 stats; g = growth % per level. Generic units scale from base by expected growth.
const CLASSES = {
  // Rabbits: mine workers with whatever they can grab
  captain:   {name: 'Ringleader',     w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Stolen Sword',      base: {mhp:20,atk:11,def:5, spd:8,skl:7,mov:5}, g: {mhp:70,atk:45,def:30,spd:50,skl:45}},
  digger:    {name: 'Digger',         w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Pickaxe',           base: {mhp:22,atk:11,def:4, spd:5,skl:4,mov:5}, g: {mhp:80,atk:50,def:25,spd:35,skl:35}},
  hauler:    {name: 'Hauler',         w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Cart Prod',         base: {mhp:20,atk:10,def:6, spd:4,skl:5,mov:5}, g: {mhp:75,atk:40,def:45,spd:25,skl:35}},
  // Republic soldiers: trained troops in Republic armour (art/troop-*.png; the battle pose follows the weapon)
  rfencer:   {name: 'Fencer',         w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Republic Sword',    base: {mhp:19,atk:10,def:5, spd:8,skl:8,mov:5}, g: {mhp:65,atk:40,def:30,spd:55,skl:50}},
  rfighter:  {name: 'Fighter',        w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Republic Axe',      base: {mhp:23,atk:12,def:5, spd:5,skl:4,mov:5}, g: {mhp:80,atk:50,def:30,spd:30,skl:35}},
  rlancer:   {name: 'Lancer',         w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Republic Spear',    base: {mhp:21,atk:10,def:7, spd:5,skl:6,mov:5}, g: {mhp:75,atk:40,def:45,spd:30,skl:40}},
  rarcher:   {name: 'Bowrabbit',      w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Republic Bow',      base: {mhp:18,atk:10,def:4, spd:6,skl:8,mov:5}, g: {mhp:60,atk:45,def:25,spd:40,skl:55}},
  radept:    {name: 'Adept',          w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Republic Primer',   base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:10,spd:40,skl:50}},
  pebbler:   {name: 'Slinger',        w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Pebble Sling',      base: {mhp:17,atk:9, def:3, spd:6,skl:7,mov:5}, g: {mhp:55,atk:45,def:20,spd:45,skl:55}},
  // The Raepublic festive banner's soldiers (December): Republic troops in green and red, with festive kit
  xfencer:   {name: 'Knitter',        w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Knitting Needle',   base: {mhp:19,atk:10,def:5, spd:8,skl:8,mov:5}, g: {mhp:65,atk:40,def:30,spd:55,skl:50}},
  xfighter:  {name: 'Log Splitter',   w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Yule Hatchet',      base: {mhp:23,atk:12,def:5, spd:5,skl:4,mov:5}, g: {mhp:80,atk:50,def:30,spd:30,skl:35}},
  xlancer:   {name: 'Pole Bearer',    w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Tinsel Pike',       base: {mhp:21,atk:10,def:7, spd:5,skl:6,mov:5}, g: {mhp:75,atk:40,def:45,spd:30,skl:40}},
  xarcher:   {name: 'Snowballer',     w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Snowball Bow',      base: {mhp:18,atk:10,def:4, spd:6,skl:8,mov:5}, g: {mhp:60,atk:45,def:25,spd:40,skl:55}},
  xadept:    {name: 'Caroller',       w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Carol Sheet',       base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:10,spd:40,skl:50}},
  runner:    {name: 'Runner',         w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Sharpened Shears',  base: {mhp:18,atk:9, def:3, spd:9,skl:7,mov:6}, g: {mhp:60,atk:40,def:20,spd:60,skl:50}},
  patcher:   {name: 'Patcher',        w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Darning Needle',    base: {mhp:16,atk:4, def:2, spd:6,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:50,skl:40}},
  quarter:   {name: 'Archer',         w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Longbow',           base: {mhp:18,atk:10,def:3, spd:7,skl:8,mov:5}, g: {mhp:60,atk:45,def:25,spd:45,skl:55}},
  tribune:   {name: 'Tribune',        w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Liberty Spear',     base: {mhp:21,atk:10,def:6, spd:7,skl:9,mov:5}, g: {mhp:70,atk:40,def:40,spd:45,skl:55}},   // Froggle
  scholar:   {name: 'Scholar',        w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Names',     base: {mhp:17,atk:10,def:2, spd:7,skl:8,mov:5}, g: {mhp:45,atk:50,def:10,spd:45,skl:55}},   // magic: tomes reach 1–2 tiles; scholars are soft-stitched (low HP and Def), so keep them behind the line
  // Frogs
  prince:    {name: 'Frog Prince',    w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Royal Blade',      base: {mhp:19,atk:11,def:5, spd:9,skl:8,mov:5}, g: {mhp:65,atk:45,def:30,spd:55,skl:50}},
  roseknight:{name: 'Rose Knight',    w: 'lance', rng: [1,1], mt: 'mounted', wname: 'Rose Lance',        base: {mhp:24,atk:12,def:8, spd:7,skl:7,mov:7}, g: {mhp:70,atk:45,def:35,spd:40,skl:40}},   // Biggle's Rose Knight attire: on horseback
  gingerknight:{name: 'Gingerbread Knight', w: 'sword', rng: [1,1], mt: 'foot', wname: 'Candy Cane Rapier', base: {mhp:24,atk:12,def:7, spd:8,skl:9,mov:5}, g: {mhp:70,atk:45,def:30,spd:45,skl:45}},   // Biggle's Gingerbiggle attire (December)
  runaway:   {name: 'Runaway Scout',  w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Ribboned Spear',    base: {mhp:20,atk:11,def:5, spd:8,skl:7,mov:5}, g: {mhp:65,atk:45,def:30,spd:50,skl:45}},   // Ilc (Raepublic December banner)
  courtknight:{name: 'Court Knight', w: 'sword', rng: [1,1], mt: 'armor',   wname: 'Court Rapier',      base: {mhp:26,atk:13,def:11,spd:3,skl:6,mov:4}, g: {mhp:80,atk:45,def:50,spd:15,skl:35}},   // Biggle Baggle: an armoured fencer
  lilyknight:{name: 'Lily Knight',    w: 'lance', rng: [1,1], mt: 'armor',   wname: 'Royal Halberd',     base: {mhp:26,atk:13,def:11,spd:3,skl:6,mov:4}, g: {mhp:80,atk:45,def:50,spd:15,skl:35}},
  lily:      {name: 'Pike Guard',     w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Pike',              base: {mhp:19,atk:10,def:5, spd:4,skl:4,mov:5}, g: {mhp:70,atk:40,def:40,spd:25,skl:35}},
  bruiser:   {name: 'Club Guard',     w: 'axe',   rng: [1,1], mt: 'bog',     wname: 'Cudgel',            base: {mhp:20,atk:11,def:3, spd:4,skl:3,mov:5}, g: {mhp:80,atk:50,def:20,spd:30,skl:30}},
  reed:      {name: 'Tower Archer',   w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Reedbow',           base: {mhp:17,atk:10,def:3, spd:5,skl:6,mov:5}, g: {mhp:55,atk:45,def:20,spd:40,skl:50}},
  blade:     {name: 'Duellist',       w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Pondsword',         base: {mhp:19,atk:11,def:4, spd:9,skl:8,mov:6}, g: {mhp:60,atk:40,def:25,spd:55,skl:55}},
  toadknight:{name: 'Armoured Guard', w: 'lance', rng: [1,1], mt: 'armor',   wname: 'Halberd',           base: {mhp:25,atk:12,def:10,spd:2,skl:5,mov:4}, g: {mhp:85,atk:45,def:55,spd:15,skl:35}},
  croaker:   {name: 'Croaker',        w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Silt Censer',       base: {mhp:16,atk:5, def:2, spd:5,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:40,skl:40}},
  headsman:  {name: 'Executioner',    w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Headsman\'s Axe',   base: {mhp:26,atk:13,def:5, spd:4,skl:5,mov:4}, g: {mhp:80,atk:50,def:30,spd:25,skl:35}},
  // Fraggle Friggle's Black Guard (art/black-*.png; the battle pose follows the weapon)
  gblade:    {name: 'Black Blade',    w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Guard Sabre',       base: {mhp:19,atk:11,def:5, spd:8,skl:8,mov:5}, g: {mhp:60,atk:40,def:30,spd:50,skl:50}},
  gaxe:      {name: 'Black Axe',      w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Thorn Axe',         base: {mhp:22,atk:12,def:4, spd:5,skl:4,mov:5}, g: {mhp:80,atk:50,def:25,spd:30,skl:30}},
  gpike:     {name: 'Black Pike',     w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Pennant Pike',      base: {mhp:20,atk:10,def:6, spd:5,skl:5,mov:5}, g: {mhp:70,atk:40,def:45,spd:25,skl:35}},
  gscribe:   {name: 'Black Scribe',   w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Thorns',    base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:10,spd:40,skl:50}},
  gchaplain: {name: 'Black Chaplain', w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Thorn Sceptre',     base: {mhp:16,atk:5, def:2, spd:5,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:40,skl:40}},
  // The festive banner's soldiers (December): frog scouts in elf green (★) or Santa red (★★)
  xblade:    {name: 'Elf Guard',      w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Candy Sabre',       base: {mhp:19,atk:11,def:5, spd:8,skl:8,mov:5}, g: {mhp:60,atk:40,def:30,spd:50,skl:50}},
  xaxe:      {name: 'Holly Axe',      w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Holly Hatchet',     base: {mhp:22,atk:12,def:4, spd:5,skl:4,mov:5}, g: {mhp:80,atk:50,def:25,spd:30,skl:30}},
  xpike:     {name: 'Pennant Elf',    w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Yule Pennant',      base: {mhp:20,atk:10,def:6, spd:5,skl:5,mov:5}, g: {mhp:70,atk:40,def:45,spd:25,skl:35}},
  xbow:      {name: 'Elf Archer',     w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Mistletoe Bow',     base: {mhp:17,atk:10,def:3, spd:6,skl:7,mov:5}, g: {mhp:55,atk:45,def:20,spd:45,skl:50}},
  xscribe:   {name: 'Carol Scribe',   w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Carols',    base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:10,spd:40,skl:50}},
  courier:   {name: 'Gift Courier',   w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Candy Cane',        base: {mhp:17,atk:5, def:3, spd:9,skl:5,mov:4}, g: {mhp:40,atk:20,def:20,spd:30,skl:20}},   // December event: carries presents, runs for the road
  giftgiver: {name: 'Gift-Bringer',   w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'The Naughty List',  base: {mhp:20,atk:11,def:4, spd:6,skl:9,mov:5}, g: {mhp:60,atk:50,def:25,spd:35,skl:55}},   // Chriggle Chraggle (December banner)
  // January (New Year): Republic soldiers in their party best, ★ in silver sequins, ★★ in gold (art/gala*-*.png)
  nysword:   {name: 'Gallant',        w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Party Sabre',       base: {mhp:19,atk:10,def:5, spd:8,skl:8,mov:5}, g: {mhp:65,atk:40,def:30,spd:55,skl:50}},
  nyaxe:     {name: 'Bellringer',     w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Clapper Axe',       base: {mhp:23,atk:12,def:5, spd:5,skl:4,mov:5}, g: {mhp:80,atk:50,def:30,spd:30,skl:35}},
  nylance:   {name: 'Lamplighter',    w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Lantern Pole',      base: {mhp:21,atk:10,def:7, spd:5,skl:6,mov:5}, g: {mhp:75,atk:40,def:45,spd:30,skl:40}},
  nybow:     {name: 'Stargazer',      w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Shooting-Star Bow', base: {mhp:18,atk:10,def:4, spd:6,skl:8,mov:5}, g: {mhp:60,atk:45,def:25,spd:40,skl:55}},
  nytome:    {name: 'Toastmaster',    w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Toasts',    base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:10,spd:40,skl:50}},
  nystaff:   {name: 'Well-Wisher',    w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Wishing Wand',      base: {mhp:16,atk:4, def:2, spd:6,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:50,skl:40}},
  // January (New Year): the Court's frog soldiers dressed for the ball, ★ in silver sequins, ★★ in gold (art/ball*-*.png)
  nfsword:   {name: 'Cavalier',       w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Ballroom Rapier',   base: {mhp:19,atk:11,def:4, spd:9,skl:8,mov:6}, g: {mhp:60,atk:40,def:25,spd:55,skl:55}},
  nfaxe:     {name: 'Ballroom Guard', w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Gilded Axe',        base: {mhp:20,atk:11,def:3, spd:4,skl:3,mov:5}, g: {mhp:80,atk:50,def:20,spd:30,skl:30}},
  nflance:   {name: 'Torchbearer',    w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Torch Pike',        base: {mhp:19,atk:10,def:5, spd:4,skl:4,mov:5}, g: {mhp:70,atk:40,def:40,spd:25,skl:35}},
  nfbow:     {name: 'Rocketeer',      w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Rocket Bow',        base: {mhp:17,atk:10,def:3, spd:5,skl:6,mov:5}, g: {mhp:55,atk:45,def:20,spd:40,skl:50}},
  nftome:    {name: 'Herald',         w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'The Guest List',    base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:10,spd:40,skl:50}},
  nfstaff:   {name: 'Chaperone',      w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Chaperone\'s Cane', base: {mhp:16,atk:5, def:2, spd:5,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:40,skl:40}},
  gentleman: {name: 'Gentlerabbit',   w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Carrot Longbow',    base: {mhp:20,atk:10,def:5, spd:5,skl:9,mov:5}, g: {mhp:70,atk:45,def:30,spd:30,skl:55}},   // Mr Carrot Cake (New Year banner): a sturdy archer
  reveller:  {name: 'Reveller',       w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Party Sceptre',     base: {mhp:22,atk:6, def:4, spd:3,skl:6,mov:4}, g: {mhp:75,atk:45,def:30,spd:20,skl:40}},   // Jiggle Jaggle (New Year banner): a sturdy, slow healer
  // Monkeyland (Chapter Three). mt 'climb': monkeys go through trees and flowers (F) as if it were open ground.
  mkacro:    {name: 'Acrobat',        w: 'sword', rng: [1,1], mt: 'climb',   wname: 'Petal Sabre',       base: {mhp:18,atk:10,def:3, spd:10,skl:9,mov:6}, g: {mhp:55,atk:40,def:20,spd:60,skl:55}},
  mkguard:   {name: 'Vine Guard',     w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Vine Spear',        base: {mhp:21,atk:10,def:7, spd:5,skl:6,mov:5}, g: {mhp:75,atk:40,def:45,spd:30,skl:40}},
  mkbrute:   {name: 'Thumper',        w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Stone Club',        base: {mhp:24,atk:12,def:5, spd:5,skl:4,mov:5}, g: {mhp:85,atk:50,def:30,spd:30,skl:30}},
  mkthrow:   {name: 'Nut Thrower',    w: 'bow',   rng: [2,2], mt: 'climb',   wname: 'Seed Sling',        base: {mhp:17,atk:10,def:3, spd:7,skl:8,mov:5}, g: {mhp:55,atk:45,def:20,spd:45,skl:55}},
  mkchant:   {name: 'Blossom Chanter',w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Blossom Staff',     base: {mhp:16,atk:5, def:2, spd:6,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:40,skl:40}},
  governess: {name: 'Governess',      w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'The Old Treaty',    base: {mhp:22,atk:12,def:5, spd:7,skl:10,mov:5}, g: {mhp:60,atk:50,def:25,spd:40,skl:55}},   // Aurora
  sorcerer:  {name: 'Simian Sorcerer', w: 'tome', rng: [1,2], mt: 'foot',    wname: 'Book of Lotus Spells', base: {mhp:17,atk:10,def:2, spd:8,skl:8,mov:5}, g: {mhp:45,atk:50,def:15,spd:45,skl:50}},   // Flopsy's Simian Sorcerer attire
  powdermonkey:{name: 'Powder Monkey', w: 'hook', rng: [2,2], mt: 'climb',   wname: 'Sunrise Hook',      base: {mhp:20,atk:12,def:5, spd:9,skl:9,mov:6}, g: {mhp:60,atk:50,def:25,spd:50,skl:50}},   // Speshul's Powder Monkey attire
  champion:  {name: 'Arena Champion', w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Victor\'s Axe',     base: {mhp:21,atk:12,def:5, spd:7,skl:7,mov:5}, g: {mhp:70,atk:55,def:30,spd:40,skl:45}},   // Tiggle's Arena Champion attire
  militia:   {name: 'Militia Captain',w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Militia Spear',     base: {mhp:21,atk:11,def:7, spd:6,skl:7,mov:5}, g: {mhp:70,atk:45,def:40,spd:35,skl:45}},   // Rae's Monkeyland Militia attire
  priestess: {name: 'Head Priestess', w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Blessed Egg',       base: {mhp:19,atk:7, def:3, spd:6,skl:7,mov:5}, g: {mhp:60,atk:50,def:20,spd:40,skl:45}},   // Chansey (a healer)
  guardcapt: {name: 'Guard Captain',  w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Sunrise Axe',       base: {mhp:26,atk:13,def:8, spd:4,skl:6,mov:5}, g: {mhp:85,atk:50,def:40,spd:20,skl:35}},   // Captain Cornelius
  heir:      {name: 'Canopy Heir',    w: 'bow',   rng: [2,2], mt: 'climb',   wname: 'Sunrise Bow',       base: {mhp:18,atk:10,def:4, spd:10,skl:9,mov:6}, g: {mhp:55,atk:45,def:20,spd:60,skl:55}},   // Speshul: a bow, and he climbs
  // Chapter Four: the gladiators of the Royal Tournament (art/glad*-*.png), and the ★ soldiers of Champions of the Lists
  gladblade: {name: 'Gladiator',      w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Arena Gladius',     base: {mhp:19,atk:11,def:4, spd:8,skl:8,mov:5}, g: {mhp:60,atk:45,def:25,spd:50,skl:50}},
  gladspear: {name: 'Hastatus',       w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Arena Spear',       base: {mhp:20,atk:10,def:5, spd:5,skl:5,mov:5}, g: {mhp:70,atk:40,def:40,spd:30,skl:40}},
  gladaxe:   {name: 'Arena Axe',      w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Arena Axe',         base: {mhp:21,atk:11,def:3, spd:4,skl:4,mov:5}, g: {mhp:80,atk:50,def:20,spd:30,skl:30}},
  gladbow:   {name: 'Sagittarius',    w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Laurel Bow',        base: {mhp:17,atk:10,def:3, spd:6,skl:7,mov:5}, g: {mhp:55,atk:45,def:20,spd:40,skl:50}},
  gladscribe:{name: 'Arena Herald',   w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Laurels',   base: {mhp:16,atk:10,def:2, spd:6,skl:7,mov:5}, g: {mhp:45,atk:50,def:15,spd:40,skl:50}},
  gladmedic: {name: 'Arena Medic',    w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Laurel Staff',      base: {mhp:16,atk:5, def:2, spd:5,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:40,skl:40}},
  gladhook:  {name: 'Retiarius',      w: 'hook',  rng: [2,2], mt: 'foot',    wname: 'Arena Hook',        base: {mhp:19,atk:11,def:4, spd:7,skl:8,mov:5}, g: {mhp:60,atk:45,def:30,spd:45,skl:50}},   // pulls what it hooks
  // Chapter Four. The tournament's champions: Tilly Tealbottom rides with a hook (art/tilly-*.png); Princess reads her grievances aloud.
  jouster:   {name: 'Hook Rider',     w: 'hook',  rng: [2,2], mt: 'mounted', wname: 'Tealbottom Hook',   base: {mhp:24,atk:13,def:7, spd:8,skl:9,mov:7}, g: {mhp:70,atk:45,def:35,spd:45,skl:50}},   // Tilly Tealbottom
  heiress:   {name: 'Royal Heiress',  w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Grievances', base: {mhp:22,atk:13,def:4, spd:9,skl:10,mov:5}, g: {mhp:60,atk:50,def:20,spd:50,skl:55}},   // Princess
  // Pirates (placeholder art: plush sharks). Ducky captains them with a scimitar (art/ducky-*.png).
  pcutlass:  {name: 'Cutlass',        w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Cutlass',           base: {mhp:20,atk:11,def:4, spd:9,skl:8,mov:5}, g: {mhp:60,atk:45,def:25,spd:50,skl:50}},
  pboarder:  {name: 'Boarder',        w: 'axe',   rng: [1,1], mt: 'foot',    wname: 'Boarding Axe',      base: {mhp:24,atk:13,def:5, spd:5,skl:5,mov:5}, g: {mhp:80,atk:55,def:30,spd:30,skl:35}},
  pharpoon:  {name: 'Harpooner',      w: 'lance', rng: [1,1], mt: 'foot',    wname: 'Harpoon',           base: {mhp:22,atk:11,def:7, spd:6,skl:7,mov:5}, g: {mhp:75,atk:45,def:40,spd:35,skl:45}},
  pgunner:   {name: 'Cork Gunner',    w: 'bow',   rng: [2,2], mt: 'foot',    wname: 'Cork Musket',       base: {mhp:18,atk:11,def:3, spd:7,skl:9,mov:5}, g: {mhp:55,atk:45,def:20,spd:45,skl:55}},
  pshanty:   {name: 'Shanty Singer',  w: 'tome',  rng: [1,2], mt: 'foot',    wname: 'Book of Shanties',  base: {mhp:18,atk:10,def:3, spd:7,skl:8,mov:5}, g: {mhp:55,atk:45,def:20,spd:45,skl:50}},
  phook:     {name: 'Grappler',       w: 'hook',  rng: [2,2], mt: 'foot',    wname: 'Grappling Hook',    base: {mhp:20,atk:11,def:5, spd:8,skl:8,mov:5}, g: {mhp:65,atk:45,def:30,spd:45,skl:50}},   // pulls what it hooks
  psawbones: {name: 'Sawbones',       w: 'staff', rng: [1,1], mt: 'foot',    wname: 'Bilge Mop',         base: {mhp:17,atk:5, def:3, spd:6,skl:5,mov:5}, g: {mhp:50,atk:45,def:20,spd:40,skl:40}},
  shipsurgeon:{name: 'Ship\'s Surgeons', w: 'staff', rng: [1,1], mt: 'foot',   wname: 'Seashell Staff',    base: {mhp:19,atk:7, def:4, spd:9,skl:7,mov:5}, g: {mhp:55,atk:45,def:25,spd:55,skl:45}},   // Tandy & Maus (two mice, one unit)
  sharkcapt: {name: 'Pirate Captain', w: 'sword', rng: [1,1], mt: 'foot',    wname: 'Grinning Scimitar', base: {mhp:26,atk:13,def:6, spd:9,skl:9,mov:5}, g: {mhp:75,atk:50,def:30,spd:50,skl:45}},   // Ducky
  marshlord: {name: 'Marsh Lord',     w: 'axe',   rng: [1,1], mt: 'bog',     wname: 'Black Cleaver',     base: {mhp:26,atk:13,def:6, spd:6,skl:7,mov:5}, g: {mhp:80,atk:50,def:30,spd:30,skl:40}},   // Fraggle Friggle
  overseer:  {name: 'Overseer',       w: 'bow',   rng: [2,2], lash: true, mt: 'foot',    wname: 'Overseer\'s Whip',        base: {mhp:28,atk:14,def:6, spd:5,skl:6,mov:4}, g: {mhp:80,atk:50,def:35,spd:30,skl:40}},
};
const STAT_KEYS = ['mhp','atk','def','spd','skl'];
// A whip (lash: true) counts as a bow: it reaches 2 tiles and can't strike up close.
const WTYPE = {sword: 'Sword', lance: 'Lance', axe: 'Axe', bow: 'Bow', staff: 'Staff', tome: 'Tome', whip: 'Whip', hook: 'Hook'};
// Mag instead of Atk: staves (mending) and tomes (offensive magic).
const isMagic = w => w === 'staff' || w === 'tome';
// Two triangles: swords > axes > lances > swords, and (ranged) tomes > bows > hooks > tomes.
// A hook (Chapter Four on) reaches 2 tiles and, on a hit, pulls its target one square closer (see hookPull in 40-battle.js).
const BEATS = {sword: 'axe', axe: 'lance', lance: 'sword', tome: 'bow', bow: 'hook', hook: 'tome'};
const triangle = (a, b) => BEATS[a] === b ? 1 : BEATS[b] === a ? -1 : 0;

// Weapon upgrades bought in the Armoury: each tier adds might (or mending power for staves).
const WEAPON_TIERS = [
  {prefix: '',            bonus: 0, cost: 0},
  {prefix: 'Reinforced ', bonus: 2, cost: 250},
  {prefix: 'Masterwork ', bonus: 4, cost: 600},
];

// ================= Plush looks (placeholder art drawn in code) =================
// Used for tokens everywhere, and for portraits until real art exists in art/.
const LOOKS = {
  // art: 'troop' draws them with the Republic soldier art (recoloured to their fur) instead of the mine-rabbit art
  soldierxm: {sp:'bun', art:'troopxm', ears:'lop', fur:'#c8a27a', light:'#e2c4a0', dark:'#8a6a4a', scarf:'#2e7a3c', gear:'none'},   // December: festive colours
  soldierny: {sp:'bun', art:'gala', ears:'lop', fur:'#c8a27a', light:'#e2c4a0', dark:'#8a6a4a', scarf:'#b8b8c0', gear:'none'},   // January: party clothes (art/gala*-*.png)
  soldier:   {sp:'bun', art:'troop', ears:'lop', fur:'#c8a27a', light:'#e2c4a0', dark:'#8a6a4a', scarf:'#2c3559', gear:'none'},
  // art: 'black' draws them with Fraggle's Black Guard art (recoloured to their skin)
  // art: 'elf' draws them as the December frog scouts in elf green (recoloured to their skin; ★★ in Santa red)
  froggala:  {sp:'frog', art:'ball', skin:'#8cb860', light:'#a9d07c', dark:'#4a6a2c', belly:'#d6e8a8', gear:'none'},   // January: dressed for the ball (art/ball*-*.png)
  courier:   {sp:'frog', art:'elf', skin:'#a8b85a', light:'#c6d47e', dark:'#56622a', belly:'#e4ecb0', gear:'none'},
  blackguard: {sp:'frog', art:'black', skin:'#8fae3c', light:'#b0cc62', dark:'#4a5e1a', belly:'#d6e49a', gear:'kettle'},
  // Rabbits
  rae:       {sp:'bun', ears:'lop', fur:'#e2c79c', light:'#f4e3c2', dark:'#9c8058', scarf:'#b5302a', gear:'fist'},
  sister:    {sp:'bun', ears:'lop', fur:'#efe0c4', light:'#fbf3e3', dark:'#a8987a', gear:'none', small:true},
  willow:    {sp:'bun', ears:'up',  fur:'#a9a8a6', light:'#cfcecb', dark:'#6c6b69', scarf:'#3f5a3a', gear:'monocle'},
  tall:      {sp:'bun', ears:'up',  fur:'#b9a58c', light:'#d6c5ae', dark:'#7c6a54', scarf:'#6b5a48', gear:'none'},
  burly:     {sp:'bun', ears:'up',  fur:'#7a5a42', light:'#9a7a60', dark:'#4a3424', gear:'bandana', band:'#5a4a3a', big:true},
  old:       {sp:'bun', ears:'lop', fur:'#a8a29a', light:'#c8c2ba', dark:'#6a645c', scarf:'#4a4038', gear:'none'},
  swift:     {sp:'bun', ears:'up',  fur:'#c9a06a', light:'#e3c094', dark:'#8a6a42', scarf:'#6b5a48', gear:'none', small:true},
  patched:   {sp:'bun', ears:'lop', fur:'#d8c8b0', light:'#efe4d2', dark:'#9a8a72', scarf:'#7a6a58', gear:'heart'},
  worker:    {sp:'bun', ears:'up',  fur:'#b08a64', light:'#cfae88', dark:'#755a3e', scarf:'#6b5a48', gear:'none'},
  workerLop: {sp:'bun', ears:'lop', fur:'#9c9a96', light:'#c4c2be', dark:'#62605c', scarf:'#5a4a3a', gear:'none'},
  workerBig: {sp:'bun', ears:'up',  fur:'#6e4a30', light:'#8e6a4c', dark:'#422c1a', gear:'bandana', band:'#5a4a3a'},
  workerMend:{sp:'bun', ears:'lop', fur:'#e4d4bc', light:'#f4ead8', dark:'#a8967c', scarf:'#7a6a58', gear:'heart'},
  thin:      {sp:'bun', ears:'lop', fur:'#cfc4b4', light:'#e6ddd0', dark:'#8a7e70', gear:'none', small:true},
  bandit:    {sp:'bun', ears:'up', fur:'#efe8de', light:'#fbf7f1', dark:'#a89c8c', scarf:'#b5302a', gear:'bandana', band:'#b5302a'},
  carrotcake:{sp:'bun', ears:'lop', fur:'#e8a85a', light:'#f6c888', dark:'#a8682c', scarf:'#3f5a2a', gear:'none', big:true},   // art/carrotcake-*.png
  // Rare recruits (placeholders)
  condemned: {sp:'bun', ears:'lop', fur:'#efe8de', light:'#fbf7f1', dark:'#a89c8c', scarf:'#3a3436', gear:'mask'},
  // Frogs
  tiggle:    {sp:'frog', skin:'#7bc043', light:'#a6dc72', dark:'#3d6a1e', belly:'#dcf0a8', gear:'circlet', small:true},
  biggle:    {sp:'frog', skin:'#8cb860', light:'#a9d07c', dark:'#4a6a2c', belly:'#d6e8a8', gear:'bandana', band:'#c8506a'},
  king:      {sp:'frog', skin:'#8cb860', light:'#a9d07c', dark:'#4a6a2c', belly:'#d6e8a8', gear:'crown', big:true},
  scout:     {sp:'frog', skin:'#6a8f3a', light:'#8cad55', dark:'#33491b', belly:'#c5d58c', gear:'reed', small:true},
  // Monkeyland (Chapter Three): placeholder felt plush until their art arrives
  // art: 'mk' draws Monkeyland's armoured soldiers (art/mk*-*.png), fur recoloured
  monkey:    {sp:'monkey', art:'mk', fur:'#8e6038', light:'#b88454', dark:'#553419', face:'#efd3aa', gear:'none'},
  aurora:    {sp:'monkey', fur:'#3a3038', light:'#5a4c58', dark:'#1c161c', face:'#f4dcb8', gear:'tiara', big:true},   // art/aurora-*.png
  speshul:   {sp:'monkey', fur:'#7ea23a', light:'#a2c45c', dark:'#46601c', face:'#f6e0be', gear:'tiara', small:true},   // art/speshul-*.png
  chansey:     {sp:'monkey', fur:'#e48aa0', light:'#f6b4c4', dark:'#9a4a5c', face:'#f6e0be', gear:'tiara'},   // art/chansey-*.png
  cornelius: {sp:'monkey', fur:'#d0642a', light:'#ee8a4e', dark:'#7a3412', face:'#b08a70', gear:'helm', big:true},   // art/cornelius-*.png (an orangutan)
  // Chapter Four placeholders (no art yet)
  // art: 'glad' draws the tournament's gladiator frogs (art/glad*-*.png), skin recoloured into SKINS
  gladiator: {sp:'frog', art:'glad', skin:'#7aa84a', light:'#9cc86c', dark:'#3c5a20', belly:'#d6e8a8', gear:'kettle'},
  tilly:     {sp:'frog', skin:'#3a9a92', light:'#62c2b8', dark:'#1a524c', belly:'#d6f0ea', gear:'lilypad'},   // Tilly Tealbottom, a teal aristocrat
  princess:  {sp:'frog', skin:'#f08ab4', light:'#fbb8d4', dark:'#a04470', belly:'#fde2ee', gear:'tiara'},     // Princess, Tiggle's cousin
  herald:    {sp:'frog', skin:'#7aa84a', light:'#9cc86c', dark:'#3c5a20', belly:'#d6e8a8', gear:'bandana', band:'#d9b04a'},
  // art: 'fish' draws the pirate crew with the generic pirate-fish art (art/fish*-*.png), skin recoloured into FISH_COLOURS
  pirate:    {sp:'shark', art:'fish', skin:'#7a8c9a', light:'#a6b6c2', dark:'#3e4c58', belly:'#eef2f4', gear:'bandana', band:'#b5302a'},
  // the pirate sharks (art/shark*-*.png): ★★ pirates, and every named pirate without art of his own
  barnacle:  {sp:'shark', art:'shark', skin:'#5e6e7c', light:'#8696a4', dark:'#2c3844', belly:'#e4eaee', gear:'eyepatch', big:true},
  mako:      {sp:'shark', art:'shark', skin:'#4a6a8a', light:'#7090b0', dark:'#22344a', belly:'#e8eef4', gear:'tricorn', big:true},   // Captain Mako (side stories)
  gullet:    {sp:'shark', art:'shark', skin:'#9a9a9a', light:'#c2c2c2', dark:'#5a5a5a', belly:'#f4f0e8', gear:'tricorn', big:true},   // old Captain Gullet
  pirateBig: {sp:'shark', art:'fish', skin:'#5e6e7c', light:'#8696a4', dark:'#2c3844', belly:'#e4eaee', gear:'eyepatch', big:true},
  tandy:     {sp:'mouse', fur:'#f1ebe2', light:'#fbf8f2', dark:'#a89c8c', gear:'bandana', band:'#a8322c'},   // Tandy & Maus: art/tandy-*.png
  ducky:     {sp:'shark', hammer:true, skin:'#8a96a2', light:'#b4c0ca', dark:'#46525e', belly:'#f2f4f6', gear:'tricorn', big:true},   // Ducky, a hammerhead
  // Placeholders (art:'none' draws the felt plush, not the generic soldier art) until their art arrives
  ilc:       {sp:'frog', skin:'#9cbc5a', light:'#bcd87e', dark:'#4e6628', belly:'#e4eeb8', gear:'none', small:true},   // art/ilc-*.png
  jiggle:    {sp:'frog', skin:'#9cbc6a', light:'#bcd88e', dark:'#4e6a32', belly:'#e8d08a', gear:'crown', big:true},   // art/jiggle-*.png
  chriggle:  {sp:'frog', skin:'#2f7a68', light:'#55a08c', dark:'#16443a', belly:'#f2ead8', gear:'crown', big:true},   // art/chriggle-*.png
  froggle:   {sp:'frog', skin:'#6f9a52', light:'#93bc74', dark:'#38552a', belly:'#dfe8c0', gear:'bandana', band:'#b5302a'},
  fraggle:   {sp:'frog', skin:'#26262c', light:'#4a4a54', dark:'#0b0b0e', belly:'#5c5c66', gear:'circlet', eye:'#c41e2a', big:true},
  patch:     {sp:'bun', ears:'up', fur:'#d8742a', light:'#ee9a52', dark:'#8a4214', scarf:'#2c3559', gear:'eyepatch'},
  rhubarb:   {sp:'frog', skin:'#d9779a', light:'#f2a7c2', dark:'#7e3352', belly:'#f8d6e2', gear:'cap', big:true},
  headsman:  {sp:'frog', skin:'#46603a', light:'#647e52', dark:'#1f2c18', belly:'#a9b68c', gear:'hood', hood:'#151214', big:true},
  guard:     {sp:'frog', skin:'#5e8a3c', light:'#80aa5a', dark:'#2f4a1e', belly:'#bfd38a', gear:'kettle'},
  bruiser:   {sp:'frog', skin:'#4f7f33', light:'#6f9c48', dark:'#2a4519', belly:'#a9c46c', gear:'collar'},
  reed:      {sp:'frog', skin:'#6a8f3a', light:'#8cad55', dark:'#33491b', belly:'#c5d58c', gear:'reed'},
  duelist:   {sp:'frog', skin:'#66a83e', light:'#8cc862', dark:'#33591d', belly:'#d0e79a', gear:'bandana', band:'#2e5f9a'},
  toadknight:{sp:'frog', skin:'#557a36', light:'#76984f', dark:'#2a3f17', belly:'#b6c681', gear:'kettle', big:true},
  croaker:   {sp:'frog', skin:'#5d7e3e', light:'#7fa05c', dark:'#2d421b', belly:'#bccb8c', gear:'hood'},
};
const CLASS_LOOK = {
  mkacro:'monkey', mkguard:'monkey', mkbrute:'monkey', mkthrow:'monkey', mkchant:'monkey', governess:'aurora', heir:'speshul', guardcapt:'cornelius', priestess:'chansey', militia:'rae', sorcerer:'sister', champion:'tiggle', powdermonkey:'speshul',
  nfsword:'froggala', nfaxe:'froggala', nflance:'froggala', nfbow:'froggala', nftome:'froggala', nfstaff:'froggala',
  nysword:'soldierny', nyaxe:'soldierny', nylance:'soldierny', nybow:'soldierny', nytome:'soldierny', nystaff:'soldierny',
  xfencer:'soldierxm', xfighter:'soldierxm', xlancer:'soldierxm', xarcher:'soldierxm', xadept:'soldierxm',
  rfencer:'soldier', rfighter:'soldier', rlancer:'soldier', rarcher:'soldier', radept:'soldier',
  captain:'worker', digger:'workerBig', hauler:'worker', pebbler:'workerLop', runner:'worker', patcher:'workerMend', quarter:'workerLop',
  lily:'guard', bruiser:'bruiser', reed:'reed', blade:'duelist', toadknight:'toadknight', croaker:'croaker', headsman:'headsman', overseer:'rhubarb', marshlord:'fraggle', tribune:'froggle', courtknight:'biggle', roseknight:'biggle', gingerknight:'biggle', courier:'courier', giftgiver:'chriggle', reveller:'jiggle', gentleman:'carrotcake', runaway:'ilc', xblade:'courier', xaxe:'courier', xpike:'courier', xbow:'courier', xscribe:'courier',
  gblade:'blackguard', gaxe:'blackguard', gpike:'blackguard', gscribe:'blackguard', gchaplain:'blackguard',
  gladblade:'gladiator', gladspear:'gladiator', gladaxe:'gladiator', gladbow:'gladiator', gladscribe:'gladiator', gladmedic:'gladiator', gladhook:'gladiator',
  lilyknight:'toadknight', jouster:'tilly', heiress:'princess', pcutlass:'pirate', pboarder:'pirateBig', pharpoon:'pirate', pgunner:'pirate', pshanty:'pirate', psawbones:'pirate', phook:'pirate', shipsurgeon:'tandy', sharkcapt:'ducky',
};

// ================= Named characters =================
// Rabbits in the camps are not allowed names; the descriptors below are how the player tells them apart.
// rarity: stars for a named character who isn't ★★★ (the camp rabbits are ordinary ★ soldiers).
// crop: how front-portrait art is framed in the small panel and in dialogue.
const CHARACTERS = {
  // Raepublic
  rae:     {name:'Rabbit', faction:'rae', cls:'captain', lv:1, stats:{mhp:20,atk:11,def:5,spd:8,skl:7,mov:5}, lord:true, outfit:'camp',
            retort:'Come and find out.'},
  tall:    {name:'Tall Rabbit', rarity:1, fur:'sandy', generic:'standard', faction:'rae', cls:'hauler', lv:1, stats:{mhp:20,atk:10,def:6,spd:5,skl:5,mov:5}},
  burly:   {name:'Burly Rabbit', rarity:1, fur:'chocolate', faction:'rae', cls:'digger', lv:1, stats:{mhp:23,atk:12,def:4,spd:4,skl:4,mov:5}},
  old:     {name:'Old Rabbit', rarity:1, fur:'grey', elderly:true, faction:'rae', cls:'pebbler', lv:2, stats:{mhp:17,atk:9,def:3,spd:6,skl:8,mov:5}},
  swift:   {name:'Swift Rabbit', rarity:1, fur:'ginger', faction:'rae', cls:'runner', lv:1, stats:{mhp:18,atk:9,def:3,spd:10,skl:7,mov:6}},
  patched: {name:'Patched Rabbit', rarity:1, fur:'cream', faction:'rae', cls:'patcher', lv:1, stats:{mhp:16,atk:4,def:2,spd:6,skl:5,mov:5}},
  sister:  {name:'Little Sister', faction:'rae', look:'sister', outfit:'camp', cls:'patcher', wname:'Sewing Needle', lv:2,   // joins mid-battle in R1-4; Flopsy Flora from Chapter Two
            stats:{mhp:17,atk:5,def:2,spd:8,skl:6,mov:5}, retort:'I\'m not scared of you! …Much.'},
  froggle:  {name:'Froggle', faction:'rae', look:'froggle', cls:'tribune', lv:4, stars:3, stats:{mhp:24,atk:12,def:7,spd:7,skl:10,mov:5},   // founder of the Republic; recruited from the second Raepublic banner
             retort:'Every rabbit you ever chained, I wrote down. Every one.',
             intro:{title:'Founder of the Republic', text:'Froggle kept the crown\'s mine ledgers, counting rabbits like carts of ore, until the night one went missing from the count. She ran, founded the Republic in the woods and kept it hidden for years. Now she has handed it to Rae and taken up a spear. She means to give every rabbit in those ledgers their name back.'}},
  patch:    {name:'Patch', faction:'rae', look:'patch', cls:'rfighter', wname:'Corporal\'s Axe', lv:4, stars:3, stats:{mhp:27,atk:13,def:7,spd:6,skl:6,mov:5},   // one-eyed Republic corporal; second Raepublic banner
             retort:'Only the one eye left, frog, and it\'s on you!',
             intro:{title:'Corporal, East Company', text:'Patch has marched at the front of the Republic\'s columns longer than anyone, and lost an eye to a frog patrol doing it. In battle he makes himself the target, so the frogs leave the rabbits behind him alone. He puts in his own stitches, and has a cheerful story for every one.'}},
  carrotcake:{name:'Mr Carrot Cake', faction:'rae', look:'carrotcake', cls:'gentleman', lv:3, stars:3, stats:{mhp:26,atk:13,def:6,spd:5,skl:11,mov:5},   // New Year banner only
                retort:'I beg your pardon! You might at least have introduced yourself.',
                intro:{title:'A Rabbit of Good Manners', text:'Mr Carrot Cake dresses like a frog lord, in green velvet and a plumed hat, and speaks like one too. He was a kitchen rabbit in a frog manor house, where he baked for the family and learned their manners by watching the family at dinner. Now he insists on good manners from every rabbit he meets, and he does not wait to be asked. He shoots carrot-tipped arrows from a gilded longbow, and expects an enemy to apologise.'}},
  ilc:      {name:'Ilc the Scout', faction:'rae', look:'ilc', cls:'runaway', lv:3, stars:3, stats:{mhp:23,atk:12,def:6,spd:9,skl:8,mov:5},   // December banner only: a frog scout who defected
             retort:'Sorry! Sorry. I\'m on the other side now. Merry festival, though!',
             intro:{title:'The Runaway Scout', text:'Every December, Ilc carried presents to the capital past the mine camps, while rabbit children watched from behind the fences. This year the young frog scout brought his sack to the Raepublic instead. He apologises constantly, and wears a red felt nose his mother sewed on to help him find his way home in the snow.'}},
  willow:  {name:'Willow', fur:'grey', faction:'rae', cls:'scholar', lv:5, stats:{mhp:19,atk:12,def:2,spd:8,skl:11,mov:5}},
  // Friggliarchy
  tiggle:  {name:'Tiggle Taggle', faction:'frog', cls:'prince', lv:1, stats:{mhp:19,atk:11,def:5,spd:9,skl:8,mov:5}, lord:true, retort:'I\'m not afraid of you.'},
  // Rare recruits from the Recruit banners. stars:3 marks them as gacha units.
  // intro: the card shown the first time you recruit them (title + a few sentences). Important for characters
  // you never meet in the main story.
  brigand:  {name:'Brigand', faction:'rae', look:'bandit', cls:'digger', lv:3, stars:3, stats:{mhp:27,atk:15,def:5,spd:7,skl:7,mov:5},
             retort:'Ha! Swing harder, little prince.',
             intro:{title:'Bandit of the Mine Road', text:'Brigand works the Mine Road alone, robbing the crown\'s supply carts, and the frogs have yet to catch him. He picks locks for fun and flips an old coin before every job. He has always called that life freedom; since joining Rae, he has begun to suspect it was only running away.'}},
  condemned:{name:'The Condemned', faction:'rae', look:'condemned', cls:'runner', wname:'Broken Shackles', lv:3, stars:3, stats:{mhp:23,atk:13,def:5,spd:12,skl:10,mov:6},
             retort:'I\'ve been closer to the axe than you\'ll ever get.',
             intro:{title:'Next for the Block', text:'When Rae stopped the Executioner, this white rabbit was chained at the foot of the scaffold, next after Rae\'s sister. He says his life is hers now. He still wears the sack hood the guards put on him, and isn\'t ready to take it off. He keeps to the edge of the firelight, and fights fast, the broken cuffs still on his wrists.'}},
  rhubarb:     {name:'Rhubarb', faction:'frog', look:'rhubarb', cls:'overseer', lv:3, stars:3, stats:{mhp:26,atk:13,def:6,spd:6,skl:7,mov:5},
                retort:'Back down that seam wi\' you, love. And mind the lash on yer way.',
                intro:{title:'Overseer of the Mines', text:'The rabbits of the crown\'s mine camp start every day with Rhubarb\'s story: the old tale of Rae, the rabbit who had a name, and what came of it. Their overseer keeps the seams digging with that story and her whip. She calls everyone "love", and counts everything down to the water buckets.'}},
  executioner: {name:'The Executioner', faction:'frog', look:'headsman', cls:'headsman', lv:3, stars:3, stats:{mhp:27,atk:14,def:6,spd:4,skl:6,mov:4},
                retort:'Nothing personal. It never is.',
                intro:{title:'The Crown\'s Headsman', text:'A sentence, the Executioner believes, belongs to whoever signed it; he only carries it the last few steps. He has done that at the crown\'s block for thirty years, without asking what any of the sentences were for. He speaks rarely, and keeps his axe sharp enough to need only one stroke.'}},
  fragglejr:   {name:'Fraggle Jr.', faction:'frog', look:'fraggle', artFrom:'fraggle', cls:'marshlord', lv:3, stars:3, stats:{mhp:26,atk:13,def:6,spd:6,skl:7,mov:5},
                retort:'Father shouted too. It didn\'t help him.',
                intro:{title:'Son of the Black Frog', text:'Fraggle Friggle\'s only son came to the war camp in his father\'s coat, with a letter from the crown. His father raised him on hard tests, and he fights best alone. He hasn\'t asked Tiggle how his father died. He watches instead: within three days he knew which sentry sits down on duty.'}},
  chriggle:    {name:'Chriggle Chraggle', faction:'frog', look:'chriggle', cls:'giftgiver', lv:3, stars:3, stats:{mhp:25,atk:13,def:5,spd:6,skl:10,mov:5},   // December banner only
                retort:'Ho ho ho. Oh dear. Oh dear, oh dear. You\'re on the list.',
                intro:{title:'The First Gift-Bringer', text:'The festive gift-giving was Chriggle Chraggle\'s idea, centuries ago, and the whole royal family is descended from him. He won\'t say how he is still alive. Every December he arrives with a sack and the Naughty List, which unrolls out of the tent and keeps going. His favourite job of the year is moving names from naughty to nice.'}},
  jiggle:      {name:'Jiggle Jaggle', faction:'frog', look:'jiggle', cls:'reveller', lv:3, stars:3, stats:{mhp:27,atk:8,def:5,spd:3,skl:7,mov:4},   // New Year banner only
                retort:'Must we? I was having such a nice evening.',
                intro:{title:'Uncle to the Prince', text:'Jiggle Jaggle is Tiggle\'s uncle on his mother\'s side, and the Lily Court\'s most reliable guest: in fifty years he has not missed a ball, a feast or a christening. Talk of war or politics bores him, and he leaves the room when either comes up. He learned to mend from a lifetime of split seams on the dance floor, and he is a better healer than he lets on.'}},
  // Chapter Four: the Friggliarchy's ★★★ from the tournament (Champions of the Lists banner, after F4-7)
  tilly:       {name:'Tilly Tealbottom', faction:'frog', look:'tilly', cls:'jouster', lv:9, stars:3, stats:{mhp:25,atk:13,def:7,spd:9,skl:10,mov:7},   // art/tilly-*.png
                retort:'Tally-ho, darling! Do come closer.',
                intro:{title:'Pride of the Lily Court', text:'Tilly Tealbottom had gone eleven tournaments unbeaten when Tiggle knocked her into the sand in the lists. Last season she swapped her lance for a hook: a lance waits for people to come to it, she says, and a hook fetches them. Tealbottoms follow whoever unseats them, so she and her pony, Biscuit, have come to the war camp to follow Tiggle.'}},
  // Chapter Four: Ducky's first mates, two white mice who fight as one unit (Pirates of the Satin Sea banner, after R4-7)
  tandy:       {name:'Tandy & Maus', faction:'pirate', look:'tandy', cls:'shipsurgeon', lv:9, stars:3, stats:{mhp:23,atk:9,def:5,spd:11,skl:9,mov:5},   // art/tandy-*.png
                retort:'Hold still! …No, wriggle. It\'s more fun if you wriggle.',
                intro:{title:'First Mates of the Grinning Mary', text:'Two white mice who work as one, and the Grinning Mary\'s surgeons for six years. Tandy is the calm one and does the careful stitching; Maus, the excitable one, is already running to the next patient. They bicker all day over who holds the bandages. Ashore, they mean to look after everyone, rabbits and monkeys as well as pirates.'}},
  // Chapter Four: Ducky, the pirate captain, joins the Raepublic after R4-7
  ducky:       {name:'Ducky', faction:'pirate', look:'ducky', cls:'sharkcapt', lv:9, stats:{mhp:28,atk:14,def:6,spd:10,skl:9,mov:5},   // joins after R4-7 (story); art/ducky-*.png
                retort:'Go on. Laugh at the name. Everybody does. Once.',
                intro:{title:'Captain of the Grinning Mary', text:'Ducky, the hammerhead captain of the Grinning Mary, came for the ten thousand Crowns on Rae\'s head, lost to her on his own deck, and offered to sail with her instead. He boasts all day, and has been seasick on every voyage since he was a cabin pup. He claims he is here for the treasure, but he is loyal to his crew, and now to Rae.'}},
  // Chapter Three: Monkeyland (placeholder art). Speshul joins the Raepublic; Aurora joins the Friggliarchy.
  cornelius:   {name:'Captain Cornelius', faction:'monkey', look:'cornelius', cls:'guardcapt', lv:6, stars:3, stats:{mhp:29,atk:14,def:9,spd:4,skl:7,mov:5},   // The Loyal Court banner
                retort:'I swore to keep Monkeyland whole. I am still trying.',
                intro:{title:'Captain of the Governess\'s Guard', text:'It was Captain Cornelius who taught every monkey in the castle to climb, Speshul included, though the old orangutan climbs badly himself. He has guarded three Governesses, and will stand outside a door all night without being asked. When Monkeyland split at the stream he stayed with Aurora, but he swore long ago to keep Monkeyland whole, and he still means to.'}},
  chansey:       {name:'Chansey', faction:'monkey', look:'chansey', cls:'priestess', lv:6, stars:3, stats:{mhp:23,atk:10,def:5,spd:8,skl:9,mov:5},   // The Loyal Court banner
                retort:'Please. There is still time to put that down.',
                intro:{title:'Head Priestess of Monkeyland', text:'Anyone who comes to Chansey hurt gets mended, frog soldier or rabbit prisoner, and she hums the same tune to both. Every spring for thirty years she has petitioned the King to let Monkeyland govern itself. She believes kindness can mend anything, even a crown, and that the King will listen if he is asked gently enough.'}},
  aurora:      {name:'Aurora', faction:'monkey', look:'aurora', cls:'governess', lv:6, stats:{mhp:25,atk:13,def:6,spd:8,skl:11,mov:5},
                retort:'I kneel so that they never have to. Can you say the same?',
                intro:{title:'Governess of Monkeyland', text:'Monkeyland was conquered by the frogs three hundred years ago, and Aurora governs what is left of it for the crown. For twenty years she has kept her people alive by kneeling to the King. She chooses every word with care and always carries her mother\'s fan. What she wants most is for her son, Speshul, never to have to kneel.'}},
  speshul:     {name:'Speshul', faction:'monkey', look:'speshul', cls:'heir', lv:5, stats:{mhp:22,atk:12,def:5,spd:12,skl:9,mov:6},
                retort:'We were a kingdom once! We can be one again!',
                intro:{title:'Heir to Monkeyland', text:'Until he left the castle for the Raepublic, Speshul, Aurora\'s son and heir, had never been past the edge of the meadows. Now he wants to see everything and write it all down. He has read every book about the old monkey kingdom twice, and he is sure Monkeyland can be a kingdom again.'}},
  // Chapter Five: Princess joins the Friggliarchy after F5-6 (story), with her Book of Grievances (art/princess-*.png)
  princess:    {name:'Princess', faction:'frog', look:'princess', cls:'heiress', lv:12, stats:{mhp:28,atk:16,def:6,spd:12,skl:13,mov:5}},
  biggle:  {name:'Biggle Baggle', faction:'frog', cls:'courtknight', lv:4, stats:{mhp:29,atk:14,def:12,spd:3,skl:7,mov:4}, retort:'Kneel, rabbit. Order is coming whether you like it or not.'},
};
// Characters who only speak (or appear as bosses), plus the narrator.
const SPEAKERS = Object.assign({
  narr:        {name:''},
  sister:      {name:'Little Sister', faction:'rae', look:'sister', outfit:'camp'},   // becomes Flopsy Flora in Chapter Two
  rabbits:     {name:'The Rabbits', faction:'rae', look:'workerLop', fur:'grey'},
  rhubarb:     {name:'Rhubarb', faction:'frog', look:'rhubarb'},
  guard:       {name:'Guard', faction:'frog', look:'guard'},
  executioner: {name:'The Executioner', faction:'frog', look:'headsman'},
  king:        {name:'King Friggle Fraggle', faction:'frog', look:'king'},
  scout:       {name:'Frog Scout', faction:'frog', look:'scout'},
  elfscout:    {name:'Frog Scout', faction:'frog', look:'courier'},   // December: a scout in elf green (art/elf-*.png)
  thin:        {name:'Thin Rabbit', faction:'rae', look:'thin', fur:'cream'},
  // Chapter Two (placeholder art)
  fraggle:     {name:'Fraggle Friggle', faction:'frog', look:'fraggle'},     // the King's cousin, lord of the woods (art/fraggle-*.png)
  republic:    {name:'Republic Soldiers', faction:'rae', look:'soldier'},
  sludge:      {name:'Sergeant Sludge', faction:'frog', look:'guard'},     // Flopsy's Day Out
  // Chapter Three: Monkeyland
  monkey:      {name:'Monkey Guard', faction:'monkey', look:'monkey'},
  monkeys:     {name:'The Monkeys', faction:'monkey', look:'monkey'},
  courtier:    {name:'A Monkey Courtier', faction:'monkey', look:'monkey'},
  burr:        {name:'Burr', faction:'rae', look:'soldier'},   // a Republic sergeant (Patch's column in Chapter Two)
  pecan:       {name:'Lookout Pecan', faction:'monkey', look:'monkey'},
  governor:    {name:'Governor Bulrush', faction:'frog', look:'toadknight'},   // the King's governor of the eastern march (Chansey's side stories)
  sorrel:      {name:'Lord Sorrel', faction:'monkey', look:'monkey'},   // Aurora's elder brother (her side stories)
  envoy:       {name:'The King\'s Envoy', faction:'frog', look:'duelist'},
  refugee:     {name:'Republic Refugees', faction:'rae', look:'workerLop', fur:'cream'},
  // side stories (29-data-sides-more.js)
  magpie:      {name:'Magpie', faction:'rae', look:'workerBig', fur:'chocolate'},   // Brigand's old gang
  reeve:       {name:'Reeve Puddock', faction:'frog', look:'guard'},
  grubb:       {name:'Warden Grubb', faction:'frog', look:'guard'},              // hooded the Condemned
  tally:       {name:'The Tallyman', faction:'frog', look:'guard'},              // Froggle's old master
  twelve:      {name:'Twelve', faction:'rae', look:'workerLop', fur:'cream', elderly:true},
  hawthorn:    {name:'Hawthorn', faction:'rae', look:'worker', fur:'ginger'},    // Willow's lost hero (Rhubarb's flashback)
  greyone:     {name:'The Grey Rabbit', faction:'rae', look:'workerLop', fur:'grey'},
  gristle:     {name:'Gristle', faction:'frog', look:'blackguard'},              // Fraggle Friggle's champion
  gloamjaw:    {name:'Gloamjaw', faction:'frog', look:'blackguard'},             // Fraggle's outlaw guard captain
  burdock:     {name:'Captain Burdock', faction:'rae', look:'soldier'},
  elder:       {name:'An Old Rabbit', faction:'rae', look:'workerLop', fur:'grey', elderly:true},
  // Chapter Four
  herald:      {name:'The Herald', faction:'frog', look:'herald'},
  crowd:       {name:'The Crowd', faction:'frog', look:'guard'},
  princess:    {name:'Princess', faction:'frog', look:'princess'},
  brine:       {name:'Warden Brine', faction:'frog', look:'toadknight'},   // the lighthouse garrison
  sedge:       {name:'Captain Sedge', faction:'frog', look:'duelist'},     // the rearguard on the coast road
  mako:        {name:'Captain Mako', faction:'pirate', look:'mako', fur:'mako'},       // Ducky's side stories: a rival captain
  gullet:      {name:'Captain Gullet', faction:'pirate', look:'gullet', fur:'white'},   // the old captain of the Grinning Mary (a flashback)
  croakwell:   {name:'Admiral Croakwell', faction:'frog', look:'toadknight'},
  clerk:       {name:'A Tax Clerk', faction:'frog', look:'guard'},
  ladyteal:    {name:'Lady Tealbottom', faction:'frog', look:'guard'},     // Tilly's mother (her side stories)
  wrasse:      {name:'Old Wrasse', faction:'pirate', look:'mako', fur:'tiger'},   // a smuggler in Bess Tealbottom's tower
  tandyone:    {name:'Tandy', faction:'pirate', look:'tandy', artFrom:'tandy'},   // the duo, one speaking at a time
  maus:        {name:'Maus', faction:'pirate', look:'tandy', artFrom:'tandy'},
  barnacle:    {name:'Bosun Barnacle', faction:'pirate', look:'barnacle', fur:'slate'},
  pirate:      {name:'A Pirate', faction:'pirate', look:'pirate'},
  pirates:     {name:'The Pirates', faction:'pirate', look:'pirate'},
  banyan:      {name:'Guard Banyan', faction:'monkey', look:'monkey'},
  // Chapter Five: officers of the King's army under Princess (generic frog looks)
  grebe:       {name:'Colonel Grebe', faction:'frog', look:'toadknight'},   // Princess's loyal second
  silt:        {name:'Lieutenant Silt', faction:'frog', look:'duelist'},    // her rearguard
  moss:        {name:'Captain Moss', faction:'frog', look:'guard'},         // the regiment captains Tiggle talks round
  rush:        {name:'Captain Rush', faction:'frog', look:'reed'},
  pickerel:    {name:'Captain Pickerel', faction:'frog', look:'bruiser'},
  lotus:       {name:'Captain Lotus', faction:'frog', look:'toadknight'},
  wort:        {name:'Captain Wort', faction:'frog', look:'duelist'},
  soldiers:    {name:'The Soldiers', faction:'frog', look:'guard'},
  // Princess's side stories (29e-data-sides-princess.js), generic frog looks
  mudge:       {name:'Mudge', faction:'frog', look:'bruiser'},                  // a marsh brigand (years ago)
  snipe:       {name:'Quartermaster Snipe', faction:'frog', look:'duelist'},    // the eastern march's foragers
  miller:      {name:'The Miller', faction:'frog', look:'croaker'},             // Lilyford
}, Object.fromEntries(Object.entries(CHARACTERS).map(([k, c]) => [k, {name: c.name, faction: c.faction, look: c.look || k}])));

// Fur colours for the generic mine-rabbit art (art/miner-*.png): [hue shift°, saturation ×, lightness shift].
// Positive lightness moves toward white, negative toward black. 'tan' is the art as drawn.
const FURS = {
  tan: null, grey: [0, .12, .05], cream: [4, .55, .38], white: [0, .1, .6],
  chocolate: [-4, .85, -.38], sooty: [0, .15, -.6], ginger: [-6, 1.45, -.02], sandy: [10, .75, .16],
};
// Monkey fur for the Monkeyland soldier art (art/mk*-*.png; the fur is marked by art/mk*skin-*.png), same format.
// 'brown' is the art as drawn.
// Chapter Four: the pirate fish (art/fish*-*.png; the skin, fins and tail are marked by art/fish*skin-*.png). 'blue' is the
// art as drawn. The felt is nearly grey, so these set the colour outright instead of shifting it: {h: hue°, s: saturation,
// l: lightness shift (+ toward white, − toward black)}; the felt's light and shade are kept.
const FISH_COLOURS = {blue: null, gold: {h: 46, s: .72, l: -.02}, orange: {h: 24, s: .78, l: -.08}, green: {h: 110, s: .42, l: -.1},
  teal: {h: 174, s: .5, l: -.08}, purple: {h: 278, s: .38, l: -.1}, coral: {h: 352, s: .62, l: -.04}, silver: {h: 45, s: .05, l: .24}};
// The pirate sharks (art/shark*-*.png, skin from art/shark*skin-*.png), set outright like the fish. 'grey' is as drawn.
const SHARK_COLOURS = {grey: null, white: {h: 40, s: .04, l: .3}, slate: {h: 215, s: .14, l: -.3}, tiger: {h: 30, s: .45, l: -.06},
  lemon: {h: 50, s: .5, l: -.02}, mako: {h: 222, s: .58, l: -.14}, reef: {h: 150, s: .3, l: -.12}, nurse: {h: 26, s: .35, l: -.24}};
const MONKEY_FURS = {brown: null, golden: [10, 1.2, .14], ginger: [-8, 1.35, -.02], grey: [0, .12, .04], dark: [0, .75, -.42], snow: [6, .3, .46], chestnut: [-4, 1.1, -.2]};

// December: festive fur for the Raepublic festive banner's soldiers (same format; keys become art like 'troopaxexberry').
const FESTIVE_FURS = {xberry: [-30, 1.1, -.3], xholly: [105, .5, -.4], xgilt: [12, 1.45, .04], xpepper: [-38, .95, .3]};

// Generic rabbits of these classes use the bulkier mine-rabbit portrait (art/minerbulk-portrait.png).
const BULKY_CLASSES = ['digger', 'hauler'];
// Classes always drawn elderly (art/minerold-portrait.png). Characters can be marked elderly:true, and
// non-bulky generic rabbits are elderly about one time in three, so slingers get a mix of portraits.
const ELDERLY_CLASSES = [];

// Skin colours for the generic frog-soldier art (art/grunt-*.png), same format as FURS.
// Only the head is recoloured (art/gruntskin-*.png); 'green' is the art as drawn.
const SKINS = {
  green: null, lime: [22, 1.2, 0], olive: [6, .75, -.32], teal: [105, .9, -.06], blue: [150, 1.1, -.1],
  toad: [-28, .75, -.28], gold: [-22, 1.6, .02], red: [-58, 1.3, -.1], violet: [215, .8, -.06], pink: [-80, .9, .12],
};

// How tall each portrait stands in story scenes, relative to a standard full-body figure (1).
// drop pushes the bottom of the art below the stage, behind the dialogue box: used for art cropped
// at the waist, so it reads as a full-sized figure rather than a giant head.
const STAGE_SIZE = {
  sistercamp: {h: .8}, sisterflora: {h: .8}, sisterxmas: {h: .8}, sistercarrot: {h: .82}, sistersorcerer: {h: .84},     // the little sister
  king: {h: 1.15},                                // full-body art: a little taller than everyone, as befits a king
  condemned: {h: .92},                            // big ears: a touch smaller so they stay on screen
  fragglejr: {h: .84},                            // the young son: shorter than Tiggle
  biggle: {h: 1.12, drop: .035},                  // the older brother stands taller than Tiggle; drop lines his planted foot up with Tiggle's
};

// Battle poses are all drawn at the same height in fights; these are drawn bigger (per art key), e.g. a rider whose
// pose includes the whole horse.
// A key also matches every art key that starts with it (black covers blackaxe, blackelitered…), the longest match winning.
// Fraggle's Black Guard: the tall plume takes up much of the picture, so the frog inside reads small.
const BATTLE_SIZE = {bigglerose: 1.3, tilly: 1.25, black: 1.15, jiggle: 1.15, carrotcake: 1.1};
const battleSize = k => { let best = ''; for (const p in BATTLE_SIZE) if (k?.startsWith(p) && p.length > best.length) best = p; return best ? BATTLE_SIZE[best] : 1; };

// How front-portrait art is framed in the small panel and in dialogue, per art key (character + outfit).
const ART_CROP = {
  miner:   {panel: ['225% auto', '64% 1%'], talk: ['165% auto', '70% 1%']},   // generic mine rabbit, every fur
  minerold: {panel: ['215% auto', '58% 2%'], talk: ['160% auto', '60% 1%']},  // elderly mine rabbit
  minerbulk: {panel: ['215% auto', '60% 2%'], talk: ['160% auto', '62% 1%']}, // bulky mine rabbit
  troopelite: {panel: ['205% auto', '50% 3%'], talk: ['150% auto', '50% 2%']},   // elite Republic soldier, every fur
  black:   {panel: ['230% auto', '42% 9%'], talk: ['165% auto', '42% 7%']},
  mk:      {panel: ['205% auto', '50% 7%'], talk: ['150% auto', '50% 5%']},   // Monkeyland soldiers, every fur
  fish:    {panel: ['200% auto', '58% 4%'], talk: ['150% auto', '58% 3%']},   // the pirate fish, every colour
  shark:   {panel: ['200% auto', '62% 4%'], talk: ['150% auto', '62% 3%']},   // the pirate sharks, every colour
  elf:     {panel: ['200% auto', '48% 5%'], talk: ['150% auto', '48% 4%']},   // festive frog scouts, every skin   // Fraggle's Black Guard, every skin
  gladelite: {panel: ['215% auto', '52% 9%'], talk: ['160% auto', '52% 7%']},   // ★★ gladiators (checked before glad)
  glad:    {panel: ['215% auto', '52% 9%'], talk: ['160% auto', '52% 7%']},   // the gladiator frogs, every skin
  grunt:   {panel: ['230% auto', '44% 6%'], talk: ['165% auto', '42% 4%']},   // generic frog soldier, every skin
  rae:     {panel: ['225% auto', '33% 2%'], talk: ['190% auto', '33% 2%']},   // uniform
  tigglechampion: {panel: ['190% auto', '50% 3%'], talk: ['145% auto', '50% 2%']},   // Arena Champion attire
  tiggleformal: {panel: ['200% auto', '50% 2%'], talk: ['150% auto', '50% 1%']}, // Formal Wear (log-in reward)
  raefrogpocalypse: {panel: ['215% auto', '47% 2%'], talk: ['160% auto', '47% 1%']},   // Frogpocalypse attire (crossover)
  raemilitia: {panel: ['175% auto', '48% 8%'], talk: ['135% auto', '48% 6%']},   // Monkeyland Militia attire
  speshulpowder: {panel: ['165% auto', '46% 6%'], talk: ['130% auto', '46% 4%']},   // Powder Monkey attire: the hat sits high
  raecasual: {panel: ['215% auto', '50% 2%'], talk: ['160% auto', '50% 1%']},   // Casual Wear (log-in reward)
  raecamp: {panel: ['225% auto', '51% 1%'], talk: ['165% auto', '52% 1%']},   // camp rags (Chapter One)
  sistercamp: {panel: ['190% auto', '48% 3%'], talk: ['150% auto', '48% 3%']}, // Little Sister, Chapter One
  tiggle:   {panel: ['210% auto', '52% 3%'], talk: ['150% auto', '50% 2%']},
  rhubarb:  {panel: ['220% auto', '50% 5%'], talk: ['160% auto', '50% 4%']},
  executioner: {panel: ['210% auto', '30% 6%'], talk: ['150% auto', '30% 4%']},
  brigand:  {panel: ['200% auto', '38% 3%'], talk: ['150% auto', '36% 2%']},
  patch:    {panel: ['170% auto', '55% 9%'], talk: ['135% auto', '55% 8%']},
  froggle:  {panel: ['165% auto', '55% 4%'], talk: ['130% auto', '55% 3%']},
  fraggle:  {panel: ['210% auto', '46% 3%'], talk: ['155% auto', '46% 2%']},
  ilc:      {panel: ['175% auto', '46% 10%'], talk: ['135% auto', '46% 8%']},
  chansey:    {panel: ['160% auto', '50% 6%'], talk: ['128% auto', '50% 4%']},
  cornelius: {panel: ['160% auto', '50% 7%'], talk: ['128% auto', '50% 5%']},
  speshul:  {panel: ['165% auto', '52% 6%'], talk: ['130% auto', '52% 4%']},
  ducky:    {panel: ['175% auto', '45% 5%'], talk: ['150% auto', '45% 3%']},
  tandy:    {panel: ['150% auto', '40% 4%'], talk: ['125% auto', '40% 3%']},   // two heads: pull back to fit both   // the hammer is wide: pull back to fit both eyes
  aurora:   {panel: ['165% auto', '50% 6%'], talk: ['130% auto', '50% 4%']},   // the Governess: her crown sits high
  carrotcake: {panel: ['190% auto', '50% 5%'], talk: ['145% auto', '50% 4%']},   // his hat and plume sit high
  jiggle:   {panel: ['185% auto', '40% 4%'], talk: ['140% auto', '40% 3%']},   // his hat and plume sit high
  chriggle: {panel: ['170% auto', '42% 5%'], talk: ['132% auto', '42% 3%']},
  fragglejr: {panel: ['150% auto', '62% 0%'], talk: ['125% auto', '60% 0%']},   // own portrait; battle sprite and map icon are his father's
  willow:   {panel: ['215% auto', '44% 2%'], talk: ['160% auto', '44% 1%']},
  tiggleparty: {panel: ['190% auto', '50% 3%'], talk: ['145% auto', '50% 2%']},   // Life of the Party (New Year banner)
  willowstar: {panel: ['200% auto', '46% 2%'], talk: ['150% auto', '46% 1%']},   // Starlight Scholar (New Year banner)
  willowdoctor: {panel: ['200% auto', '48% 2%'], talk: ['150% auto', '48% 1%']},   // Dr. Willow (log-in 35)
  condemned: {panel: ['200% auto', '50% 4%'], talk: ['150% auto', '50% 3%']},
  biggle:   {panel: ['200% auto', '42% 8%'], talk: ['150% auto', '40% 6%']},
  bigglebow: {panel: ['185% auto', '50% 4%'], talk: ['140% auto', '50% 3%']},   // Big Bow (log-in 28)
  biggleginger: {panel: ['190% auto', '44% 9%'], talk: ['145% auto', '44% 7%']},   // Gingerbiggle attire
  bigglerose: {panel: ['300% auto', '38% 9%'], talk: ['210% auto', '36% 7%']},
  princess: {panel: ['175% auto', '50% 4%'], talk: ['140% auto', '50% 3%']},
  tilly:    {panel: ['300% auto', '47% 7%'], talk: ['215% auto', '47% 5%']},   // on horseback: the face is small and high   // Rose Knight attire: mounted, so the face is small and high
  king:     {panel: ['250% auto', '56% 2%'], talk: ['180% auto', '56% 1%']},   // King Friggle Fraggle (battle sprite and map icon saved for later)
  sistersorcerer: {panel: ['170% auto', '50% 9%'], talk: ['135% auto', '50% 7%']},   // Simian Sorcerer attire
  sistercarrot: {panel: ['175% auto', '48% 6%'], talk: ['140% auto', '48% 4%']},   // In a Carrot (log-in 21)
  sisterxmas: {panel: ['185% auto', '45% 8%'], talk: ['145% auto', '45% 6%']},   // Hoppy Xmas attire
  sisterflora: {panel: ['200% auto', '42% 6%'], talk: ['155% auto', '42% 6%']}, // Flopsy Flora, Chapter Two on (keeps art/sister-token.png)
};

// Generic recruits. Camp rabbits have no names, so they are known by how they look.
const RECRUIT_NAMES = {
  rae:  ['Grey Rabbit', 'Scarred Rabbit', 'Small Rabbit', 'Lop-Eared Rabbit', 'Dusty Rabbit', 'Quiet Rabbit', 'Long-Eared Rabbit', 'Spotted Rabbit',
         'Sooty Rabbit', 'Bent-Eared Rabbit', 'Ginger Rabbit', 'Pale Rabbit', 'Stubby Rabbit', 'Patchy Rabbit', 'Big-Footed Rabbit', 'Twitchy Rabbit'],
  frog: ['Glub', 'Murkle', 'Bogwort', 'Puddle', 'Ribbet', 'Sludge', 'Croakley', 'Mire', 'Pondsby', 'Squelch', 'Gloop', 'Paddock', 'Fennick', 'Wortle', 'Plash', 'Brack'],
};
