/* ===================== РЕДАКТОР ВНЕШНОСТИ КОТА ===================== */
/* Модульные каталоги: чтобы добавить окрас, форму ушей/глаз (позже — хвосты, аксессуары) достаточно дописать запись. */
var EYEC = '#3a9a50';
var COATS = [
  {id: 'white', n: 'Белый', f: '#f4f1ea', l: '#fffaf0', d: '#d6d0c2', p: 'solid'},
  {id: 'black', n: 'Чёрный', f: '#2a2a2f', l: '#3c3c45', d: '#16161b', p: 'solid'},
  {id: 'gray', n: 'Серый', f: '#8e949c', l: '#c8ccd0', d: '#5e646c', p: 'striped'},
  {id: 'lgray', n: 'Светло-серый', f: '#c4c8ce', l: '#eceef0', d: '#9aa0a8', p: 'solid'},
  {id: 'ginger', n: 'Рыжий', f: '#eba85e', l: '#f6e2bc', d: '#c8782c', p: 'striped'},
  {id: 'cream', n: 'Кремовый', f: '#f2dfb8', l: '#fbf1da', d: '#d8bc84', p: 'solid'},
  {id: 'brown', n: 'Коричневый', f: '#8a5a38', l: '#c9a27a', d: '#5e3a22', p: 'striped'},
  {id: 'dbrown', n: 'Тёмно-коричневый', f: '#4a2f20', l: '#7a5640', d: '#2c1a10', p: 'solid'},
  {id: 'beige', n: 'Бежевый', f: '#d8bc94', l: '#efe0c6', d: '#b89a70', p: 'solid'},
  {id: 'graywhite', n: 'Серо-белый', f: '#8e949c', l: '#f4f1ea', d: '#5e646c', p: 'tuxedo', tt: '#f4f1ea'},
  {id: 'gingerwhite', n: 'Рыже-белый', f: '#eba85e', l: '#f8f4ea', d: '#c8782c', p: 'tuxedo', tt: '#f8f4ea'},
  {id: 'bw', n: 'Чёрно-белый', f: '#2a2a2f', l: '#f4f1ea', d: '#16161b', p: 'tuxedo', tt: '#f4f1ea'},
  {id: 'tri', n: 'Трёхцветный', f: '#f4f1ea', l: '#fffaf0', d: '#2a2a2f', o: '#e8a050', p: 'calico'}
];
var EYECOLS = [
  {id: 'lblue', n: 'Голубые', c: '#6cc4f0'}, {id: 'blue', n: 'Синие', c: '#2a52d0'}, {id: 'green', n: 'Зелёные', c: '#3a9a50'},
  {id: 'yellow', n: 'Жёлтые', c: '#e8d838'}, {id: 'amber', n: 'Янтарные', c: '#e0961c'}, {id: 'brown', n: 'Карие', c: '#7a4a24'},
  {id: 'gray', n: 'Серые', c: '#9aa6b2'}, {id: 'hetero', n: 'Разные глаза', c: null}
];
var EARS = [
  {id: 'normal', n: 'Обычные острые', P: {in: 4, tx: 16, h: 25, out: 21, r: 0}},
  {id: 'small', n: 'Маленькие', P: {in: 6, tx: 15, h: 17, out: 18, r: 0}},
  {id: 'big', n: 'Большие', P: {in: 3, tx: 17, h: 35, out: 23, r: 0}},
  {id: 'round', n: 'Закруглённые', P: {in: 3, tx: 16, h: 24, out: 22, r: 9}},
  {id: 'wide', n: 'Широкие', P: {in: 1, tx: 18, h: 24, out: 23, r: 1.5}},
  {id: 'droop', n: 'Слегка опущенные', P: {in: 4, tx: 27, h: 14, out: 23, r: 3}}
];
var EYESHP = [
  {id: 'normal', n: 'Обычные', P: {rx: 5, ry: 6.2, pw: 2.5, ph: 3.8, rot: 0, hs: 1, lid: 0, lash: 0}},
  {id: 'round', n: 'Большие и округлые', P: {rx: 6.6, ry: 7, pw: 3.7, ph: 4.6, rot: 0, hs: 1.2, lid: 0, lash: 0}},
  {id: 'narrow', n: 'Узкие', P: {rx: 5.4, ry: 3.6, pw: 1.3, ph: 2.8, rot: 0, hs: .8, lid: 0, lash: 0}},
  {id: 'almond', n: 'Миндалевидные', P: {rx: 6.2, ry: 4.4, pw: 1.8, ph: 3.4, rot: .36, hs: .9, lid: 0, lash: 0}},
  {id: 'squint', n: 'Слегка прищуренные', P: {rx: 5.4, ry: 5.8, pw: 2.3, ph: 3.4, rot: 0, hs: .9, lid: .42, lash: 0}},
  {id: 'expressive', n: 'Крупные выразительные', P: {rx: 6.4, ry: 7.8, pw: 3.1, ph: 5, rot: 0, hs: 1.35, lid: 0, lash: 1}}
];
var EAR_N = EARS[0].P, EYE_N = EYESHP[0].P;
var SEXES = [{id: 'boy', n: 'Мальчик', ic: '♂'}, {id: 'girl', n: 'Девочка', ic: '♀'}];
var LOOK_DEF = {coat: 'ginger', eye: 'green', eyeL: 'lblue', eyeR: 'amber', ears: 'normal', eyeShape: 'normal', sex: 'boy'};
var LOOK_LISTS = {coat: COATS, eye: EYECOLS, eyeL: EYECOLS, eyeR: EYECOLS, ears: EARS, eyeShape: EYESHP, sex: SEXES};
function lkById(a, id){ for(var i = 0; i < a.length; i++) if(a[i].id === id) return a[i]; return a[0]; }
function cleanLook(l){
  var o = Object.assign({}, LOOK_DEF);
  if(l && typeof l === 'object') for(var k in LOOK_LISTS){ var v = l[k]; if(typeof v === 'string' && LOOK_LISTS[k].some(function(x){ return x.id === v; }) && !(k !== 'eye' && v === 'hetero')) o[k] = v; }
  return o;
}
function eyeCols(L){
  if(L.eye === 'hetero') return [lkById(EYECOLS, L.eyeL).c || EYECOLS[0].c, lkById(EYECOLS, L.eyeR).c || EYECOLS[4].c];
  var c = lkById(EYECOLS, L.eye).c; return [c, c];
}
function heroK(of){
  var L = game.look, C = lkById(COATS, L.coat), ec = eyeCols(L);
  return {f: C.f, l: C.l, d: C.d, o: C.o, p: C.p, tt: C.tt, earc: C.p === 'calico' ? [C.d, C.o] : null, cl: of.c, cd: of.d,
    eye: ec[0], eye2: ec[1], ep: lkById(EARS, L.ears).P, es: Object.assign({}, lkById(EYESHP, L.eyeShape).P, L.sex === 'girl' ? {lash: 1} : {}), a: L.sex === 'girl' ? 'bow' : 'none', ac: '#e8789a'};
}
function applyLook(){ var C = lkById(COATS, game.look.coat); FURC = C.f; FURD = C.d; CREAMC = C.l; EYEC = eyeCols(game.look)[0]; }
game.look = cleanLook(null);

