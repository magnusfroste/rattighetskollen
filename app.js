'use strict';
// Rättighetskollen: five stations and a quiz. core.js (stations, stars, sound, result) stays as it is;
// content.js holds the facts.

const G = game({ id: 'rattighetskollen', stations: [
  { id: 'vardag', max: 6, start: startVardag },
  { id: 'barn', max: 7, start: startBarn },
  { id: 'grans', max: 6, start: startGrans },
  { id: 'disk', max: 5, start: startDisk },
  { id: 'tid', max: 4, start: startTid },
  { id: 'quiz', max: 8, start: startQuiz },
] });
const { feedback, finish, choices } = G;

const NOW = {
  vardag: 'Det här kan du nu: känna igen rättigheterna i FN:s förklaring i vardagen – och när de kränks (SH.7-9.4.3).',
  barn: 'Det här kan du nu: skilja barnkonventionens rättigheter från önskemål. Den är svensk lag sedan 2020 (SH.7-9.4.3).',
  grans: 'Det här kan du nu: se var yttrandefriheten slutar och skyddet för andra tar vid (SH.7-9.4.3).',
  disk: 'Det här kan du nu: avgöra om något är diskriminering enligt lagen, och vilken form det är (SH.7-9.1.1).',
  tid: 'Det här kan du nu: hur arbetet för mänskliga rättigheter vuxit fram i FN, i Europa och i Sverige (SH.7-9.3.5, SH.7-9.4.1).',
  quiz: 'Det här kan du nu: de viktigaste fakta om mänskliga rättigheter, barnkonventionen och diskriminering.',
};
// Discussion questions for the result screen: the subject has values, so the class can disagree.
const TALK = {
  vardag: 'Vilken av rättigheterna skulle du sakna mest om den försvann i morgon – och varför?',
  barn: 'Barn har rätt att bli hörda, men inte att alltid bestämma. Var borde gränsen gå hemma – och i skolan?',
  grans: 'Ska det vara tillåtet att skriva elaka saker om ett land, men inte om en person? Var går skillnaden – och vem ska bestämma den?',
  disk: 'Hårfärg och klädstil är inte diskrimineringsgrunder. Borde de vara det? Vad talar för och emot?',
  tid: 'FN:s förklaring från 1948 är inte bindande. Gör den någon skillnad ändå – och hur?',
};

