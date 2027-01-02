// 工夫2と工夫4の「触ってためす」。判定の決まりは、アプリのコードと同じ
// （congestion_service.dart / location_check.dart / functions/aggregate.js）
{
const $ = i => document.getElementById(i);
const LV = [['😆','ガラガラ','待ちなし'],['🙂','空いてる','約5分'],['😐','ちょい混み','約10分'],['😣','混んでる','約15分'],['🔥','激混み','20分以上']];
const FRESH = 20, MIN_PAST = 3, NEAR_KM = 1, COOL = 10; // 分・件・km・分
const live = (k, ago, n) => `<b>${LV[k][0]} ${LV[k][1]}</b><strong>${LV[k][2]}</strong><small>${ago ? ago + '分前' : 'たった今'}・${n}人が報告</small>`;
const none = '<b>混み具合</b><strong>--</strong><small>最近の報告なし</small>';

// ---- 工夫2：情報の確かさで、見せ方を変える ----
function show2() {
  const ago = +$('ago').value, past = +$('past').value;
  const k = ago <= FRESH ? 0 : past >= MIN_PAST ? 1 : 2;
  $('agoV').textContent = ago ? ago + '分前' : 'たった今';
  $('pastV').textContent = past ? past + '件' : 'なし';
  $('st2').className = 'st ' + ['', 'trend', 'none'][k];
  $('st2').innerHTML = [live(2, ago, 2), `<b>いつもこの時間は ${LV[1][0]} ${LV[1][1]}</b><strong>${LV[1][2]}</strong><small>今の報告なし・過去${past}件の報告から</small>`, none][k];
  $('why2').textContent = ['20分以内の報告があるので、「今」の情報として見せます。', '報告から20分を過ぎました。「今」とは言わず、いつもの傾向に切り替えます。', '過去の報告も3件に届きません。「空いてるかも」とは言わず、わからないと伝えます。'][k];
  $('pick2').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === k));
}
$('ago').oninput = $('past').oninput = show2;
$('pick2').onclick = e => { const b = e.target.closest('button'); if (b) { [$('ago').value, $('past').value] = b.dataset.v.split(','); show2(); } };
show2();

// ---- 工夫4：送る前に確かめる ----
let now, reports, last, mine, busy = 0;
const km = () => +$('dist').value / 10;
function start4() { clearTimeout(busy); busy = 0; now = 0; last = null; mine = 0; reports = [{ u: 'a', k: 1, t: -3 }, { u: 'b', k: 1, t: -6 }]; say('スタンプを押すと、ここに結果が出ます'); hit(); draw4(); }
function sum() { // 20分以内・同じ人は最新の1件・古いほど軽く
  const m = new Map();
  for (const r of reports) if (now - r.t <= FRESH && (!m.has(r.u) || r.t > m.get(r.u).t)) m.set(r.u, r);
  if (!m.size) return null;
  let s = 0, w = 0, t = -99;
  for (const r of m.values()) { const x = 1 - .5 * (now - r.t) / FRESH; s += r.k * x; w += x; t = Math.max(t, r.t); }
  return { k: Math.round(s / w), n: m.size, ago: now - t };
}
const say = t => { $('snk4').textContent = t; };
const hit = r => $('rule4').querySelectorAll('li').forEach(l => l.classList.toggle('hit', l.dataset.r === r));
function draw4() {
  const r = sum(), d = km();
  $('st4').className = 'st' + (r ? '' : ' none'); $('st4').innerHTML = r ? live(r.k, r.ago, r.n) : none;
  $('distV').textContent = (d < 1 ? d * 1000 + 'm' : d.toFixed(1) + 'km') + '離れたところ';
  $('me4').setAttribute('transform', `translate(${76 + d * 57} 75)`);
  $('log4').textContent = mine ? `自分が送った報告は${mine}回。でも、数えるのは最新の1件だけ。` : 'ほかの2人が「空いてる」と報告しています。';
}
$('stamps4').innerHTML = [4, 3, 2, 1, 0].map(k => `<button type="button" data-k="${k}"><i>${LV[k][0]}</i>${LV[k][1]}</button>`).join('');
$('stamps4').onclick = e => {
  const b = e.target.closest('button'); if (!b || busy) return;
  if (last !== null && now - last < COOL) { say(`同じ学食への報告は10分に1回までです（あと${COOL - (now - last)}分）`); return hit('cool'); }
  const k = +b.dataset.k; hit(); say('現在地を確認しています…');
  busy = setTimeout(() => {
    busy = 0;
    if (km() > NEAR_KM) { say(`キャンパスの近く（1km以内）にいるときだけ報告できます（今は約${km().toFixed(1)}km離れています）`); return hit('far'); }
    reports.push({ u: 'me', k, t: now }); last = now; mine++; draw4(); say(LV[k][0] + ' 報告ありがとう！すぐに反映されます'); if (mine > 1) hit('one');
  }, 700);
};
$('dist').oninput = draw4;
$('wait4').onclick = () => { if (busy) return; now += 5; draw4(); hit(); say('5分たちました'); };
$('reset4').onclick = () => { $('dist').value = 52; start4(); };
start4();
}
