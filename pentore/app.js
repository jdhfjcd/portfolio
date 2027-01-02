const EX=[
 {"id":"goblet_squat","n":"ゴブレットスクワット","p":"leg","s":3,"r":[8,12],"u":"回","rest":90,"kg":6,"c":["背中を丸めない","膝はつま先と同じ向き"],"eq":["dumbbell"]},
 {"id":"arnold_press","n":"アーノルドプレス","p":"arm","s":3,"r":[8,12],"u":"回","rest":90,"kg":2,"c":["腰を反らせない","肩がすくむ重さは避ける"],"eq":["dumbbell","bench"]},
 {"id":"renegade_row","n":"レネゲードロウ","p":"back","s":3,"r":[6,10],"u":"回","rest":90,"kg":4,"c":["腰を左右に振らない","足幅を広げると安定する"],"eq":["dumbbell"]},
 {"id":"farmers_walk","n":"ファーマーズウォーク","p":"core","s":3,"r":[20,40],"u":"秒","rest":60,"kg":8,"c":["肩をすくめない","体を横に倒さない"],"eq":["dumbbell"]},
 {"id":"dumbbell_fly","n":"フラットダンベルフライ","p":"chest","s":3,"r":[10,12],"u":"回","rest":60,"kg":2,"c":["肘を伸ばし切らない","深く下ろしすぎない"],"eq":["dumbbell","bench"]},
 {"id":"bent_over_row","n":"ベントオーバーロウ","p":"back","s":3,"r":[8,12],"u":"回","rest":90,"kg":6,"c":["背中を丸めない","反動で引かない"],"eq":["dumbbell"]},
 {"id":"dumbbell_uppercut","n":"ダンベルアッパーカット","p":"arm","s":3,"r":[10,15],"u":"回","rest":60,"kg":2,"c":["重くしない","腰を反らせない"],"eq":["dumbbell"]},
 {"id":"stiff_leg_deadlift","n":"トゥーアーム・スティフレッグデッドリフト","p":"leg","s":3,"r":[8,12],"u":"回","rest":90,"kg":6,"c":["背中を丸めない","下ろしすぎない"],"eq":["dumbbell"]},
 {"id":"dumbbell_kickback","n":"ダンベルキックバック","p":"arm","s":3,"r":[10,15],"u":"回","rest":60,"kg":2,"c":["肘の位置を動かさない"],"eq":["dumbbell","bench"]},
 {"id":"dumbbell_bench_press","n":"ダンベルベンチプレス","p":"chest","s":3,"r":[8,12],"u":"回","rest":90,"kg":6,"c":["肩甲骨を寄せて下げる","手首を反らせない"],"eq":["dumbbell","bench"]},
 {"id":"dumbbell_shoulder_press","n":"ダンベルショルダープレス","p":"arm","s":3,"r":[8,12],"u":"回","rest":90,"kg":4,"c":["腰を反らせない","肋骨を締める"],"eq":["dumbbell"]},
 {"id":"cross_body_hammer_curl","n":"クロスボディハンマーカール","p":"arm","s":3,"r":[10,12],"u":"回","rest":60,"kg":4,"c":["肘を動かさない","反動を使わない"],"eq":["dumbbell"]},
 {"id":"dumbbell_upright_row","n":"ダンベルアップライトロウ","p":"arm","s":3,"r":[10,12],"u":"回","rest":60,"kg":4,"c":["肩に痛みが出たら中止・軽くする"],"eq":["dumbbell"]},
 {"id":"bench_step_up","n":"ステップアップ","p":"leg","s":3,"r":[8,10],"u":"回","rest":90,"kg":4,"c":["後ろ足で蹴らない","膝を内側に入れない"],"eq":["dumbbell"]},
 {"id":"spider_curl","n":"ダンベルスパイダーカール","p":"arm","s":3,"r":[10,12],"u":"回","rest":60,"kg":2,"c":["肘を前に出さない"],"eq":["dumbbell","bench"]},
 {"id":"dumbbell_scaption","n":"ダンベルスキャプション","p":"arm","s":3,"r":[10,15],"u":"回","rest":60,"kg":2,"c":["軽い重量で","肩をすくめない"],"eq":["dumbbell"]},
 {"id":"bent_arm_pullover","n":"ベントアーム・ダンベルプルオーバー","p":"back","s":3,"r":[8,12],"u":"回","rest":90,"kg":4,"c":["肘の角度を保つ","腰を反らせすぎない"],"eq":["dumbbell","bench"]},
 {"id":"dumbbell_lunge","n":"ダンベルランジ","p":"leg","s":3,"r":[8,10],"u":"回","rest":90,"kg":4,"c":["膝を内側に入れない"],"eq":["dumbbell"]},
 {"id":"single_leg_deadlift","n":"ワンレッグ・ダンベルデッドリフト","p":"leg","s":3,"r":[6,10],"u":"回","rest":90,"kg":4,"c":["骨盤を水平に保つ","最初は支えを使う"],"eq":["dumbbell"]},
 {"id":"single_dumbbell_front_raise","n":"シングルダンベル・ショルダーレイズ","p":"arm","s":3,"r":[10,12],"u":"回","rest":60,"kg":4,"c":["反動を使わない","腰を反らせない"],"eq":["dumbbell"]},
 {"id":"dumbbell_calf_raise","n":"ダンベルカーフレイズ","p":"leg","s":3,"r":[12,18],"u":"回","rest":45,"kg":6,"c":["反動を使わない","支えに掴まる"],"eq":["dumbbell"]},
 {"id":"bench_dip","n":"ウエイトベンチ・トライセップディップ","p":"arm","s":3,"r":[8,12],"u":"回","rest":90,"kg":null,"c":["肩をすくめない","深く沈みすぎない"],"eq":["bench"]},
 {"id":"bench_glute_bridge","n":"グルートブリッジ","p":"leg","s":3,"r":[12,15],"u":"回","rest":60,"kg":null,"c":["腰を反らせすぎない","お尻を締めて上げる"],"eq":["bench"]}
];
// EX：アプリの種目データ（assets/data/exercises.json）から、自動メニューに出る種目だけを写したもの
{
const $=i=>document.getElementById(i), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img=m=>`img/penta-${m}.webp`;

// ---- 体の絵（塗る場所だけオレンジ） ----
const AREA={full:'chest sh arm abs leg',chest:'chest',back:'lat',leg:'leg',arm:'sh arm',core:'abs'};
function body(k){
 const on=AREA[k].split(' '),c=a=>on.includes(a)?'#F97316':'#CBD5E1';
 return `<svg class="bodymap" viewBox="0 0 64 112" aria-hidden="true"><g fill="#CBD5E1"><circle cx="32" cy="10" r="8.5"/><rect x="28" y="16" width="8" height="8"/><rect x="21" y="23" width="22" height="42" rx="8"/><rect x="22" y="60" width="9" height="48" rx="4.5"/><rect x="33" y="60" width="9" height="48" rx="4.5"/><rect x="10" y="26" width="8" height="40" rx="4"/><rect x="46" y="26" width="8" height="40" rx="4"/></g>
 <circle cx="17" cy="29" r="6.5" fill="${c('sh')}"/><circle cx="47" cy="29" r="6.5" fill="${c('sh')}"/><rect x="10" y="36" width="8" height="14" rx="4" fill="${c('arm')}"/><rect x="46" y="36" width="8" height="14" rx="4" fill="${c('arm')}"/>
 ${k==='back'?`<path d="M22 27h20l-3 24q-7 6-14 0z" fill="${c('lat')}"/>`:`<path d="M22 28q5-4 9.300 0v10q-7 3-9.300-2zM42 28q-5-4-9.300 0v10q7 3 9.300-2z" fill="${c('chest')}"/><rect x="25" y="42" width="14" height="19" rx="5" fill="${c('abs')}"/>`}
 <rect x="22" y="64" width="9" height="21" rx="4.500" fill="${c('leg')}"/><rect x="33" y="64" width="9" height="21" rx="4.500" fill="${c('leg')}"/></svg>`;
}

// ---- メニューの選び方（アプリの menu_generator.dart と同じ手順。器具はダンベルとベンチ、1回20分） ----
const FOCUS=[['full','全身','全身トレ'],['chest','胸','胸トレ'],['back','背中','背中トレ'],['leg','脚','脚トレ'],['arm','肩・腕','肩・腕トレ'],['core','姿勢改善','姿勢トレ']];
const ALL=['chest','back','leg','arm','core'];
const PRI={full:['leg','chest','back','arm','core'],chest:['chest'],back:['back'],leg:['leg'],arm:['arm'],core:['core','back']};
const FILL={full:[],chest:['arm'],back:['core'],leg:['core'],arm:['chest'],core:[]};
const t0=new Date(), seed=Date.UTC(t0.getFullYear(),t0.getMonth(),t0.getDate())/864e5;
const hash=s=>{let h=0x811c9dc5;for(const c of s)h=Math.imul(h^c.charCodeAt(0),0x01000193)>>>0;return h};
const mix=ps=>{const q=ps.map(p=>EX.filter(e=>e.p===p).sort((a,b)=>hash(seed+':'+a.id)-hash(seed+':'+b.id))),o=[];for(let i=0;q.some(x=>i<x.length);i++)for(const x of q)if(x[i])o.push(x[i]);return o};
function plan(f,short){
 const rest=ALL.filter(p=>!PRI[f].includes(p)&&!FILL[f].includes(p)),out=[];let total=0;
 for(const e of [...mix(PRI[f]),...mix(FILL[f]),...mix(rest)]){
  if(out.length>=(short?3:6))break;
  const s=short?2:e.s,r=short?Math.min(120,Math.max(30,Math.round(e.rest*.6/5)*5)):e.rest,sec=s*(e.u==='秒'?e.r[1]:e.r[1]*3)+(s-1)*r+45;
  if(out.length>=2&&total+sec>(short?10:20)*60*1.1)continue;
  out.push({...e,s,rest:r});total+=sec;
 }
 const m=Math.ceil(total/60);
 return {ex:out,label:`${out.length}種目・${m<=5?m:Math.round(m/5)*5}分`};
}

// ---- ぺん太の反応（アプリの penta_reactions.dart から） ----
const HAPPY=[['jump','praise','えへへ、くすぐったい！'],['squash','encourage','ぷにっ'],['wiggle','praise','なになに？'],['jump','encourage','いっしょにがんばろ！'],['spin','praise','くるっと1回転！'],['squash','praise','ハチマキ、似合ってる？']];
const TEASED=[['wiggle','pressure','ちょっと〜！'],['squash','pressure','つつきすぎ！'],['wiggle','encourage','もう、照れるなぁ']];
const ANGRY=[['shake','pressure','触るな！'],['shake','pressure','こら〜！'],['shake','pressure','鍛えるのは指じゃないぞ！']];
const MOVE={jump:[{transform:'none'},{transform:'translateY(-22%)'},{transform:'scale(1.1,.9)'},{transform:'none'}],squash:[{transform:'none'},{transform:'scale(1.16,.84)'},{transform:'none'}],wiggle:[0,9,-7,4,0].map(d=>({transform:`rotate(${d}deg)`})),spin:[{transform:'rotateY(0)'},{transform:'rotateY(360deg)'}],shake:[0,7,-6,5,-4,2,0].map(d=>({transform:`translateX(${d}%)`}))};
let taps=0,rs=t0.getMilliseconds(),calmer;
function poke(btn,say,mood,line){
 taps++;rs++;const pool=taps<=2?HAPPY:taps<=4?TEASED:ANGRY,[m,f,t]=taps>=10?['squash','tired','もう…つかれた…']:pool[rs%pool.length],i=btn.querySelector('img');
 i.src=img(f);say.textContent=t;if(!calm)i.animate(MOVE[m],{duration:700,easing:'ease-out'});
 clearTimeout(calmer);calmer=setTimeout(()=>{taps=0;if(i.isConnected){i.src=img(mood);say.textContent=line}},2600);
}
$('heroPenta').onclick=()=>poke($('heroPenta'),$('heroSay'),'encourage','ぼくをつついてみて！');

// ---- 紙吹雪（結果画面と、工夫2） ----
function party(box){
 if(calm)return;
 const c=document.createElement('div'),w=box.clientWidth,h=box.clientHeight;c.className='conf';c.setAttribute('aria-hidden','true');
 c.innerHTML='<i></i>'.repeat(56);box.append(c);
 [...c.children].forEach((e,i)=>{const a=Math.random()*Math.PI*2,d=.25+Math.random()*.55,x=Math.cos(a)*w*d,y=Math.sin(a)*h*d*.6,t=Math.random()*720;
  e.style.background=['#fff','#12355B','#FFF7E8','#FACC4B','#D6EAF8'][i%5];
  e.animate([{transform:'translate(0,0) scale(.3)',opacity:1},{transform:`translate(${x}px,${y}px) rotate(${t}deg)`,opacity:1,offset:.35},{transform:`translate(${x*1.1}px,${y+h*.45}px) rotate(${t*2}deg)`,opacity:0}],{duration:1800+Math.random()*1000,easing:'cubic-bezier(.15,.7,.4,1)'})});
 setTimeout(()=>c.remove(),2900);
}
$('cheer').onclick=()=>{const b=$('party');if(innerWidth<821)b.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});party(b)};
new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){o.disconnect();party($('party'))}},{threshold:.5}).observe($('party'));

