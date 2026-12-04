// ================= Crossover: Rae Rabbit: Frogpocalypse =================
// A one-time box on the title screen announces the crossover; after that it opens from the title screen's
// "Frogpocalypse crossover" button. Entering the code found in Rae Rabbit: Frogpocalypse ("Rae Rulez", any capitals,
// spaces ignored) unlocks Rae's Frogpocalypse attire (13-data-attires.js). The code is remembered on this phone, not in
// one save slot, so every slot's Rae gets the costume (grantCrossover, run when a slot is opened and on every save).
const XOVER = {id: 'frogpocalypse', code: 'raerulez', attire: 'raeFrogpocalypse', game: 'Rae Rabbit: Frogpocalypse'};
const XKEY = {seen: 'raepublic-xover-seen', codes: 'raepublic-codes'};
const xGet = k => { try { return localStorage.getItem(k); } catch (e){ return null; } };
const xSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e){} };
const xoverUnlocked = () => (xGet(XKEY.codes) || '').split(',').includes(XOVER.id);
// Give the costume to this slot's Rae. True if anything changed.
function grantCrossover(){
  if (!SAVE || !xoverUnlocked()) return false;
  const rae = SAVE.camps?.rae?.roster?.find(r => r.key === 'rae');
  if (!rae || (rae.attires || []).includes(XOVER.attire)) return false;
  (rae.attires ||= []).push(XOVER.attire); return true;
}
function openCrossover(){
  xSet(XKEY.seen, '1');
  let ov = $('#xoversheet');
  if (!ov){ ov = document.createElement('div'); ov.id = 'xoversheet'; ov.className = 'ov'; document.body.appendChild(ov); }
  const art = ART.raefrogpocalypse?.portrait, A = ATTIRES[XOVER.attire], ab = ABILITIES[A.ability], done = xoverUnlocked();
  ov.innerHTML = `<div class="card xover">
    <div class="xkick">Crossover event</div><h1>Frogpocalypse</h1><h2>Toy Wars × ${XOVER.game}</h2>
    ${art ? `<img class="xart" alt="Rae in her Frogpocalypse costume" src="${art}">` : ''}
    <p>${XOVER.game} is another game about Rae. To mark the crossover, Rae has a new costume in Toy Wars: <b>Frogpocalypse</b>, a slime-stained field coat and a machete, dressed for a war against frogs.</p>
    <div class="xab"><b>${ab.icon} ${ab.name}</b>: ${ab.text} She keeps her sword, with +1 Atk, +1 Spd and −1 Def.</div>
    ${done ? `<div class="xdone">✓ Unlocked. Rae can wear it from her card in Army &amp; Armoury (Attire ›), in every save slot on this phone.</div>
      <button class="btn primary" data-xclose type="button">Close</button>`
    : `<p>A secret code is hidden somewhere in ${XOVER.game}. Find it and enter it here.</p>
      <input id="xcode" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Secret code" aria-label="Secret code">
      <div class="dbgrow"><button class="btn" data-xclose type="button">Close</button><button class="btn primary" data-xenter type="button">Unlock</button></div>
      <p class="hint">You can open this again from the title screen.</p>`}
  </div>`;
  ov.hidden = false;
  const inp = $('#xcode'); if (inp) inp.onkeydown = e => { if (e.key === 'Enter') tryCrossoverCode(); };
}
function tryCrossoverCode(){
  const v = ($('#xcode')?.value || '').toLowerCase().replace(/\s+/g, '');
  if (v !== XOVER.code){ $('#xcode').value = ''; $('#xcode').classList.add('bad'); toast('That isn\'t the code.'); Sfx.play('miss'); return; }
  xSet(XKEY.codes, [...new Set([...(xGet(XKEY.codes) || '').split(',').filter(Boolean), XOVER.id])].join(','));
  if (grantCrossover()) saveGame();
  Sfx.play('coin'); toast('Frogpocalypse unlocked!'); openCrossover();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-xclose], [data-xenter], #xoverBtn'); if (!t) return;
  if (t.id === 'xoverBtn') openCrossover();
  else if ('xclose' in t.dataset) $('#xoversheet').hidden = true;
  else tryCrossoverCode();
});
// The first time the game opens after the crossover arrives: show the box once, over the title screen
// (not during automated checks, which open the game with #debug).
if (!xGet(XKEY.seen) && location.hash !== '#debug'){
  let ready = 0;   // once the title has been showing, with nothing over it, for two seconds
  const wait = setInterval(() => {
    ready = $('#loader') || $('#title').hidden || document.querySelector('.ov:not([hidden]):not(#title)') ? 0 : ready + 1;
    if (ready >= 4){ clearInterval(wait); openCrossover(); }
  }, 500);
}
