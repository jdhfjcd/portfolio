// 最初の画面：キャラクターの「困りごと」が、順番に「答え」へ変わる
const tiles = [...document.querySelectorAll('.tile')];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const answer = i => tiles.forEach((t, k) => t.classList.toggle('ok', k === i));
let turn = -1, held = false;

if (calm) {
  tiles.forEach(t => t.classList.add('ok'));
} else {
  setInterval(() => { if (!held && !document.hidden) { turn = (turn + 1) % tiles.length; answer(turn); } }, 2400);
  tiles.forEach((t, i) => {
    for (const e of ['mouseenter', 'focus']) t.addEventListener(e, () => { held = true; turn = i; answer(i); });
    for (const e of ['mouseleave', 'blur']) t.addEventListener(e, () => { held = false; });
  });
}