// A worked example before the first task (shown the first time a station is opened in a session; after that it goes straight on).
const INTRO = {
  vardag: `<p class="quote">"Alla människor är födda fria och lika i värde och rättigheter."<small>FN:s allmänna förklaring, artikel 1 (1948)</small></p>
    <h3>Så tänker du – ett exempel</h3>
    <p class="ex">"Skolan läser elevernas sms utan att fråga."</p>
    <ol class="steps"><li><b>Vad hindras eller kränks?</b> Någons meddelanden.</li><li><b>Vilken rättighet skyddar det?</b> Skydd för privatlivet (art. 12).</li></ol>
    <p>Nu du: dra kortet till rätt rättighet. Fastnar du – tryck på <b>Ledtråd</b>.</p>`,
  barn: `<h3>En regel att gå efter</h3>
    <p>Barnkonventionen handlar om det <b>alla barn behöver</b> för att leva, utvecklas, vara trygga och bli hörda – inte om allt som är trevligt.</p>
    <ol class="steps"><li>"Få mat och rent vatten" – alla barn behöver det. <b>Rättighet</b> (art. 24).</li><li>"Åka på semester utomlands" – trevligt, men inget alla behöver. <b>Önskan.</b></li></ol>
    <p>Nu du: svep åt höger för rättighet, åt vänster för önskan.</p>`,
  grans: `<h3>En idé: yttrandefriheten väger tungt – men inte allt</h3>
    <p>Åsikter, kritik, satir och granskning är skyddade, även när de är hårda. Gränsen går där andras skydd väger tyngre: hot, lögner som pekar ut någon, privata bilder och hat mot en folkgrupp.</p>
    <ol class="steps"><li>"Rektorn är dålig på sitt jobb." – kritik. <b>Yttrandefrihet.</b></li><li>"Rektorn har stulit pengar." (Det är inte sant.) – pekar ut en person som brottslig. <b>Kan vara förtal.</b></li></ol>
    <p>Gissa först: kommer vågen att tippa åt yttrandefrihet eller brott när du lagt alla sex? Se efter i slutet.</p>`,
  disk: `<h3>Två frågor, i den här ordningen</h3>
    <ol class="steps"><li><b>Varför?</b> Är skälet en av lagens sju grunder? Om inte är det inte diskriminering enligt lagen – men det kan ändå vara kränkande.</li><li><b>Hur?</b> Sämre behandlad öppet (direkt), en regel för alla som slår mot en grupp (indirekt), kränkande ord (trakasserier) eller en rimlig åtgärd som saknas (tillgänglighet).</li></ol>
    <p class="ex">Exempel: en butik säger nej till en kund i rullstol "för att hen tar för stor plats". Grund: <b>funktionsnedsättning</b>. Form: <b>direkt</b> – hen behandlas sämre än andra kunder.</p>`,
  tid: `<h3>Ett mönster som hjälper</h3>
    <p>Först kommer en idé (en förklaring), sedan avtal som länder lovar att följa (konventioner). Ett land ratificerar ett avtal, och först senare blir det ibland lag i landet.</p>
    <ol class="steps"><li>1989: FN antar barnkonventionen.</li><li>1990: Sverige ratificerar den.</li><li>2020: den blir svensk lag.</li></ol>
    <p>Nu du: tryck på händelserna i ordning, äldst först.</p>`,
};
const HINT = {
  vardag: 'Fråga dig: vad är det som hindras eller skyddas här – att säga något, tro, träffas, lära sig, vila, rösta, flytta, få en rättegång? En ruta som inte passar är nu nedtonad.',
  barn: 'Fråga dig: behöver alla barn det här för att leva, utvecklas, vara trygga eller bli hörda – eller är det bara trevligt att ha?',
  grans: 'Fråga dig: drabbar inlägget en bestämd person eller en folkgrupp – med hot, en lögn om ett brott, privata bilder eller hat? Eller är det en åsikt, kritik eller fakta?',
  disk1: 'Fråga dig: varför behandlas personen så? Är skälet kön, könsidentitet, etnisk tillhörighet, religion, funktionsnedsättning, sexuell läggning eller ålder – eller något annat?',
  disk2: 'Fråga dig: behandlas någon öppet sämre (direkt)? Gäller en regel alla men slår mot en grupp (indirekt)? Är det kränkande ord (trakasserier)? Saknas en rimlig åtgärd (tillgänglighet)?',
  tid: 'Leta efter vad som måste komma före: FN före FN:s förklaringar och konventioner, en konvention före att Sverige ratificerar den, och ratificering före att den blir svensk lag.',
};
const seen = new Set();
function intro(prefix, sid, then) {
  const box = $(prefix + '-intro');
  if (seen.has(sid)) { box.hidden = true; then(); return; }
  seen.add(sid); $(prefix + '-play').hidden = true; box.hidden = false;
  box.innerHTML = `<div class="card">${INTRO[sid]}</div><button class="primary" type="button">Börja</button>`;
  box.querySelector('button').onclick = () => { G.audio(); box.hidden = true; box.innerHTML = ''; $(prefix + '-play').hidden = false; then(); };
}
// a hint: a question to think with (Khan's "try with a hint"); it does not cost the star
function hint(prefix, text, extra) {
  const b = $(prefix + '-hint'); const t = $(prefix + '-hinttext');
  b.hidden = false; b.disabled = false; t.hidden = true; t.textContent = '';
  b.onclick = () => { b.disabled = true; t.hidden = false; t.textContent = typeof text === 'function' ? text() : text; sk('hint'); extra?.(); };
}
const hideHint = (prefix) => { $(prefix + '-hint').hidden = true; $(prefix + '-hinttext').hidden = true; };

