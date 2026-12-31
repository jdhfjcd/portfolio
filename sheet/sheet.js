{
/* 本物のスプレッドシートから書き出した画面を、見るだけの状態で表示する */
const $=id=>document.getElementById(id), grid=$('grid'), tabs=$('tabs'), META=Object.fromEntries(TABS.map(t=>[t[0],t])), wait={};
const load=k=>wait[k]??=new Promise((ok,ng)=>{const s=document.createElement('script');s.src=`tabs/${k}.js`;s.onload=()=>{const c=document.createElement('style');c.textContent=REAL[k].css;document.head.append(c);ok(REAL[k].html)};s.onerror=()=>{delete wait[k];ng()};document.head.append(s)});
const colNo=c=>[...c].reduce((n,x)=>n*26+x.charCodeAt(0)-64,0);
const cell=(box,a)=>{const[,c,r]=a.match(/([A-Z]+)(\d+)/);let x=0;for(const d of box.querySelector('tbody').rows[r-1].cells){if(d.tagName==='TH')continue;x+=d.colSpan;if(x>=colNo(c))return d}};
/* 本物と同じ行・列を固定する */
function freeze(k){
 const[,,fr,fc]=META[k],t=grid.querySelector('table'),rows=[...t.tBodies[0].rows].slice(0,fr); let y=t.tHead.offsetHeight;
 rows.forEach((r,i)=>{for(const d of r.cells){d.style.position='sticky';d.style.top=y+'px';d.style.zIndex=d.tagName==='TH'?5:d.textContent?4:3}y+=r.offsetHeight;if(i===fr-1)r.classList.add('fz')});
 if(fc)for(const r of t.rows){let x=46;for(let i=1;i<=fc&&r.cells[i];i++){const d=r.cells[i];d.style.position='sticky';d.style.left=x+'px';d.style.zIndex=d.style.top||d.tagName==='TH'?6:2;x+=d.offsetWidth}}
 return y;
}
let now='';
async function open(k,cells=[]){
 now=k; tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===k));
 const b=tabs.querySelector(`[data-t="${k}"]`);tabs.scrollLeft=b.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2;
 let h;try{h=await load(k)}catch{if(now===k)grid.textContent='読み込めませんでした。もう一度タブを押してください。';return}
 if(now!==k)return;
 grid.innerHTML=h;grid.scrollTo(0,0);const top=freeze(k),els=cells.map(a=>cell(grid,a));
 if(!els.length)return;
 els.forEach(e=>e.classList.add('hit'));
 const g=grid.getBoundingClientRect(),f=els[0].getBoundingClientRect(),l=els[els.length-1].getBoundingClientRect();
 grid.scrollLeft=Math.max(0,l.right-g.right+30);
 if(l.bottom>g.bottom-20)grid.scrollTop=f.top-g.top-top-60;
}
tabs.innerHTML=TABS.map(([k,t])=>`<button type="button" role="tab" data-t="${k}"${/^s\d$/.test(k)?' class="sep"':''}>${t}</button>`).join('');
tabs.onclick=e=>{const b=e.target.closest('button');if(b){open(b.dataset.t);press(-1);$('ans').innerHTML=REST}};
const REST=$('ans').innerHTML;
const QS=[
 ['12月の目標、届いた？','goal',['M5','M6','M7'],'あと6件','目標22件に対して、実績は16件。達成率は72.73%です。'],
 ['成約が多い集客は？','nom',['A11','H11'],'メンターの紹介','2026年の成約は53件。すべての集客方法の中で一番多い結果です。'],
 ['チームで差はある？','team',['B40','C40','D40','E40'],'Team4が26件で先頭','10〜12月の成約数です。一番少ないTeam3は7件。どの集客方法で差がついたかも、下の行でわかります。'],
 ['お手本にしたい人は？','rank',['A4','G4'],'汐見紬さん','説明会に来た34人から、成約は33件。成約率は97.06%で一番高い結果です。'],
 ['次に連絡する人は？','fol',['A5','F5'],'まずは真壁結斗さん','説明会から57日たっています。返事待ちは9人。2週間以上たった人は、赤い行で知らせます。']
];
$('qs').innerHTML=QS.map((q,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${q[0]}</button>`).join('');
const press=i=>document.querySelectorAll('#qs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
$('qs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,q=QS[i];press(i);$('ans').innerHTML=`<strong>${q[3]}</strong><p>${q[4]}</p>`;open(q[1],q[2])};
open('goal');
/* 説明用の切り抜き：同じ本物の画面から、必要な行だけ */
document.querySelectorAll('[data-cut]').forEach(async e=>{
 const[k,...rs]=e.dataset.cut.split(' ');e.innerHTML=await load(k);
 const t=e.querySelector('table'),keep=new Set(rs.flatMap(r=>{const[a,b=a]=r.split('-').map(Number);return Array.from({length:b-a+1},(_,i)=>a+i-1)}));
 [...t.tBodies[0].rows].forEach((r,i)=>{if(!keep.has(i))r.remove()});
});
}