function drawEar(X, hx, hy, m, P, col, OL){
  var tx = hx + m * P.tx, ox = hx + m * (P.tx + 1);
  X.fillStyle = col; X.beginPath(); X.moveTo(hx + m * P.in, hy - 8);
  if(P.r > .1) X.arcTo(ox, hy - P.h, hx + m * P.out, hy - 2, P.r); else X.lineTo(ox, hy - P.h);
  X.lineTo(hx + m * P.out, hy - 2); X.closePath(); X.fill(); X.strokeStyle = OL; X.lineWidth = 1.3; X.stroke();
  X.fillStyle = '#f0a0b0'; X.beginPath(); X.moveTo(hx + m * (P.in + 4), hy - 8);
  if(P.r > .1) X.arcTo(tx, hy - (P.h - 6), hx + m * (P.out - 4), hy - 4, P.r * .6); else X.lineTo(tx, hy - (P.h - 6));
  X.lineTo(hx + m * (P.out - 4), hy - 4); X.closePath(); X.fill();
}
function drawEye(X, e, ey, m, P, col, blink, dk, fur){
  if(blink){ X.strokeStyle = dk; X.lineWidth = 1.8; X.beginPath(); X.moveTo(e - 4, ey); X.quadraticCurveTo(e, ey + 3, e + 4, ey); X.stroke(); return; }
  var rot = -m * (P.rot || 0), hs = P.hs || 1;
  X.fillStyle = '#1a0f0a'; X.beginPath(); X.ellipse(e, ey, P.rx, P.ry, rot, 0, 7); X.fill();
  X.fillStyle = col; X.beginPath(); X.ellipse(e, ey + .4, P.rx - .8, P.ry - .8, rot, 0, 7); X.fill();
  X.fillStyle = '#0a0705'; X.beginPath(); X.ellipse(e, ey + .6, P.pw, P.ph, rot, 0, 7); X.fill();
  X.fillStyle = '#fff'; X.beginPath(); X.arc(e - 1.5 * hs, ey - 2 * hs, 1.6 * hs, 0, 7); X.fill(); X.beginPath(); X.arc(e + 1.5 * hs, ey + 1.8 * hs, .8 * hs, 0, 7); X.fill();
  if(P.lid > .02){
    var ly = ey - P.ry + P.ry * 2 * P.lid;
    X.save(); X.beginPath(); X.ellipse(e, ey, P.rx + .3, P.ry + .3, rot, 0, 7); X.clip();
    X.fillStyle = fur; X.fillRect(e - 10, ey - P.ry - 2, 20, ly - (ey - P.ry) + 2);
    X.strokeStyle = 'rgba(18,9,4,.8)'; X.lineWidth = 1.3; X.beginPath(); X.moveTo(e - 8, ly + m * -.6); X.quadraticCurveTo(e, ly + 1.4, e + 8, ly + m * .6); X.stroke(); X.restore();
  }
  if(P.lash > .5){
    X.strokeStyle = '#1a0f0a'; X.lineWidth = 1.1; X.lineCap = 'round'; X.beginPath();
    X.moveTo(e + m * (P.rx - .5), ey - P.ry * .55); X.lineTo(e + m * (P.rx + 2.6), ey - P.ry * .55 - 2.2);
    X.moveTo(e + m * (P.rx - 1.6), ey - P.ry * .85); X.lineTo(e + m * (P.rx + 1.2), ey - P.ry * .85 - 2.6); X.stroke(); X.lineCap = 'butt';
  }
}