// Mastery: a station is "klar" after a round with at least 80 % right on the first try.
const need = (n) => Math.ceil(n * 0.8);
const klar = G.store.get('klar', {});
function showKlar() {
  let k = 0;
  for (const id of ['vardag', 'barn', 'grans', 'disk', 'tid', 'quiz']) {
    const e = $('klar-' + id); if (klar[id]) k++;
    if (e) e.textContent = klar[id] ? '✓ Klar' : '';
  }
  $('progress').textContent = k ? `${k} av 6 stationer klara.` : 'En station är klar när du har minst 80 % rätt på första försöket.';
}
showKlar();

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

// A round: n items drawn from the bank; an item missed on the first try comes back once at the end.
// Only first tries count towards the stars.
function round(prefix, items, n) {
  const q = items.slice(0, n).map((item) => ({ item, review: false })); const marks = [];
  const r = { i: 0, got: 0, n, q, streak: 0, get cur() { return q[r.i]; },
    show() {
      const c = q[r.i]; $(prefix + '-count').textContent = c.review ? 'repetition' : `${r.i + 1}/${n}`;
      const d = $(prefix + '-dots'); d.innerHTML = '';
      for (let k = 0; k < n; k++) d.append(el('span', 'dot ' + (marks[k] === true ? 'ok' : marks[k] === false ? 'no' : k === r.i ? 'now' : ''), marks[k] === true ? '✓' : marks[k] === false ? '✗' : ''));
      if (r.streak >= 2) d.append(el('span', 'streak', `${r.streak} i rad`));
    },
    mark(ok) {
      const c = q[r.i]; if (c.review) return;
      marks[r.i] = ok; r.streak = ok ? r.streak + 1 : 0; if (ok) r.got++; else { q.push({ item: c.item, review: true }); if (prefix !== 'q') sk('hint'); }
      r.show();
    },
    next() { r.i++; return r.i < q.length; },
  };
  return r;
}
function playMode(prefix, playing) { $(prefix + '-play').hidden = !playing; $(prefix + '-done').innerHTML = ''; const i = $(prefix + '-intro'); if (i) i.hidden = true; }
function done(prefix, sid, r, extra) {
  $(prefix + '-play').hidden = true; $(prefix + '-count').textContent = '';
  const ok = r.got >= need(r.n); if (ok && !klar[sid]) { klar[sid] = true; G.store.set('klar', klar); } showKlar();
  const mastery = ok ? '<span class="mastery yes">✓ Stationen är klar.</span>'
    : `<span class="mastery">Klar vid ${need(r.n)} av ${r.n}. Det du missade kommer i nya varianter – kör igen.</span>`;
  const talk = TALK[sid] ? `<span class="think"><b>Diskutera:</b> ${TALK[sid]} Vad tycker du – och varför?</span>` : '';
  const text = (r.got === r.n ? 'rätt på första försöket – full pott!' : 'rätt på första försöket.') + mastery + `<span class="now">${NOW[sid]}</span>` + (extra || '') + talk;
  finish(sid, r.got, r.n, $(prefix + '-done'), text);
}

