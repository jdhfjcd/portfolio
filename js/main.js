document.documentElement.classList.add('js');

// 下にスクロールすると、メニューに白い背景をつける
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('on', scrollY > 60);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 見えたところから、ふわっと表示する
const targets = document.querySelectorAll('h2, .me, .card, .icons');
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in-view'); seen.unobserve(e.target); }
}), { threshold: 0.12 });
targets.forEach(el => { el.classList.add('fade'); seen.observe(el); });