/* ---- портрет героя в шапке (бар и смены) ---- */
function drawHeroPortrait(){
  var cp = $('hpor'); if(!cp) return;
  var X = cp.getContext('2d'), sv = ctx; X.clearRect(0, 0, 88, 88);
  ctx = X; try{ X.save(); X.beginPath(); X.arc(44, 44, 42, 0, 7); X.clip(); drawHero(42.5, 107, .85, 1, {clean: true, t: 0}); X.restore(); }catch(e){} ctx = sv;
}

/* ---- сам редактор ---- */
var CC = null;
function hx6(a){ return '#' + a.map(function(v){ return ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join(''); }
function ccTarget(L){
  var C = lkById(COATS, L.coat), ec = eyeCols(L);
  return {f: hex2rgb(C.f), l: hex2rgb(C.l), d: hex2rgb(C.d), o: hex2rgb(C.o || C.d), tt: hex2rgb(C.tt || C.d), eL: hex2rgb(ec[0]), eR: hex2rgb(ec[1]),
    ear: Object.assign({}, lkById(EARS, L.ears).P), es: Object.assign({}, lkById(EYESHP, L.eyeShape).P, L.sex === 'girl' ? {lash: 1} : {})};
}
function ccK(){
  var pv = CC.pv, C = lkById(COATS, CC.look.coat), of = OUTFITS[game.outfit || 0];
  return {f: hx6(pv.f), l: hx6(pv.l), d: hx6(pv.d), o: hx6(pv.o), p: C.p, tt: C.tt ? hx6(pv.tt) : null, earc: C.p === 'calico' ? [hx6(pv.d), hx6(pv.o)] : null,
    cl: of.c, cd: of.d, eye: hx6(pv.eL), eye2: hx6(pv.eR), ep: pv.ear, es: pv.es, a: CC.look.sex === 'girl' ? 'bow' : 'none', ac: '#e8789a', yaw: CC.yaw};
}
function swCss(C){
  if(C.p === 'striped') return 'repeating-linear-gradient(120deg,' + C.f + ' 0 .55em,' + C.d + ' .55em .85em)';
  if(C.p === 'tuxedo') return 'linear-gradient(135deg,' + C.f + ' 0 52%,' + C.l + ' 52%)';
  if(C.p === 'calico') return 'radial-gradient(circle at 28% 30%,' + C.d + ' 0 26%,transparent 28%),radial-gradient(circle at 72% 68%,' + C.o + ' 0 30%,transparent 32%),' + C.f;
  return 'radial-gradient(circle at 35% 30%,' + C.l + ',' + C.f + ' 72%)';
}
function eyeSw(c){ return 'radial-gradient(circle,#0a0705 0 20%,' + c + ' 25%,' + mixCol(c, '#000000', .45) + ' 100%)'; }
function ccBg(X, w, h, t, zoom){
  var g = X.createRadialGradient(w / 2, h * .42, 10, w / 2, h * .5, h * .95); g.addColorStop(0, '#5e4026'); g.addColorStop(.55, '#2a1a0f'); g.addColorStop(1, '#0c0805'); X.fillStyle = g; X.fillRect(0, 0, w, h);
  var cg = X.createLinearGradient(0, 0, 0, h); cg.addColorStop(0, 'rgba(255,228,165,.32)'); cg.addColorStop(1, 'rgba(255,228,165,.03)');
  X.fillStyle = cg; X.beginPath(); X.moveTo(w * .42, 0); X.lineTo(w * .58, 0); X.lineTo(w * .88, h * .9); X.lineTo(w * .12, h * .9); X.closePath(); X.fill();
  for(var i = 0; i < 18; i++){ var px = (Math.sin(i * 12.9 + t * .2 * (1 + i % 3)) * .5 + .5) * w, py = h - ((i * 53 + t * 9 * (1 + i % 3)) % h); X.fillStyle = 'rgba(255,232,176,' + (.18 + (i % 4) * .08) + ')'; X.beginPath(); X.arc(px, py, 1 + (i % 3) * .6, 0, 7); X.fill(); }
  var fy = h * .86, a = 1 - Math.min(1, zoom * 1.6);
  if(a > 0){
    X.globalAlpha = a; X.fillStyle = 'rgba(0,0,0,.5)'; X.beginPath(); X.ellipse(w / 2, fy + 8, w * .37, h * .078, 0, 0, 7); X.fill();
    X.fillStyle = '#5a3a20'; X.beginPath(); X.ellipse(w / 2, fy + 4, w * .34, h * .066, 0, 0, 7); X.fill();
    var pg = X.createRadialGradient(w / 2, fy - 2, 4, w / 2, fy, w * .34); pg.addColorStop(0, '#b08048'); pg.addColorStop(1, '#6a4528');
    X.fillStyle = pg; X.beginPath(); X.ellipse(w / 2, fy, w * .34, h * .066, 0, 0, 7); X.fill(); X.strokeStyle = '#d8a868'; X.lineWidth = 1.5; X.stroke(); X.globalAlpha = 1;
  }
}
function ccFrame(now){
  if(!CC) return; CC.raf = requestAnimationFrame(ccFrame);
  var dt = Math.min(.05, (now - CC.last) / 1000) || .016; CC.last = now; CC.t += dt;
  var k = 1 - Math.exp(-dt * 11), pv = CC.pv, tg = CC.tg;
  ['f', 'l', 'd', 'o', 'tt', 'eL', 'eR'].forEach(function(n){ for(var i = 0; i < 3; i++) pv[n][i] += (tg[n][i] - pv[n][i]) * k; });
  ['ear', 'es'].forEach(function(n){ for(var p in tg[n]) pv[n][p] += (tg[n][p] - pv[n][p]) * k; });
  CC.yaw += (CC.yawT - CC.yaw) * (1 - Math.exp(-dt * 9)); CC.zoom += (CC.zoomT - CC.zoom) * (1 - Math.exp(-dt * 7)); CC.pulse = Math.max(0, CC.pulse - dt * 3);
  var cvp = CC.cv, w = cvp.clientWidth, h = cvp.clientHeight; if(!w || !h) return;
  if(cvp.width !== Math.round(w * 2) || cvp.height !== Math.round(h * 2)){ cvp.width = Math.round(w * 2); cvp.height = Math.round(h * 2); }
  var X = cvp.getContext('2d'); X.setTransform(2, 0, 0, 2, 0, 0);
  ccBg(X, w, h, CC.t, CC.zoom);
  var u = h / 255, z = CC.zoom, s = (1.6 + 1.3 * z) * u * (1 + Math.sin(CC.pulse * 3.14) * .05);
  var fy = h * .86, y = fy + (h * .6 + 51 * HK * s - fy) * z;
  var sv = ctx; ctx = X;
  try{ X.save(); drawHero(w / 2 - 1.5 * HK * s * z, y, s, 1, {K: ccK(), yaw: CC.yaw, clean: true, t: CC.t}); X.restore(); }catch(e){} ctx = sv;
  var vg = X.createRadialGradient(w / 2, h / 2, h * .35, w / 2, h / 2, h * .85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); X.fillStyle = vg; X.fillRect(0, 0, w, h);
}
function ccIcon(cv, kind, id){
  var X = cv.getContext('2d'), L = CC.look, C = lkById(COATS, L.coat), ec = eyeCols(L), OL = 'rgba(18,9,4,.75)';
  var eP = kind === 'ears' ? lkById(EARS, id).P : lkById(EARS, L.ears).P, yP = kind === 'shape' ? lkById(EYESHP, id).P : lkById(EYESHP, L.eyeShape).P;
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, cv.width, cv.height); X.setTransform(2.1, 0, 0, 2.1, 0, 0); X.translate(38.1, 37.9); X.lineJoin = 'round';
  [-1, 1].forEach(function(m){ drawEar(X, 0, 0, m, eP, C.p === 'calico' ? (m < 0 ? C.d : C.o) : C.f, OL); });
  X.beginPath(); X.roundRect(-20, -15.5, 40, 31, 15); X.fillStyle = C.f; X.fill();
  if(C.p === 'tuxedo'){ X.fillStyle = C.l; X.beginPath(); X.ellipse(0, 8, 9, 6.5, 0, 0, 7); X.fill(); } else { X.globalAlpha = .6; X.fillStyle = C.l; X.beginPath(); X.ellipse(0, 8, 9, 6, 0, 0, 7); X.fill(); X.globalAlpha = 1; }
  X.beginPath(); X.roundRect(-20, -15.5, 40, 31, 15); X.strokeStyle = OL; X.lineWidth = 1.5; X.stroke();
  drawEye(X, -8, -1, -1, yP, ec[0], false, C.d, C.f); drawEye(X, 8, -1, 1, yP, ec[1], false, C.d, C.f);
  X.fillStyle = '#d87888'; X.beginPath(); X.moveTo(-2, 4); X.lineTo(2, 4); X.lineTo(0, 7); X.fill();
}
function ccPanel(){
  var L = CC.look, h = '', pn = $('ccpanel'), top = pn.scrollTop;
  function sw(k, id, bg, nm, on){ return '<button class="sw' + (on ? ' on' : '') + '" data-k="' + k + '" data-v="' + id + '" title="' + nm + '" aria-label="' + nm + '" style="background:' + bg + '"></button>'; }
  if(CC.tab === 'coat'){
    h = '<div class="ccsw">' + COATS.map(function(c){ return sw('coat', c.id, swCss(c), c.n, L.coat === c.id); }).join('') + '</div><div class="ccnm">Шерсть: <b>' + lkById(COATS, L.coat).n + '</b></div>';
  }else if(CC.tab === 'eye'){
    h = '<div class="ccsw e8">' + EYECOLS.map(function(c){ return sw('eye', c.id, c.c ? eyeSw(c.c) : 'radial-gradient(circle,#0a0705 0 20%,transparent 24%),linear-gradient(90deg,' + EYECOLS[0].c + ' 50%,' + EYECOLS[4].c + ' 50%)', c.n, L.eye === c.id); }).join('') + '</div>';
    h += '<div class="ccnm">Глаза: <b>' + lkById(EYECOLS, L.eye).n + '</b></div>';
    if(L.eye === 'hetero'){
      var real = EYECOLS.filter(function(c){ return c.c; });
      [['eyeL', 'ЛЕВЫЙ ГЛАЗ'], ['eyeR', 'ПРАВЫЙ ГЛАЗ']].forEach(function(r){ h += '<div class="cclb">' + r[1] + '</div><div class="ccsw e7">' + real.map(function(c){ return sw(r[0], c.id, eyeSw(c.c), c.n, L[r[0]] === c.id); }).join('') + '</div>'; });
    }
  }else if(CC.tab === 'sex'){
    h = '<div style="display:flex;gap:.6em">' + SEXES.map(function(o){ return '<button class="bt' + (L.sex === o.id ? ' p' : '') + '" data-k="sex" data-v="' + o.id + '" style="flex:1;font-size:1.2em;padding:.8em .3em;text-align:center">' + o.ic + ' ' + o.n + '</button>'; }).join('') + '</div><div class="ccnm">Пол: <b>' + lkById(SEXES, L.sex).n + '</b>' + (L.sex === 'girl' ? ' · бантик и ресницы' : '') + '</div>';
  }else{
    var kind = CC.tab, list = kind === 'ears' ? EARS : EYESHP, key = kind === 'ears' ? 'ears' : 'eyeShape';
    h = '<div class="cctiles">' + list.map(function(o){ return '<button class="tile' + (L[key] === o.id ? ' on' : '') + '" data-k="' + key + '" data-v="' + o.id + '"><canvas width="160" height="118" data-kind="' + kind + '" data-id="' + o.id + '"></canvas>' + o.n + '</button>'; }).join('') + '</div>';
  }
  pn.innerHTML = h; pn.scrollTop = top;
  Array.prototype.forEach.call(pn.querySelectorAll('canvas'), function(c){ ccIcon(c, c.dataset.kind, c.dataset.id); });
  Array.prototype.forEach.call(document.querySelectorAll('#cctabs .cctab'), function(b){ b.classList.toggle('on', b.dataset.t === CC.tab); });
}
function ccChanged(){ CC.tg = ccTarget(CC.look); CC.pulse = 1; ccPanel(); }
function ccRandom(){
  function pk(a){ return a[Math.floor(Math.random() * a.length)].id; }
  var L = CC.look; L.coat = pk(COATS); L.eye = pk(EYECOLS); L.ears = pk(EARS); L.eyeShape = pk(EYESHP);
  if(L.eye === 'hetero'){ var cs = EYECOLS.filter(function(c){ return c.c; }); L.eyeL = pk(cs); do{ L.eyeR = pk(cs); }while(L.eyeR === L.eyeL); }
  ccChanged();
}
function closeCreator(){
  if(CC) cancelAnimationFrame(CC.raf);
  document.removeEventListener('keydown', ccKey); CC = null;
  var el = $('cc'); if(el) el.classList.add('hid');
  if(TAMRT.fromOver && TAM().dead) tamShowOver();
}
function ccKey(e){ if(!CC) return; if(e.key === 'ArrowLeft'){ CC.yawT = Math.max(-1, CC.yawT - .5); } else if(e.key === 'ArrowRight'){ CC.yawT = Math.min(1, CC.yawT + .5); } }
function openCreator(mode){
  var el = $('cc');
  if(!el){ el = document.createElement('div'); el.id = 'cc'; $('ui').appendChild(el); }
  el.classList.remove('hid');
  var edit = mode === 'edit', start = cleanLook(edit ? game.look : LOOK_DEF);
  el.innerHTML = '<div class="cchd"><button class="ccx" id="ccback">‹ ' + (edit ? 'ОТМЕНА' : 'НАЗАД') + '</button><div class="cct">' + (edit ? 'ВНЕШНОСТЬ КОТА' : 'СОЗДАНИЕ КОТА') + '</div><div class="ccsub">' + (edit ? 'Прогресс, деньги и покупки не изменятся' : 'Это будет твой кот на всю игру') + '</div></div>' +
    '<div class="ccstage" id="ccstage"><canvas id="ccv"></canvas><button class="ccrot l" id="ccl" aria-label="Повернуть влево">◀</button><button class="ccrot r" id="ccr" aria-label="Повернуть вправо">▶</button><button class="cczm" id="cczm" aria-label="Крупный план">🔍</button><div class="cchint">Тяни, чтобы повернуть кота</div></div>' +
    '<div class="cctabs" id="cctabs">' + [['sex', 'ПОЛ'], ['coat', 'ШЕРСТЬ'], ['eye', 'ЦВЕТ ГЛАЗ'], ['shape', 'ФОРМА ГЛАЗ'], ['ears', 'УШИ']].map(function(t){ return '<button class="cctab" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<div class="ccpanel" id="ccpanel"></div>' +
    '<div class="ccrow"><button class="bt" id="ccrnd">🎲 СЛУЧАЙНАЯ ВНЕШНОСТЬ</button><button class="bt" id="ccrst">СБРОСИТЬ</button></div>' +
    '<button class="bt p ccgo" id="ccgo">' + (edit ? 'ПРИМЕНИТЬ' : 'НАЧАТЬ ИГРУ') + '</button>';
  CC = {mode: mode, look: start, base: cleanLook(start), tab: 'sex', yaw: 0, yawT: 0, zoom: 0, zoomT: 0, pulse: 0, t: 0, last: performance.now(), raf: 0, drag: null, cv: $('ccv')};
  CC.tg = ccTarget(CC.look); CC.pv = ccTarget(CC.look);
  var st = $('ccstage'), lastTap = 0;
  st.onpointerdown = function(e){ if(e.target.closest('button')) return; CC.drag = {x: e.clientX, moved: 0}; st.style.cursor = 'grabbing'; try{ st.setPointerCapture(e.pointerId); }catch(_){} };
  st.onpointermove = function(e){ var d = CC.drag; if(!d) return; var dx = e.clientX - d.x; d.x = e.clientX; d.moved += Math.abs(dx); CC.yawT = Math.max(-1, Math.min(1, CC.yawT + dx / (st.clientWidth * .4))); };
  st.onpointerup = st.onpointercancel = function(){ var d = CC.drag; CC.drag = null; st.style.cursor = 'grab'; if(d && d.moved < 4){ var n = performance.now(); if(n - lastTap < 320) CC.yawT = 0; lastTap = n; } };
  $('ccl').onclick = function(){ au(); sClick(); CC.yawT = Math.max(-1, CC.yawT - .5); };
  $('ccr').onclick = function(){ au(); sClick(); CC.yawT = Math.min(1, CC.yawT + .5); };
  $('cczm').onclick = function(){ au(); sClick(); CC.zoomT = CC.zoomT ? 0 : 1; };
  $('cctabs').onclick = function(e){ var b = e.target.closest('.cctab'); if(!b) return; au(); sClick(); CC.tab = b.dataset.t; $('ccpanel').scrollTop = 0; ccPanel(); };
  $('ccpanel').onclick = function(e){
    var b = e.target.closest('[data-k]'); if(!b) return; au(); sClick();
    var k = b.dataset.k, v = b.dataset.v; if(CC.look[k] === v) return; CC.look[k] = v; ccChanged();
  };
  $('ccrnd').onclick = function(){ au(); sClick(); ccRandom(); };
  $('ccrst').onclick = function(){ au(); sClick(); CC.look = cleanLook(CC.base); ccChanged(); };
  $('ccback').onclick = function(){ au(); sClick(); closeCreator(); };
  $('ccgo').onclick = function(){
    au(); tone(960, .12, 'triangle'); var L = cleanLook(CC.look); closeCreator();
    if(edit){ game.look = L; applyLook(); save(); topBar(); }
    else beginNewGame(L);
  };
  document.addEventListener('keydown', ccKey);
  ccPanel(); CC.raf = requestAnimationFrame(ccFrame);
}
function beginNewGame(look){
    tamArchiveSave(); try{ localStorage.removeItem(KEY); localStorage.removeItem(OLDKEY); }catch(e){}
    game.look = cleanLook(look); applyLook(); game.day = 1; game.shift = 0; game.money = 50; game.total = 0; game.rel = {}; game.combo = 0; game.bestCombo = 0; game.shiftNo = 0;
    game.ach = {}; game.cleanGlasses = 3; game.dirtyGlasses = 0; game.glassTotal = 3; game.milk = 1.0; game.milkBought = 0; game.warehouseCan = false; game.pouringCan = 0;
    game.tutDone = false; game.tutStep = 0; game.tutT = 0; tutLast = ''; game.stock = {cinnamon: 0, honey: 0};
    game.needs = {hunger: 20, thirst: 20, fatigue: 15, dirt: 10}; game.clock = 10 * 60; game.outfit = 0; game.lights = null; game.acc = {}; game.owned = {}; game.decor = {}; if(typeof roomLayer !== 'undefined') roomLayer = []; game.food = {fish: 2, cheese: 2, yogurt: 2}; game.subUntil = 0; game.movieT = 0; game.homeReady = true; game.pendingHome = false; game.lastEarn = 0;
    game.upg = {nozzle:0, barrel:0, jukebox:0, snacks:0, foam:0, decor:0, sink:0, temp:0, spice:0, steamer:0, dispenser:0};
    game.cat = tamDef(); game.cat.lastT = tamT(); tamReset(); game.lic = licDef(); game.cafe = cafeDef(); game.fam = famDef(); kpReset();
    titleEl.classList.add('hid'); startShift(); save();
}