// Dragging with a finger or a mouse. zones: elements to drop on; swipe(dx): called when dropped elsewhere.
function draggable(card, zones, onDrop, swipe) {
  let s = null;
  const inside = (z, e) => { const b = z.getBoundingClientRect(); return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom; };
  const reset = () => { s = null; card.classList.remove('dragging'); card.style.transform = ''; zones.forEach((z) => z.classList.remove('over')); };
  card.onpointerdown = (e) => { if (card.classList.contains('locked')) return; s = { x: e.clientX, y: e.clientY }; card.setPointerCapture?.(e.pointerId); card.classList.add('dragging'); G.audio(); };
  card.onpointermove = (e) => {
    if (!s) return; const dx = e.clientX - s.x; const dy = e.clientY - s.y;
    card.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-12, Math.min(12, dx / 18))}deg)`;
    zones.forEach((z) => z.classList.toggle('over', inside(z, e)));
    if (swipe) card.dataset.lean = dx > 40 ? 'yes' : dx < -40 ? 'no' : '';
  };
  card.onpointerup = (e) => {
    if (!s) return; const dx = e.clientX - s.x; const z = zones.find((zz) => inside(zz, e)); reset(); card.dataset.lean = '';
    if (z) onDrop(z); else if (swipe) swipe(dx);
  };
  card.onpointercancel = () => { reset(); card.dataset.lean = ''; };
}

// ---------- Station 1: rights in everyday life ----------
function pickSituations(n) {
  const chosen = []; const rights = new Set();
  for (const s of shuffle(SITUATIONS)) {
    if (chosen.length >= n) break;
    const [, r, , alts = []] = s;
    if (!rights.has(r) && rights.size >= 4) continue;
    if (alts.some((a) => rights.has(a))) continue;
    if (chosen.some((c) => (c[3] || []).includes(r))) continue;
    chosen.push(s); rights.add(r);
  }
  const blocked = new Set(chosen.flatMap((c) => c[3] || []));
  for (const k of shuffle(Object.keys(RIGHTS))) { if (rights.size >= 4) break; if (!rights.has(k) && !blocked.has(k)) rights.add(k); }
  return { chosen, rights: shuffle([...rights]) };
}
function startVardag() {
  playMode('v', true);
  const { chosen, rights } = pickSituations(6); const r = round('v', chosen, chosen.length);
  const zones = $('v-zones'); zones.innerHTML = '';
  const buttons = rights.map((k) => { const b = el('button', 'zone', `<b>${RIGHTS[k].name}</b><small>${RIGHTS[k].art}</small>`); b.type = 'button'; b.dataset.k = k; zones.append(b); return b; });
  let open = false;
  const show = () => {
    const [text] = r.cur.item; r.show(); open = true;
    const card = $('v-card'); card.className = 'dragcard'; card.innerHTML = `<p>${esc(text)}</p><span class="hand" aria-hidden="true">dra mig ↓</span>`;
    buttons.forEach((b) => { b.classList.remove('right', 'wrong', 'dim'); b.disabled = false; });
    hint('v', HINT.vardag, () => { const w = shuffle(buttons.filter((b) => b.dataset.k !== r.cur.item[1])); if (w[0]) { w[0].classList.add('dim'); w[0].disabled = true; } });
    $('v-fb').textContent = ''; $('v-fb').className = 'feedback'; $('v-next').hidden = true;
  };
  const answer = (b) => {
    if (!open || b.disabled) return; open = false; hideHint('v');
    const [, right, why] = r.cur.item; const ok = b.dataset.k === right;
    const rb = buttons.find((x) => x.dataset.k === right); rb.classList.add('right'); if (!ok) b.classList.add('wrong');
    $('v-card').classList.add('locked', ok ? 'ok' : 'no');
    r.mark(ok);
    feedback($('v-fb'), ok, ok ? `✓ Rätt! ${esc(why)}` : `✗ Du valde <b>${RIGHTS[b.dataset.k].name}</b> – den handlar om ${RIGHT_WHAT[b.dataset.k]}. Här handlar det om <b>${RIGHTS[right].name}</b> (${RIGHTS[right].art}): ${esc(why)} Kortet kommer tillbaka senare.`);
    $('v-next').hidden = false; $('v-next').focus({ preventScroll: true });
  };
  buttons.forEach((b) => { b.onclick = () => answer(b); });
  draggable($('v-card'), buttons, answer);
  $('v-next').onclick = () => { if (r.next()) show(); else done('v', 'vardag', r); };
  intro('v', 'vardag', show);
}

// ---------- Station 2: barnkonventionen – a right or a wish ----------
function startBarn() {
  playMode('b', true);
  const r = round('b', shuffle(CRC), 7); let open = false;
  const card = $('b-card');
  const show = () => {
    r.show(); open = true; card.className = 'dragcard big'; card.dataset.lean = '';
    card.innerHTML = `<small>Jag har rätt att …</small><p>${esc(r.cur.item[0])}</p><span class="hand" aria-hidden="true">← svep →</span>`;
    $('b-fb').textContent = ''; $('b-fb').className = 'feedback'; $('b-next').hidden = true; $('b-yes').disabled = $('b-no').disabled = false;
    hint('b', HINT.barn);
  };
  const answer = (said) => {
    if (!open) return; open = false; hideHint('b');
    const [, truth, why] = r.cur.item; const ok = said === truth;
    card.classList.add('locked', ok ? 'ok' : 'no', truth ? 'went-yes' : 'went-no');
    $('b-yes').disabled = $('b-no').disabled = true;
    r.mark(ok);
    const label = truth ? 'en rättighet' : 'en önskan, inte en rättighet';
    feedback($('b-fb'), ok, ok ? `✓ Rätt – ${label}. ${esc(why)}` : `✗ Nej – det är ${label}. ${esc(why)}`);
    $('b-next').hidden = false;
  };
  $('b-yes').onclick = () => answer(true); $('b-no').onclick = () => answer(false);
  draggable(card, [], () => {}, (dx) => { if (Math.abs(dx) > 70) answer(dx > 0); });
  $('b-next').onclick = () => { if (r.next()) show(); else done('b', 'barn', r); };
  intro('b', 'barn', show);
}

// ---------- Station 3: where the line goes – the scale ----------
function startGrans() {
  playMode('g', true);
  const r = round('g', shuffle(POSTS), 6); let open = false; let tilt = 0;
  const card = $('g-card'); const ok = $('g-ok'); const crime = $('g-crime');
  $('g-ok-dish').innerHTML = ''; $('g-crime-dish').innerHTML = '';
  const setTilt = () => {
    const n = $('g-crime-dish').children.length - $('g-ok-dish').children.length; tilt = Math.max(-10, Math.min(10, n * 3));
    $('g-beam').setAttribute('transform', `rotate(${tilt} 200 14)`);
    ok.style.transform = `translateY(${-tilt * 1.6}px)`; crime.style.transform = `translateY(${tilt * 1.6}px)`;
  };
  setTilt();
  const show = () => {
    r.show(); open = true; card.className = 'dragcard post';
    card.innerHTML = `<div class="post-head"><span class="avatar" aria-hidden="true"></span><b>inlägg</b><span class="dotsmenu" aria-hidden="true">···</span></div><p>${esc(r.cur.item[0])}</p>`;
    [ok, crime].forEach((b) => b.classList.remove('right', 'wrong')); hint('g', HINT.grans);
    $('g-fb').textContent = ''; $('g-fb').className = 'feedback'; $('g-next').hidden = true;
  };
  const answer = (b) => {
    if (!open) return; open = false; hideHint('g');
    const [, safe, label, why] = r.cur.item; const right = safe ? ok : crime; const good = b === right;
    right.classList.add('right'); if (!good) b.classList.add('wrong');
    card.classList.add('locked', good ? 'ok' : 'no');
    if (!r.cur.review) { (safe ? $('g-ok-dish') : $('g-crime-dish')).append(el('span', 'chip', esc(label))); setTilt(); }
    r.mark(good);
    feedback($('g-fb'), good, good ? `✓ Rätt: <b>${esc(label)}</b>. ${esc(why)}` : `✗ Inte riktigt: <b>${esc(label)}</b>. ${esc(why)}`);
    $('g-next').hidden = false;
  };
  ok.onclick = () => answer(ok); crime.onclick = () => answer(crime);
  draggable(card, [ok, crime], answer);
  $('g-next').onclick = () => {
    if (r.next()) show();
    else {
      const a = $('g-ok-dish').children.length; const c = $('g-crime-dish').children.length;
      const side = a > c ? 'yttrandefrihet' : c > a ? 'brott' : 'ingen sida – den stod still';
      done('g', 'grans', r, `<span class="think"><b>Vågen:</b> ${a} inlägg skyddade, ${c} kunde vara brott – den tippade åt ${side}. Stämde din gissning? De flesta inlägg på nätet är åsikter, men det är de få andra som skadar mest.</span>`);
    }
  };
  intro('g', 'grans', show);
}

// ---------- Station 4: discrimination – ground, then form ----------
function startDisk() {
  playMode('d', true);
  const r = round('d', shuffle(CASES), 5); let step = 0; let missed = false; let marked = false;
  const tiles = $('d-tiles');
  const mark = (ok) => { if (!marked) { marked = true; r.mark(ok); } };
  const end = (ok, html) => { mark(ok); feedback($('d-fb'), ok, html); tiles.querySelectorAll('button').forEach((b) => { b.disabled = true; }); $('d-next').hidden = false; };
  const showForms = () => {
    step = 2; $('d-ask').innerHTML = '<b>Steg 2 av 2.</b> Vilken form av diskriminering är det?'; tiles.className = 'tiles forms'; tiles.innerHTML = '';
    const [, , form, why] = r.cur.item; hint('d', HINT.disk2);
    for (const [k, name, what] of FORMS) {
      const b = el('button', 'tile', `<b>${name}</b><small>${what}</small>`); b.type = 'button';
      b.onclick = () => {
        hideHint('d'); const good = k === form; tiles.querySelector(`[data-k="${form}"]`).classList.add('right'); if (!good) b.classList.add('wrong');
        end(good && !missed, good ? `✓ Rätt! ${esc(why)}` : `✗ Du valde ${name.toLowerCase()} – det betyder ${what}. Här är det <b>${FORMS.find((f) => f[0] === form)[1].toLowerCase()}</b>: ${esc(why)}`);
      };
      b.dataset.k = k; tiles.append(b);
    }
  };
  const show = () => {
    r.show(); step = 1; missed = false; marked = false;
    const [text] = r.cur.item; $('d-case').innerHTML = `<p>${esc(text)}</p>`;
    $('d-ask').innerHTML = '<b>Steg 1 av 2.</b> Har det med någon av lagens sju diskrimineringsgrunder att göra?';
    tiles.className = 'tiles grounds'; tiles.innerHTML = '';
    $('d-fb').textContent = ''; $('d-fb').className = 'feedback'; $('d-next').hidden = true; hint('d', HINT.disk1);
    const [, ground, , why] = r.cur.item;
    for (const [k, name] of GROUNDS) {
      const b = el('button', 'tile' + (k === 'ingen' ? ' none' : ''), `<b>${name}</b>`); b.type = 'button'; b.dataset.k = k;
      b.onclick = () => {
        if (step !== 1) return;
        hideHint('d'); const good = k === ground;
        if (!good) {
          tiles.querySelector(`[data-k="${ground}"]`).classList.add('right'); b.classList.add('wrong');
          const gname = GROUNDS.find((g) => g[0] === ground)[1];
          if (ground === 'ingen') { end(false, `✗ Inte riktigt – ingen av grunderna passar. ${esc(why)}`); return; }
          missed = true; mark(false); feedback($('d-fb'), false, `✗ Inte riktigt – grunden är <b>${gname.toLowerCase()}</b>. Prova steg 2.`);
          tiles.querySelectorAll('button').forEach((x) => { x.disabled = true; });
          setTimeout(showForms, 1400); return;
        }
        b.classList.add('right');
        if (ground === 'ingen') { end(true, `✓ Rätt! ${esc(why)}`); return; }
        feedback($('d-fb'), true, `✓ Rätt grund: <b>${name.toLowerCase()}</b>.`); setTimeout(showForms, 900);
      };
      tiles.append(b);
    }
  };
  $('d-next').onclick = () => { if (r.next()) show(); else done('d', 'disk', r); };
  intro('d', 'disk', show);
}

// ---------- Station 5: the timeline ----------
function startTid() {
  playMode('t', true);
  // four tasks of four events each, from different parts of the history
  const tasks = []; const pool = shuffle(EVENTS);
  for (let k = 0; k < 4; k++) tasks.push(shuffle(pool.length >= 4 ? pool.splice(0, 4) : shuffle(EVENTS).slice(0, 4)));
  const r = round('t', tasks, 4); let placed = [];
  const render = () => {
    const ev = r.cur.item; const slots = $('t-slots'); slots.innerHTML = '';
    for (let k = 0; k < 4; k++) {
      const li = el('li', 'slot'); const e = placed[k];
      if (e) { const b = el('button', 'event placed', `<span class="no">${k + 1}</span>${esc(e[1])}`); b.type = 'button'; b.setAttribute('aria-label', `Plats ${k + 1}: ${e[1]}. Tryck för att ta tillbaka.`); b.onclick = () => { placed = placed.filter((x) => x !== e); render(); }; li.append(b); }
      else li.append(el('span', 'empty', `${k + 1}. ${k === 0 ? 'äldst' : k === 3 ? 'nyast' : ''}`));
      slots.append(li);
    }
    const p = $('t-pool'); p.innerHTML = '';
    for (const e of ev) {
      if (placed.includes(e)) continue;
      const b = el('button', 'event', esc(e[1])); b.type = 'button'; b.onclick = () => { G.audio(); placed.push(e); render(); }; p.append(b);
    }
    $('t-check').hidden = placed.length < 4;
  };
  const show = () => { r.show(); placed = []; $('t-fb').textContent = ''; $('t-fb').className = 'feedback'; $('t-next').hidden = true; hint('t', HINT.tid); render(); };
  $('t-check').onclick = () => {
    const sorted = [...r.cur.item].sort((a, b) => a[0] - b[0]); const ok = placed.every((e, k) => e === sorted[k]);
    $('t-check').hidden = true; $('t-pool').innerHTML = ''; hideHint('t');
    const slots = $('t-slots'); slots.innerHTML = '';
    sorted.forEach((e, k) => {
      const mine = placed[k] === e;
      slots.append(el('li', 'slot shown ' + (mine ? 'ok' : 'no'), `<span class="year">${e[0]}</span><span><b>${esc(e[1])}</b><small> – ${esc(e[2])}</small></span><span class="mark" aria-label="${mine ? 'rätt plats' : 'fel plats'}">${mine ? '✓' : '✗'}</span>`));
    });
    r.mark(ok);
    feedback($('t-fb'), ok, ok ? '✓ Rätt ordning! Läs vad varje steg ledde till.' : '✗ Inte helt rätt. Här är rätt ordning med årtal – ✗ visar var din ordning skilde sig. Den här kommer tillbaka.');
    $('t-next').hidden = false;
  };
  $('t-next').onclick = () => { if (r.next()) show(); else done('t', 'tid', r); };
  intro('t', 'tid', show);
}

// ---------- The quiz, with an explanation also after a wrong answer ----------
function startQuiz() {
  playMode('q', true);
  const r = round('q', shuffle(BANK), 8);
  const show = () => {
    r.show(); const [q, ...rest] = r.cur.item; const answers = rest.slice(0, 4); const why = rest[4];
    $('q-text').textContent = q; $('q-fb').textContent = ''; $('q-fb').className = 'feedback'; $('q-next').hidden = true; let first = true;
    choices($('q-choices'), answers.map(esc),
      () => { r.mark(first); feedback($('q-fb'), true, `✓ Rätt! ${esc(why)}`); $('q-next').hidden = false; $('q-next').textContent = r.i < r.q.length - 1 ? 'Nästa fråga' : 'Se resultatet'; },
      () => { if (first) { first = false; } feedback($('q-fb'), false, `✗ Inte riktigt. Tänk så här: ${esc(why)} Välj ett annat svar.`); });
  };
  $('q-next').onclick = () => { if (r.next()) show(); else { $('q-choices').innerHTML = ''; done('q', 'quiz', r); } };
  show();
}