// ---- 体験版アプリ ----
const PARTS=['胸','肩','腹','脚'],OF={chest:0,arm:1,back:1,core:2,leg:3};
const need=s=>5*(s+1);
function prog(c){let s=0;while(c>=need(s)){c-=need(s);s++}return{s,c,need:need(s),left:need(s)-c,fill:Math.floor(c/need(s)*5)}}
let st;
const reset=()=>st={cnt:[4,3,1,2],done:false,tab:'home',f:'chest',short:false,set:0,rpe:null,rest:0};
reset();
const main=()=>({full:PARTS.map((_,i)=>i).sort((a,b)=>prog(st.cnt[a]).left-prog(st.cnt[b]).left)[0]}[st.f]??OF[st.f]);
const gauge=(n,c='')=>`<div class="seg ${c}">${[0,1,2,3,4].map(i=>`<i${i<n?' class="on"':''}></i>`).join('')}</div>`;
const says=(t,m)=>`<div class="says"><img src="${img(m)}" alt=""><p>${t}</p></div>`;
let timer;
const V={
 home(){const p=prog(st.cnt[0]),line=st.done?'ナイストレーニング！明日の筋肉が喜んでる':'今日は胸の日。いっしょに強くなろう！',mood=st.done?'praise':'encourage';
  return `<div class="scroll"><div class="stage"><span class="ice a"></span><span class="ice b"></span><span class="floor"></span><p class="bub" id="say">${line}</p><button type="button" class="penta" id="penta" data-m="${mood}" aria-label="ぺん太をつつく"><img src="${img(mood)}" alt=""></button><span class="nextp"><b>？</b>次の姿</span></div>
  <div class="row"><b class="h17">あと${p.left}回で胸が進化！</b><span class="or">${p.c}/${p.need}回</span></div>${gauge(p.fill)}
  <div class="parts">${PARTS.map((n,i)=>{const q=prog(st.cnt[i]);return `<div class="cd${i?'':' hot'}"><b>${n}</b><small>あと${q.left}回</small><span class="pb"><i style="width:${q.c/q.need*100}%"></i></span></div>`}).join('')}</div>
  <div class="cd quest"><div><small>今日のクエスト</small><b class="h17">胸トレ 20分</b></div><span class="tag">進化まで +1</span></div>
  <div class="week"><b>今週 ${st.done?2:1}/3日</b>${[...'月火水木金土日'].map((d,i)=>{const ok=i===0||(i===2&&st.done);return `<span class="${i===2?'now':''}"><small>${d}</small><i class="${ok?'on':''}">${ok?'✓':''}</i></span>`}).join('')}</div></div>
  <div class="foot"><button type="button" class="btn" data-go="train">トレーニングをはじめる</button></div>`},
 train(){const p=plan(st.f,st.short);
  return `<div class="scroll"><div class="modes" aria-hidden="true"><b>部位</b><span>種目</span><span>マイメニュー</span></div><b class="h22">どこを鍛える？</b>
  <div class="focus">${FOCUS.map(([k,n])=>`<button type="button" data-f="${k}" aria-pressed="${k===st.f}">${k==='chest'?'<em>おすすめ</em>':''}${body(k)}${n}</button>`).join('')}</div>
  <div class="cd prev"><div class="row"><b class="h17">${FOCUS.find(x=>x[0]===st.f)[2]}</b><span class="or">${p.label}</span></div><ol>${p.ex.map(e=>`<li>${body(e.p)}<span>${e.n}</span><small>${e.s}セット×${e.r.join('〜')}${e.u}${e.kg?`・${e.kg}kg`:''}</small></li>`).join('')}</ol><button type="button" class="chk" id="short" aria-pressed="${st.short}"><i></i>今日は短めにする</button></div></div>
  <div class="foot"><button type="button" class="btn" id="start">スタート</button></div>`},
 run(){const p=plan(st.f,st.short),e=p.ex[0];
  return `<div class="fill"><div class="runbar"><button type="button" data-go="train" aria-label="やめる">×</button><span class="pb"><i style="width:${st.set/e.s*100}%"></i></span><b>種目 1/1</b></div><b class="h22 ctr">${e.n}</b>
  <div class="demo">${body(e.p)}<small>オレンジが鍛えるところ</small></div><p class="mut ctr">${e.c.join('／')}</p><p class="num">${e.r[1]}<small>${e.u}</small></p><p class="mut ctr">セット ${st.set+1}/${e.s}${e.kg?`・${e.kg}kg`:''}</p><div class="dots">${Array.from({length:e.s},(_,i)=>`<i class="${i<=st.set?'on':''}"></i>`).join('')}</div>
  <button type="button" class="btn" id="setdone">セット完了</button></div>`},
 rest(){const e=plan(st.f,st.short).ex[0],r=st.rest;
  return `<div class="fill"><div class="resttop"><div class="ring" style="--p:${Math.min(1,r/e.rest)*360}deg"><b id="clock">${String(Math.floor(r/60)).padStart(2,'0')}:${String(r%60).padStart(2,'0')}</b></div><div><b class="h22">休憩中</b><p>つぎ：${e.n} ${st.set+1}セット目</p></div></div><img class="bigp" src="${img('rest')}" alt="">
  <p class="h17 ctr">${['','水飲んで、深呼吸','いいペース！フォームもきれい'][st.set]||'呼吸を整えよう。キミならいける'}</p><div class="pair"><button type="button" class="btn navy" id="plus">+30秒</button><button type="button" class="btn sub" id="skip">スキップ</button></div></div>`},
 rpe(){return `<div class="fill">${says('おつかれさま！<br>今日はどうだった？','praise')}<b class="h22">きつさは？</b><p class="mut">次回のメニューの重さ・回数に反映するよ</p><div class="rpe">${[['😌','余裕'],['🙂','ちょうどいい'],['😵','きつい']].map(([a,b],i)=>`<button type="button" data-r="${i}" aria-pressed="${st.rpe===i}"><i>${a}</i>${b}</button>`).join('')}</div><button type="button" class="btn end" id="save"${st.rpe===null?' disabled':''}>記録する</button></div>`},
 result(){const i=main(),a=prog(st.cnt[i]),ev=st.evo;
  return `<div class="fill res"><small>Result</small><b class="exc">Excellent!!</b><img class="bigp" src="${img('praise')}" alt=""><div class="tiles"><span><small>時間</small>${st.time}</span><span><small>${PARTS[i]}トレ</small>+1回</span><span><small>スタンプ</small>${st.first?'獲得':'獲得済み'}</span></div><p class="h22 ctr">${ev?`${PARTS[i]}が進化した！`:`あと${a.left}回で${PARTS[i]}が進化！`}</p>${gauge(ev?5:a.fill,'w')}<button type="button" class="btn white" data-go="home">つづける</button></div>`},
 cal(){const d=[];for(let i=0;i<5;i++)d.push('');for(let n=1;n<=31;n++)d.push(n);
  const fire=[1,4,6,8,18,...(st.done?[20]:[])];
  return `<div class="scroll"><b class="streak">🔥 連続5週</b><b class="h17">2027年1月</b><div class="cal">${[...'日月火水木金土'].map(w=>`<small>${w}</small>`).join('')}${d.map(n=>n?`<span${n===20?' class="now"':''}><b>${n}</b>${fire.includes(n)?'🔥':n>=11&&n<=17?'🧊':n<20?'<i>✓</i>':''}</span>`:'<span></span>').join('')}</div>
  <div class="cd pad"><div class="row"><b class="h17">🛡️ 連続週数の目標</b><span class="or">5/12週</span></div><span class="pb big"><i style="width:42%"></i></span><p class="mut">お休みの週があっても、1週だけなら🧊フリーズが自動で守るよ</p></div>
  <div class="cd pad"><div class="row"><b class="h17">今週</b><span class="or">${st.done?2:1}/3日</span></div><div class="row"><b class="h17">目標達成</b><span class="or">4週中3週（75%）</span></div></div></div>`},
};
const IC={cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',train:'<path d="M3 9v6M6.500 6v12M17.500 6v12M21 9v6M6.500 12h11"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',chart:'<path d="M6 20v-8M12 20V5M18 20v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
$('tabs').innerHTML=[['cal','カレンダー'],['train','トレーニング'],['home','ホーム'],['chart','チャート'],['menu','メニュー']].map(([k,n])=>`<button type="button" data-t="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>${n}</button>`).join('');
const TIP={home:'ぺん太をつついたり、下のオレンジのボタンを押したりしてみてください。',train:'今日のおすすめは、もう選ばれています。「スタート」を押すだけで始まります。',run:'体験版では、最初の1種目だけを行います。1セット終わったら「セット完了」を押します。',rest:'セットの間は、休憩時間を自動で計ります。待たずに「スキップ」もできます。',rpe:'きつさを1つ選びます。次回の重さや回数に反映されます。',result:'鍛えた部位のゲージが進みました。「つづける」でホームに戻ります。',cal:'続いた週数と、目標を守れた週の割合を、分けて見せています。'};
function snack(t){const s=$('snack');s.textContent=t;s.classList.add('on');clearTimeout(snack.t);snack.t=setTimeout(()=>s.classList.remove('on'),3000)}
function go(v){
 clearInterval(timer);st.tab=v;const box=$('view'),full=['run','rest','rpe','result'].includes(v);
 box.innerHTML=V[v]();box.className='view v-'+v;$('tabs').hidden=full;$('tip').textContent=TIP[v];
 $('tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.t===v?'page':'false'));
 if(v==='result')party(box);
 if(v==='rest')timer=setInterval(()=>{if(--st.rest<=0)go('run');else{const e=plan(st.f,st.short).ex[0],r=st.rest;$('clock').textContent=String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0');box.querySelector('.ring').style.setProperty('--p',Math.min(1,r/e.rest)*360+'deg')}},1000);
}
function redraw(sel){const s=$('view').querySelector('.scroll')?.scrollTop||0;go(st.tab);const n=$('view').querySelector('.scroll');if(n)n.scrollTop=s;$('view').querySelector(sel)?.focus({preventScroll:true})}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;V[b.dataset.t]?go(b.dataset.t):snack('体験版では、この画面は省いています')};
$('view').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='penta')return poke(b,$('say'),b.dataset.m,V.home().match(/id="say">(.*?)</)[1]);
 if(b.dataset.f){st.f=b.dataset.f;return redraw(`[data-f=${st.f}]`)}
 if(b.id==='short'){st.short=!st.short;return redraw('#short')}
 if(b.id==='start'){st.set=0;st.rpe=null;st.t=Date.now();return go('run')}
 if(b.id==='setdone'){const x=plan(st.f,st.short).ex[0];st.set++;if(st.set>=x.s){const t=Math.floor((Date.now()-st.t)/1000);st.time=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');return go('rpe')};st.rest=x.rest;return go('rest')}
 if(b.id==='skip')return go('run');
 if(b.id==='plus'){st.rest+=30;return redraw('#plus')}
 if(b.dataset.r){st.rpe=+b.dataset.r;return redraw(`[data-r="${st.rpe}"]`)}
 if(b.id==='save'){const i=main(),s=prog(st.cnt[i]).s;st.cnt[i]++;st.evo=prog(st.cnt[i]).s>s;st.first=!st.done;st.done=true;return go('result')}
 if(b.dataset.go){if(b.dataset.go==='train'&&st.tab==='home')st.f='chest';go(b.dataset.go)}
};
$('again').onclick=()=>{reset();go('home')};
const fit=()=>{$('app').style.zoom=Math.min(1,$('app').parentElement.clientWidth/406)};addEventListener('resize',fit);fit();go('home');

// ---- 工夫6：通知の圧（アプリの reminder_lines.dart から） ----
const TONE=[['やさしめ','ねえねえ、今日いっしょにやる日だよ。ちょっとだけでいいから、かまって？','おはよう。昨日の分、今日いっしょにやろう','welcome-back'],['ふつう','ねえ、今ヒマ？ ヒマだよね？ ぼくとトレーニングしよ！','おはよう！ 昨日の分、今日やろ？ ぼく、もう着替えたよ','encourage'],['つよめ','通知、消そうとしたでしょ。消す前に1セットやろ？','おはよう！！ 起きた？ 起きたよね？ 昨日の分、今日いっしょにやろ！','pressure']];
const tone=i=>{const t=TONE[i];$('tone').innerHTML=TONE.map((x,k)=>`<button type="button" aria-pressed="${k===i}">${x[0]}</button>`).join('');$('notes').innerHTML=[['やる日の19:00',t[1]],['やらなかった次の日の8:00',t[2]]].map(([a,b])=>`<div class="noti"><img src="img/icon.png" alt=""><div><small>ぺん太・${a}</small><p>${b}</p></div></div>`).join('');$('toneP').src=img(t[3]);$('tone').querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{tone(k);$('tone').children[k].focus()})};tone(1);

// ---- 工夫7：ひざの角度で数える（曲げて110度を下回り、伸ばして155度を超えたら1回） ----
let cnt=0,down=false;
function squat(){
 const a=+$('knee').value,h=(180-a)/2*Math.PI/180,L=46,fx=100,fy=176,kx=fx+Math.sin(h)*L,ky=fy-Math.cos(h)*L,hx=kx-Math.sin(h)*L*1.0,hy=ky-Math.cos(h)*L,lean=h*.55,sx=hx+Math.sin(lean)*52,sy=hy-Math.cos(lean)*52;
 if(a<110)down=true;else if(a>155&&down){down=false;cnt++}
 $('pose').innerHTML=`<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M${fx-4} ${fy}h20M${fx} ${fy}L${kx} ${ky}L${hx} ${hy}L${sx} ${sy}M${sx} ${sy}l26 14"/></g><circle cx="${sx+Math.sin(lean)*20}" cy="${sy-20}" r="13" fill="#fff"/><g fill="#F97316"><circle cx="${fx}" cy="${fy}" r="6"/><circle cx="${kx}" cy="${ky}" r="8"/><circle cx="${hx}" cy="${hy}" r="6"/><circle cx="${sx}" cy="${sy}" r="6"/></g><text x="${kx+14}" y="${ky+6}" fill="#fff" font-size="17" font-weight="700">${a}°</text>`;
 $('cnt').textContent=cnt;$('hint').textContent=down?'曲がった。伸ばすと1回':cnt?'1回！ もう一度しゃがむ':'左に動かして、しゃがむ';
}
$('knee').oninput=squat;squat();

// ---- 工夫9：持っている器具でできる種目数（必須の器具だけで数える） ----
const own=new Set(['d']);
function equip(){const d=own.has('d'),b=own.has('b');$('eqn').textContent=5+(d?18:0)+(b?3:0)+(d&&b?8:0);$('press').textContent=d?(b?'できる（立っても、座ってもOK）':'できる（立った形で）'):'ダンベルが必要';$('fly').textContent=d&&b?'できる':'ダンベルとベンチが必要';document.querySelectorAll('#eq button').forEach(x=>x.setAttribute('aria-pressed',own.has(x.dataset.e)))}
$('eq').onclick=e=>{const k=e.target.closest('button')?.dataset.e;if(!k)return;own.has(k)?own.delete(k):own.add(k);equip()};equip();
}
