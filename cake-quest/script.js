{
/* ---------- Personalise here ---------- */
const NAME   = "Poolay";
/* The letter inside the envelope. Line breaks are kept. */
const TITLE  = "Happy Birthday my kiddo pooly eponee😝✨";
const LETTER = `I wish you all the best and you know how much I love you❤️

May your all house plan and stock shares go rocket up! I want to see you chase your dream car and live the happiest life with ur coffee machine ☕️

Don't forget to love me too😌👀`;
const FROM   = "";   // optional sign off
const GOAL  = 26;   // 26 coffees to grab

/* Your four cakes. Each photo sits in the cakes folder next to this page.
   color is used for his party hat. */
const flavours = [
  {id:"orange", name:"Orange coconut",   note:"Silky orange glaze, candied orange slices, coconut all around", img:"cakes/orange.jpg", color:"#D9822B", spot:[30,38]},
  {id:"lemon",  name:"Lemon meringue",   note:"Buttery tart shell, zesty lemon, toasted meringue peaks",       img:"cakes/lemon.jpg",  color:"#E3B341", spot:[32,45]},
  {id:"dubai",  name:"Dubai chocolate pistachio", note:"Chocolate gateau, pistachio kataifi crunch, fresh strawberries", img:"cakes/dubai.jpg", color:"#8DAA4A", spot:[70,33]},
  {id:"mango",  name:"Mango",            note:"Piled high with fresh mango and a single strawberry",           img:"cakes/mango.jpg",  color:"#F2A93B", spot:[79,30]}
];
const critters = [
  {id:"bear",   name:"Bear",             fur:"#B9875E", belly:"#F0D9BC", ear:"#B9875E", limb:"#B9875E"},
  {id:"panda",  name:"Panda",            fur:"#FFFFFF", belly:"#FFFFFF", ear:"#26302B", limb:"#26302B"},
  {id:"golden", name:"Golden retriever", fur:"#E0A85E", belly:"#F6DDB4", ear:"#C9883E", limb:"#E0A85E"}
];

let F = flavours[0], C = critters[0];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- Cake photo + candles ---------- */
const cakeArt = f => `<div class="photo"><img src="${esc(f.img)}" alt="${esc(f.name)} cake"></div>`;

function candleSVG(f){
  return `<svg class="one" viewBox="0 0 40 120" style="left:${f.spot[0]}%;top:${f.spot[1]}%" aria-hidden="true">
    <rect x="12" y="40" width="16" height="80" rx="4" fill="#FFF8EA" stroke="#1E3B2F" stroke-width="2.5"/>
    <path d="M12 62l16-8M12 84l16-8M12 106l16-8" stroke="#E7A977" stroke-width="4"/>
    <path d="M20 40v-8" stroke="#1E3B2F" stroke-width="2.5" stroke-linecap="round"/>
    <path class="flame" d="M20 2c12 14 12 24 0 30c-12-6-12-16 0-30z" fill="#E7A977"/>
    <path class="flame" d="M20 14c5 6 5 11 0 14c-5-3-5-8 0-14z" fill="#FFF4CF"/>
    <circle class="smoke" cx="20" cy="22" r="9" fill="#B9B3A6"/>
  </svg>`;
}

/* ---------- Player drawing ---------- */
function drawCritter(ctx, c, hat, x, y, s, t, moving){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = moving ? Math.sin(t / 70) * 3 : Math.sin(t / 300) * 1.5, k = moving ? Math.sin(t / 70) * 5 : 0;
  ctx.fillStyle = "#1E3B2F22"; ctx.beginPath(); ctx.ellipse(0, 40, 26, 6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#1E3B2F"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
  // feet
  ctx.fillStyle = c.limb;
  ctx.beginPath(); ctx.ellipse(-11, 36 + k * .3, 9, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(11, 36 - k * .3, 9, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.translate(0, bob);
  // body
  ctx.fillStyle = c.fur; ctx.beginPath(); ctx.ellipse(0, 18, 22, 20, 0, 0, 7); ctx.fill(); ctx.stroke();
  if(c.id === "panda"){ ctx.fillStyle = c.limb; ctx.beginPath(); ctx.ellipse(0, 6, 22, 8, 0, 0, Math.PI); ctx.fill(); }
  ctx.fillStyle = c.belly; ctx.beginPath(); ctx.ellipse(0, 22, 12, 12, 0, 0, 7); ctx.fill();
  // ears behind head (bear, panda)
  if(c.id !== "golden"){
    for(const sx of [-17, 17]){ ctx.fillStyle = c.ear; ctx.beginPath(); ctx.arc(sx, -24, 9, 0, 7); ctx.fill(); ctx.stroke();
      if(c.id === "bear"){ ctx.fillStyle = c.belly; ctx.beginPath(); ctx.arc(sx, -24, 4.5, 0, 7); ctx.fill(); } }
  }
  // head
  ctx.fillStyle = c.fur; ctx.beginPath(); ctx.arc(0, -10, 24, 0, 7); ctx.fill(); ctx.stroke();
  // golden retriever: floppy ears over the sides + snout
  if(c.id === "golden"){
    for(const sx of [-1, 1]){ ctx.fillStyle = c.ear; ctx.beginPath(); ctx.ellipse(sx * 22, -6, 8, 15, sx * -.35, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = c.belly; ctx.beginPath(); ctx.ellipse(0, -2, 11, 8, 0, 0, 7); ctx.fill();
  }
  // panda eye patches
  if(c.id === "panda"){ ctx.fillStyle = "#26302B"; for(const sx of [-1, 1]){ ctx.beginPath(); ctx.ellipse(sx * 9, -11, 6, 8, sx * .5, 0, 7); ctx.fill(); } }
  // eyes
  ctx.fillStyle = c.id === "panda" ? "#FFFFFF" : "#1E3B2F";
  ctx.beginPath(); ctx.arc(-8, -12, c.id === "panda" ? 2.4 : 3, 0, 7); ctx.arc(8, -12, c.id === "panda" ? 2.4 : 3, 0, 7); ctx.fill();
  // nose
  ctx.fillStyle = "#1E3B2F"; ctx.beginPath(); ctx.ellipse(0, -6, c.id === "golden" ? 4 : 3, c.id === "golden" ? 3 : 2.2, 0, 0, 7); ctx.fill();
  // cheeks + smile
  ctx.fillStyle = "#E7A97799"; ctx.beginPath(); ctx.ellipse(-15, -2, 5, 3, 0, 0, 7); ctx.ellipse(15, -2, 5, 3, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(-3, -3, 3, .2, Math.PI - .2); ctx.arc(3, -3, 3, .2, Math.PI - .2); ctx.stroke();
  if(c.id === "golden"){ ctx.fillStyle = "#E58C8A"; ctx.beginPath(); ctx.ellipse(0, 3, 3.5, 4, 0, 0, Math.PI); ctx.fill(); }
  // party hat in the cake's colour
  ctx.save(); ctx.translate(4, -32); ctx.rotate(.18);
  ctx.fillStyle = "#1E3B2F"; ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(0, -28); ctx.lineTo(12, 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hat.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-7, -10); ctx.lineTo(6, -14); ctx.moveTo(-9, -3); ctx.lineTo(9, -6); ctx.stroke();
  ctx.fillStyle = "#E7A977"; ctx.beginPath(); ctx.arc(0, -29, 5, 0, 7); ctx.fill();
  ctx.restore(); ctx.restore();
}

/* ---------- Screen 1 ---------- */
function renderPick(){
  $("cakePrev").innerHTML = cakeArt(F) + `<span class="tag">${esc(F.name)}</span>`;
  $("flavours").innerHTML = flavours.map(f => `<button class="card" data-f="${f.id}" aria-pressed="${f === F}">
    <span class="thumb"><img src="${esc(f.img)}" alt=""></span><span><h3>${esc(f.name)}</h3><small>${esc(f.note)}</small></span></button>`).join("");
  paintDrivers();
  $("choice").textContent = `${F.name}, driven by the ${C.name.toLowerCase()}.`;
}
$("flavours").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if(!b) return; F = flavours.find(f => f.id === b.dataset.f); renderPick(); $("flavours").querySelector(`[data-f="${F.id}"]`).focus(); });
/* driver carousel: built once, repainted when the cake colour changes */
const dl = $("critters");
critters.forEach(c => {
  const b = document.createElement("button"); b.className = "driver"; b.dataset.c = c.id; b.type = "button";
  const cv = document.createElement("canvas"); cv.width = 400; cv.height = 400;
  const h = document.createElement("h3"); h.textContent = c.name;
  b.append(cv, h); dl.append(b);
});
$("dots").innerHTML = critters.map(() => "<i></i>").join("");
function paintDrivers(){
  dl.querySelectorAll(".driver").forEach((b, i) => {
    const c = critters[i], x = b.querySelector("canvas").getContext("2d");
    x.clearRect(0, 0, 400, 400);
    drawPlayer(200, 220, 2.6, 0, c, x);
    b.setAttribute("aria-pressed", c === C);
  });
  $("dots").querySelectorAll("i").forEach((d, i) => d.classList.toggle("on", critters[i] === C));
}
function pickDriver(i, scroll){
  i = Math.max(0, Math.min(critters.length - 1, i));
  if(critters[i] !== C){ C = critters[i]; paintDrivers(); $("choice").textContent = `${F.name}, driven by the ${C.name.toLowerCase()}.`; }
  if(scroll) dl.children[i].scrollIntoView({behavior: "smooth", block: "nearest", inline: "center"});
}
let dRaf = 0;
dl.addEventListener("scroll", () => { cancelAnimationFrame(dRaf); dRaf = requestAnimationFrame(() => {
  const mid = dl.getBoundingClientRect().left + dl.clientWidth / 2; let best = 0, bd = 1e9;
  [...dl.children].forEach((el, i) => { const r = el.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if(d < bd){ bd = d; best = i; } });
  pickDriver(best, false);
}); });
dl.addEventListener("click", e => { const b = e.target.closest("[data-c]"); if(b) pickDriver(critters.findIndex(c => c.id === b.dataset.c), true); });
dl.addEventListener("keydown", e => { if(e.key === "ArrowLeft"){ e.preventDefault(); pickDriver(critters.indexOf(C) - 1, true); } if(e.key === "ArrowRight"){ e.preventDefault(); pickDriver(critters.indexOf(C) + 1, true); } });
$("dPrev").addEventListener("click", () => pickDriver(critters.indexOf(C) - 1, true));
$("dNext").addEventListener("click", () => pickDriver(critters.indexOf(C) + 1, true));
$("toPick").addEventListener("click", e => { e.preventDefault(); $("pick").scrollIntoView({behavior:"smooth"}); });

function show(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));
  const n = +id.slice(1);
  ["st1","st2","st3"].forEach((s, i) => { const el = $(s); el.innerHTML = i + 1 === n ? `<b>${el.textContent}</b>` : el.textContent; });
  window.scrollTo(0, 0);
}

/* ---------- Screen 2 : coffee run (mini car racing) ---------- */
const cv = $("game"); let ctx = cv.getContext("2d");
let W = 0, H = 0, raf = 0, running = false, last = 0, spawnT = 0, score = 0, items = [], pops = [], shake = 0, px = 0, tx = 0, clock = 0, scroll = 0, lane = 1, hurt = 0;
const keys = {}, LANES = 3;
const road = () => { const rw = Math.min(W * .78, 480); return {x: (W - rw) / 2, w: rw}; };
const laneX = i => { const r = road(); return r.x + r.w * (i + .5) / LANES; };
function size(){ const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); px = tx = laneX(lane); }
const ro = new ResizeObserver(() => { size(); if(!running) frame(performance.now(), true); }); ro.observe(cv);

function setScore(v){ score = Math.max(0, Math.min(GOAL, v)); $("barFill").style.width = score / GOAL * 100 + "%"; $("barText").textContent = `${score} / ${GOAL}`; }
function startGame(){ setScore(0); items = []; pops = []; lane = 1; px = tx = laneX(1); spawnT = 400; clock = 0; hurt = 0; $("ready").hidden = true; running = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
function stopGame(){ running = false; cancelAnimationFrame(raf); }
function steer(dir){ if(!running) return; lane = Math.max(0, Math.min(LANES - 1, lane + dir)); tx = laneX(lane); }

const speed = () => (H / 2.6) * (1 + Math.min(1, clock / 50000) * .9);   // px per second
function spawn(){
  // about 2 in 5 spawns is an obstacle, mostly cones. Obstacles never fill a whole row,
  // so there is always at least one clear lane.
  const busy = items.some(it => it.kind !== "coffee" && it.y < H * .26);
  const kind = !busy && Math.random() < .42 ? (Math.random() < .7 ? "cone" : "car") : "coffee";
  const l = Math.floor(Math.random() * LANES);
  items.push({kind, lane: l, y: -60, wob: Math.random() * 6, hue: Math.random() < .5 ? "#D7263D" : "#3B6FB6"});
  // after the first few seconds, sometimes a pair of cones, leaving one lane open
  if(kind === "cone" && clock > 8000 && Math.random() < .35 && !items.some(it => it !== items[items.length - 1] && it.kind !== "coffee" && it.y < H * .55)) items.push({kind: "cone", lane: (l + 1 + Math.floor(Math.random() * 2)) % LANES, y: -60});
  // a second coffee in another lane now and then, so there is always somewhere to go
  if(kind !== "coffee" && !items.some(it => it.y === -60 && it.kind === "cone" && it.lane !== l) && Math.random() < .5) items.push({kind: "coffee", lane: (l + 1 + Math.floor(Math.random() * 2)) % LANES, y: -60, wob: 0});
}

/* scenery */
function drawScene(){
  const r = road();
  ctx.fillStyle = "#F3E7D3"; ctx.fillRect(0, 0, W, H);
  // roadside trees
  for(const side of [0, 1]){
    for(let c = 0; c < 12; c++){
      const off = 36 + c * 64, x = side ? r.x + r.w + off : r.x - off;
      if(x < 10 || x > W - 10) continue;
      const gap = 90 + (c % 3) * 22;
      for(let i = -1; i < H / gap + 1; i++){
        const y = ((i * gap + c * 37 + scroll * .9) % (H + gap)) - gap / 2, big = c % 2 ? 13 : 16;
        ctx.fillStyle = "#1E3B2F26"; ctx.beginPath(); ctx.ellipse(x + 4, y + big, big, 5, 0, 0, 7); ctx.fill();
        ctx.fillStyle = (i + c) % 3 === 0 ? "#2C5243" : (i + c) % 3 === 1 ? "#8DAA4A" : "#5F8A4B"; ctx.beginPath(); ctx.arc(x, y, big, 0, 7); ctx.fill();
      }
    }
  }
  // asphalt and kerbs
  ctx.fillStyle = "#1E3B2F"; ctx.fillRect(r.x, 0, r.w, H);
  for(let y = -40 + (scroll % 40); y < H; y += 40){
    ctx.fillStyle = "#F3E7D3"; ctx.fillRect(r.x - 8, y, 8, 20); ctx.fillRect(r.x + r.w, y, 8, 20);
    ctx.fillStyle = "#E7A977"; ctx.fillRect(r.x - 8, y + 20, 8, 20); ctx.fillRect(r.x + r.w, y + 20, 8, 20);
  }
  // lane dashes
  ctx.fillStyle = "#F3E7D366";
  for(let l = 1; l < LANES; l++){ const x = r.x + r.w * l / LANES - 2; for(let y = -60 + (scroll % 60); y < H; y += 60) ctx.fillRect(x, y, 4, 30); }
}
function drawCoffee(x, y, t, wob){
  ctx.save(); ctx.translate(x, y + Math.sin(t / 250 + wob) * 3);
  ctx.fillStyle = "#00000033"; ctx.beginPath(); ctx.ellipse(0, 20, 14, 4, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#FFF8EA88"; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  for(const sx of [-5, 3]){ ctx.beginPath(); ctx.moveTo(sx, -18); ctx.quadraticCurveTo(sx + 5, -24, sx, -30); ctx.stroke(); }
  ctx.fillStyle = "#FFF8EA"; ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(12, -14); ctx.lineTo(9, 18); ctx.lineTo(-9, 18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#E7A977"; ctx.fillRect(-11, -2, 21, 10);
  ctx.fillStyle = "#6B4226"; ctx.beginPath(); ctx.roundRect(-14, -19, 28, 7, 3); ctx.fill();
  ctx.restore();
}
function drawCone(x, y){
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = "#00000033"; ctx.beginPath(); ctx.ellipse(0, 16, 16, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#D7263D"; ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(12, 14); ctx.lineTo(-12, 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#FFF8EA"; ctx.fillRect(-7, -4, 14, 6);
  ctx.fillStyle = "#8E1B2A"; ctx.beginPath(); ctx.roundRect(-17, 12, 34, 7, 3); ctx.fill();
  ctx.restore();
}
function carBody(x, y, s, col, lights){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = "#00000040"; ctx.beginPath(); ctx.ellipse(0, 30, 30, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#1A1A1A"; for(const sx of [-26, 20]) { ctx.beginPath(); ctx.roundRect(sx, 10, 7, 20, 3); ctx.fill(); }
  ctx.fillStyle = col; ctx.strokeStyle = "#1E3B2F"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-24, -4, 48, 32, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = lights; ctx.beginPath(); ctx.roundRect(-19, 6, 9, 6, 2); ctx.roundRect(10, 6, 9, 6, 2); ctx.fill();
  ctx.fillStyle = "#FFF8EA"; ctx.beginPath(); ctx.roundRect(-9, 17, 18, 7, 2); ctx.fill();
  ctx.restore();
}
function drawTraffic(x, y, hue){
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI);
  carBody(0, 0, .9, hue, "#FFF4CF");
  ctx.fillStyle = "#1E3B2Fcc"; ctx.beginPath(); ctx.roundRect(-15, -16, 30, 14, 6); ctx.fill();
  ctx.restore();
}
function drawPlayer(x, y, s, t, who = C, g = ctx){
  const keep = ctx; ctx = g;
  const bounce = Math.sin(t / 90) * 1.2;
  // driver sits in a little convertible, seen from behind
  drawCritter(ctx, who, F, x, y - 6 * s + bounce, s * .66, t, false);
  carBody(x, y + 8 * s + bounce * .4, s * 1.45, F.color, "#E7A977");
  ctx.fillStyle = "#1E3B2F"; ctx.beginPath(); ctx.roundRect(x - 26 * s, y + 2 * s + bounce * .4, 52 * s, 5 * s, 2 * s); ctx.fill();
  // exhaust puffs
  ctx.fillStyle = "#FFF8EA55";
  for(let i = 0; i < 3; i++){ const k = ((t / 300) + i / 3) % 1; ctx.beginPath(); ctx.arc(x + 18 * s, y + (54 + k * 30) * s, (3 + k * 7) * s, 0, 7); ctx.fill(); }
  ctx = keep;
}

function frame(now, still){
  const dt = Math.min(50, now - last); last = now;
  const s = Math.max(.8, Math.min(1.2, road().w / 360)), py = H - 82 * s;
  if(running){
    clock += dt; const v = speed() * dt / 1000; scroll += v;
    const d = tx - px; px += Math.sign(d) * Math.min(Math.abs(d), 900 * dt / 1000);
    spawnT -= dt; if(spawnT <= 0){ spawn(); spawnT = Math.max(420, 900 - clock / 90) + Math.random() * 300; }
    hurt = Math.max(0, hurt - dt);
    for(const it of items){
      it.y += v;
      const ix = laneX(it.lane);
      if(!it.hit && Math.abs(ix - px) < 36 * s && Math.abs(it.y - py) < 46 * s){
        if(it.kind === "coffee"){ it.hit = true; setScore(score + 1); pops.push({x: ix, y: it.y, txt: "+1", c: "#E7A977", a: 1}); }
        else if(!hurt){ it.hit = true; hurt = 900; shake = 300; setScore(score - 1); pops.push({x: ix, y: it.y, txt: "bump", c: "#FFF8EA", a: 1}); }
      }
    }
    items = items.filter(it => !it.hit && it.y < H + 80);
    pops.forEach(p => { p.y -= dt * .06; p.a -= dt / 700; }); pops = pops.filter(p => p.a > 0);
    shake = Math.max(0, shake - dt);
  }
  ctx.save(); if(shake > 0) ctx.translate(Math.sin(now / 18) * 5, 0);
  drawScene();
  items.forEach(it => { const x = laneX(it.lane); it.kind === "coffee" ? drawCoffee(x, it.y, now, it.wob) : it.kind === "cone" ? drawCone(x, it.y) : drawTraffic(x, it.y, it.hue); });
  if(!(hurt && Math.floor(now / 90) % 2)) drawPlayer(px, py, s, now);
  ctx.font = "italic 700 24px Fraunces, serif"; ctx.textAlign = "center";
  pops.forEach(p => { ctx.globalAlpha = Math.max(0, p.a); ctx.fillStyle = p.c; ctx.fillText(p.txt, p.x, p.y); });
  ctx.globalAlpha = 1; ctx.restore();
  if(running && score >= GOAL){ running = false; setTimeout(win, 500); }
  if(running && !still) raf = requestAnimationFrame(frame);
}

/* controls: tap left or right half, swipe, or arrow keys */
let sx0 = null;
cv.addEventListener("pointerdown", e => { sx0 = e.clientX; });
cv.addEventListener("pointerup", e => {
  if(sx0 === null) return; const dx = e.clientX - sx0; sx0 = null;
  if(Math.abs(dx) > 25) steer(dx > 0 ? 1 : -1);
  else { const r = cv.getBoundingClientRect(); steer(e.clientX - r.left < px ? -1 : 1); }
});
addEventListener("keydown", e => {
  if(!$("s2").classList.contains("on") || e.repeat) return;
  if(["ArrowLeft","a","A"].includes(e.key)){ steer(-1); e.preventDefault(); }
  if(["ArrowRight","d","D"].includes(e.key)){ steer(1); e.preventDefault(); }
});

/* ---------- Screen 3 : wish ---------- */
function win(){
  stopGame(); show("s3");
  $("cakeEnd").innerHTML = `<div class="photo">${candleSVG(F)}<img src="${esc(F.img)}" alt="${esc(F.name)} cake"></div>`;
  $("cakeEnd").classList.remove("out");
  $("endText").classList.remove("gone");
  $("endMsg").textContent = `You grabbed all ${GOAL} coffees. Close your eyes, make a wish, then blow.`;
  firstBlow = true;
}
let firstBlow = true, timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
function openEnvelope(){
  timers.forEach(clearTimeout); timers = [];
  $("lTo").textContent = TITLE; $("lBody").textContent = LETTER;
  $("lFrom").textContent = FROM; $("lFrom").hidden = !FROM;
  $("peek").textContent = TITLE;
  const m = $("env");
  $("envelope").classList.remove("open"); $("envStage").classList.remove("away"); $("letter").classList.remove("in");
  $("closeLetter").tabIndex = -1;
  m.classList.remove("show"); m.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.add("show"); $("envelope").focus(); }));
}
$("envelope").addEventListener("click", () => {
  if($("envelope").classList.contains("open")) return;
  $("envelope").classList.add("open");                       // seal pops, flap opens, letter rises
  later(() => $("envStage").classList.add("away"), 1450);    // envelope drops away
  later(() => { $("letter").classList.add("in"); $("closeLetter").tabIndex = 0; $("closeLetter").focus(); }, 1600);
});
const closeEnv = () => {
  timers.forEach(clearTimeout); timers = [];
  const m = $("env"); m.classList.remove("show"); $("letter").classList.remove("in"); $("envStage").classList.add("away");
  setTimeout(() => { m.hidden = true; }, 400);
  $("reopen").focus();
};
$("closeLetter").addEventListener("click", closeEnv);
$("reopen").addEventListener("click", openEnvelope);
$("blow").addEventListener("click", () => {
  const cake = $("cakeEnd");
  const puff = () => { cake.classList.add("out"); $("endText").classList.add("gone"); confetti(); };
  if(cake.classList.contains("out")){            // blow again: relight first
    cake.classList.remove("out"); setTimeout(puff, 700);
  } else puff();
  if(firstBlow){ firstBlow = false; setTimeout(openEnvelope, 1300); }
});
addEventListener("keydown", e => { if(e.key === "Escape" && !$("env").hidden) closeEnv(); });

const cf = $("confetti"), cx = cf.getContext("2d");
function confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const w = cf.width = innerWidth, h = cf.height = innerHeight, cols = ["#1E3B2F", "#E7A977", "#C9A227", "#8DAA4A", "#2C5243"];
  const ps = Array.from({length: 120}, () => ({x: Math.random() * w, y: -20 - Math.random() * h * .5, vx: (Math.random() - .5) * 1.6, vy: 1.6 + Math.random() * 2.4, r: Math.random() * 6, s: 6 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)]}));
  let n = 0;
  (function tick(){
    cx.clearRect(0, 0, w, h);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += .06; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); });
    if(++n < 320) requestAnimationFrame(tick); else cx.clearRect(0, 0, w, h);
  })();
}

const goPlay = () => { show("s2"); size(); $("ready").hidden = false; setScore(0); items = []; lane = 1; px = tx = laneX(1); frame(performance.now(), true); $("play").focus(); };
$("start").addEventListener("click", goPlay);
$("quick").addEventListener("click", goPlay);
$("play").addEventListener("click", startGame);
$("back").addEventListener("click", () => { stopGame(); show("s1"); });
$("again").addEventListener("click", () => { show("s1"); renderPick(); });

renderPick();
}
