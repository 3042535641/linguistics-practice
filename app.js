'use strict';
const $=s=>document.querySelector(s), screenEl=$('#screen'), panel=$('#panel');
const url='https://3042535641.github.io/linguistics-practice/';
const paths={
 home:'M3 10 12 3l9 7v10H15v-6H9v6H3Z',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
 error:'M6 3h12a2 2 0 0 1 2 2v16H6a3 3 0 0 1 0-6h14M4 16V5a2 2 0 0 1 2-2m3 4 5 5m0-5-5 5',
 star:'m12 2 3.1 6.5 7 1-5 5 1.2 7L12 18l-6.3 3.5 1.2-7-5-5 7-1Z',
 qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v3h4v3M21 14v.2M15 21v.2',
 next:'M4 12h16m-6-6 6 6-6 6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3',
 tick:'m4 12 5 5L20 6',x:'m6 6 12 12M6 18 18 6',play:'m6 3 14 9-14 9Z',
 timer:'M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 14l3-4M9 2h6m-3 0v3m6 3 2-2',
 radio:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 judge:'m2 8 3 3 5-6m4 10 6 6m0-6-6 6M19 3 5 21',
 pen:'M4 16 17 3l4 4L8 20l-5 1Zm11-11 4 4M13 21h8',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 talk:'M21 11a9 8 0 0 1-10 8l-7 2 1-5a9 8 0 1 1 16-5ZM8 10h8m-8 4h5',
 sound:'M3 9v6m4-9v12m5-16v20m5-16v12m4-9v6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 reload:'M3 5v6h6M4 10a8.5 8.5 0 1 1 1 8',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.4',
 down:'m6 9 6 6 6-6',save:'M4 15v6h16v-6m-8-12v13m-5-5 5 5 5-5',
};
const ic=(n,s=19,solid=false)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${solid?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85"><path d="${paths[n]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const names={A:'导论与语音音系',B:'形态学',C:'句法学',D:'前四讲综合卷',E:'语义学',F:'语用学',G:'语言与社会',H:'语言与文化',I:'母语习得',J:'第二语言习得',N:'名词解释',S:'简答题'};
const titles=['Introduction & Phonology','Morphology','Syntax','Review · Units 1–4','Semantics','Pragmatics','Language & Society','Language & Culture','First Language Acquisition','Second Language Acquisition'];
const types=['单选','判断','填空','名词解释','简答'],task=['单项选择','判断正误','填空题','名词解释','简答题'],icons=['radio','judge','pen','book','talk'],weights=[1,1,2,3,8],nums=[25,26,5,5,3];
const note={B01:'原题措辞有误 · 记 multi-',B04:'按平台选 A，按定义选 C', 'D21.13':'平台填 prefix，术语为 cranberry morpheme','D21.17':'平台填 bound，按功能也可说 derivational','D21.19':'按完整术语填 phrase structure','G31.07':'平台填 channel，教材三变量用 tenor',I30:'作业判 T，教材区分阅读与书写困难',I09:'第一语言关键期，C 最精确','J11.07':'平台写 fossilization，本站兼收英式拼写',
 I08:'作业选 A，课件同一句列在 Stage 2',
 'I31.01':'平台拼写疑似漏字，规范英式拼写为 behaviourist',
 J07:'单选按平台选 A，判断题 J21 记 T',
 J10:'单选按平台选 A，判断题 J30 记 T'};
const variant={'J11.07':['fossilisation'],'F21.01':['contextualised'],'E26.06':['cotext'],'B16.05':['5'],'B16.10':['2']};
const by=Object.fromEntries(questions.map(q=>[q.id,q])),ids=questions.map(q=>q.id),base=ids.slice(0,370);
const isSound=id=>/^A01\.(0[89]|1\d)$|^A(0[5-9]|1[012]|2[2-7])$|^D(0[5-9]|1[0-3]|2[456])$|^D21\.(0[4-9]|1[012])$/.test(id);
const filters={all:base,sound:base.filter(isSound),note:Object.keys(note)};
for(const g in names)filters[g]=ids.filter(id=>id[0]===g);
types.forEach((t,i)=>filters['t'+i]=ids.filter(id=>by[id].t===t));
const type=q=>types.indexOf(q.t),subject=q=>type(q)>2,points=q=>weights[type(q)];
const captions={all:'作业原题顺刷',rand:'随机 10 题',note:'易混与勘误',sound:'语音与音系专项',wrong:'错题重练',star:'我的收藏',exam:'期末模拟考',results:'按题库筛选练习',...names};
task.forEach((v,i)=>captions['t'+i]=v+'专项');
const key='lingstudy-v1';
const empty=()=>({cn:false,history:{},stars:{},sessions:{},last:'all'});
let state=empty(),noSave=false,view='home',mode='',finder={group:'',kind:'',text:''},active,noticeTimer;
try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{noSave=true}
function toast(text){const el=$('#notice');el.textContent=text;el.className='display';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.className='',1350)}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{noSave=true;toast('浏览器未能保存进度，请勿关闭页面。')}}
const historyOf=k=>state.history[k];
const wrong=()=>ids.filter(k=>historyOf(k)&&!historyOf(k).ok),stars=()=>ids.filter(k=>state.stars[k]);
const shuffle=list=>{list=[...list];for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list};
const ratio=(a,b)=>b?Math.round(a/b*100)+'%':'—';
const button=(a,t,cls='',arg='',extra='')=>`<button type="button" class="${cls}" data-act="${a}" data-v="${esc(arg)}" ${extra}>${t}</button>`;
const ico=(a,n,label,arg='',extra='')=>button(a,ic(n,21),'icon',arg,`aria-label="${label}" title="${label}" ${extra}`);
const progress=(n,d)=>`<div class="meter"><i style="width:${d?n*100/d:0}%"></i></div>`;
const tag=s=>`<span class="tag">${s}</span>`;
function language(){return `<div class="language" role="group" aria-label="题目语言">${['纯英文','中英对照'].map((txt,i)=>button('lang',txt,state.cn===!!i?'sel':'',i,`aria-pressed="${state.cn===!!i}"`)).join('')}</div>`}
const brand=`<img src="mark.svg" alt="" width="35" height="35"> 语言学练习室`;
function heading(){
 const quiz=['play','report'].includes(view);document.body.className=quiz?'playing':'';
 $('#top').innerHTML=`<div class="frame bar">${quiz?button('home',ic('left')+'<span>练习首页</span>','back')+`<b class="quizname">${captions[mode]}</b>`+language():button('home',brand,'logo')+`<nav>${[['home','home','练习首页'],['find','list','全部题目'],['wrong','error','错题册'],['star','star','我的收藏']].map(([v,icon,label])=>button(v,ic(icon)+label+(v==='wrong'&&wrong().length?`<sup>${wrong().length}</sup>`:''),view===v?'current':'')).join('')}</nav>${button('qr',ic('qr')+'扫码练习','qrBtn')}`}</div>`;
}
function modal(html){panel.innerHTML=ico('close','x','关闭')+html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function close(){if(panel.open)panel.close()}
function mount(content,keep=false){heading();screenEl.innerHTML=content;if(!keep)window.scrollTo(0,0)}
const count=xs=>xs.filter(historyOf).length;
const foot=()=>`<footer><span>${noSave?'当前浏览器无法保存进度，请勿关闭页面。':'进度保存在本机浏览器，可导出到另一台设备。'}</span>${button('settings','进度与题库说明','textBtn')}</footer>`;
function home(){
 view='home';active=null;
 const total=count(base),ok=base.filter(i=>historyOf(i)?.ok).length,exam=state.sessions.exam,last=state.sessions[state.last],resume=last&&!last.finished;
 mount(`<div class="frame">
 <section class="overview">
 <div class="hero">
 <img class="owl" src="owl.svg" alt=""><div class="heroContent">
 <div class="eyebrow"><i></i>医学英语辅修　/　期末复习</div>
 <h1>语言学导论</h1>
 <div class="stat"><span>已练 <b>${total}</b> / 370 题</span><span>正确率 <b>${ratio(ok,total)}</b></span></div>
 ${progress(total,370)}
 <div class="actions">${button('go',ic('play',16,true)+(resume?'继续练习':'原题顺刷'),'sun',resume?state.last:'all')+button('new',ic('shuffle',17)+'随机 10 题','glass','rand')}</div>
 </div></div>
 <div class="examBox paper"><div class="spread"><h2>${ic('timer',25)}期末模拟考</h2><span class="score">100 分</span></div>
 <p>全卷 64 题，交卷后统一看解析</p>
 <div class="composition">${['单选','判断','填空','名词解释','简答'].map((s,i)=>`<div><strong>${nums[i]}</strong>${s}</div>`).join('')}</div>
 ${button('go',(exam&&!exam.finished?'继续模拟考':'开始模拟考')+ic('next'),'mainBtn wide','exam')}
 ${exam?.finished?button('report','查看上次成绩','textBtn examlink','exam'):''}</div>
 </section>
 ${resume?`<div class="resume paper">${ic('book')}<span>${captions[state.last]} · 第 ${last.i+1} / ${last.ids.length} 题</span>${button('go','继续上次练习 '+ic('right',15),'textBtn',state.last)}</div>`:''}
 <section><div class="spread sect"><h2>题型专项</h2>${button('note',ic('info',16)+'易混与勘误','textBtn')}</div>
 <div class="special">${types.map((v,i)=>button('go',`<i class="tile c${i}">${ic(icons[i],23)}</i><span><b>${task[i]}</b><small><em>${filters['t'+i].length} 题</em>${i>=3?' · 自评':''}</small></span>`,'paper topic','t'+i)).join('')}</div>
 </section>
 <section><div class="spread sect"><h2>按作业练习</h2>${button('go',ic('sound',16)+'语音音系专项','textBtn','sound')}</div>
 <div class="groups">${Object.keys(names).slice(0,10).map((k,i)=>{let n=count(filters[k]),tot=filters[k].length;return button('go',`<i class="letter c${[0,2,1,3,4,0,2,3,4,1][i]}">${k}</i><span class="groupname"><b>${names[k]}</b><small>${titles[i]}</small></span><span class="number">${n} / ${tot} 题${progress(n,tot)}</span>${ic('right',17)}`,'paper row',k)}).join('')}</div></section>
 <div class="spread more">${button('go','全部顺刷 '+ic('right',16),'textBtn','all')+button('find','查找题目 '+ic('search',16),'textBtn')}</div>
 ${foot()}</div>`);
}
function qr(){modal(`<h2>扫码练习</h2><img class="code" alt="网站二维码" src="./qr.png"><p>用手机或平板扫码打开题库。建议在系统浏览器中打开，添加到主屏幕，方便下次练习。</p><a class="url" href="${url}">${url}</a>${button('copy','复制网址','mainBtn wide')}`)}
function settings(){modal(`<h2>进度与题库说明</h2><p>370 个作业作答点按 A–J 编号，每个空单独练。所有作业答案均已核对批改页。I、J 两组按 12 月 23 日公布的答案更新，争议题见「易混与勘误」。另有 60 个名词、12 道自编简答练习，模拟分数仅供复习。</p><p>首页正确率按已练作业的最近一次表现计算。答对或自评满分后转入已订正。换设备时，先导出练习记录，再在另一台设备导入。合并时保留较新的作答及两边的收藏，不会同步未交卷的内容。导出文件含错答文本，请自行保管。</p><div class="actions">${button('export',ic('save')+'导出记录','mainBtn')+button('import','导入记录','lite')}</div><input id="upload" hidden type="file" accept=".json,application/json">`)}
let fixedTab=false;
const fixed=()=>ids.filter(k=>historyOf(k)?.ok&&historyOf(k).miss);
function mistake(k){
 const q=by[k],h=historyOf(k),opts=q.o?'<ol type="A">'+q.o.map(([en,cn],i)=>'<li>'+esc(q.t==='判断'?['T · True','F · False'][i]:en)+(state.cn?'　'+esc(cn):'')+'</li>').join('')+'</ol>':'';
 return `<details><summary>错过 ${h.miss||1} 次　·　回看错答与解析</summary>
 ${opts}<p class="red">上次错答　${esc(h.previous||'未作答')}</p>
 <p class="green">${subject(q)?'参考答案':'作业答案'}　${esc(q.a)}</p>
 ${note[k]?`<p class="red">${note[k]}</p>`:''}<p>${esc(q.w)}</p>${q.fix?`<p>改正句　${esc(q.fix)}</p>`:''}${k==='S01'?'<img class="tree" alt="参考句法树" src="tree.svg">':''}
 ${button('redo','单独重做这题 '+ic('next',16),'textBtn',k)}</details>`
}
function filtered(){
 const source=view==='star'?stars():view==='wrong'?(fixedTab?fixed():wrong()):ids,kw=finder.text.trim().toLowerCase();
 return source.filter(k=>(!finder.group||k[0]===finder.group)&&(!finder.kind||by[k].t===finder.kind)&&[k,by[k].e,by[k].z,...(by[k].o||[]).flat()].join(' ').toLowerCase().includes(kw))
}
function listView(v,reset=true){
 if(reset)fixedTab=false;if(reset)finder={group:'',kind:'',text:''};
 view=v;active=null;
 const select=(key,obj,label)=>`<select id="${key}" aria-label="${label}"><option value="">${label}</option>${Object.entries(obj).map(([k,t])=>`<option value="${k}" ${finder[key]===k?'selected':''}>${t}</option>`).join('')}</select>`;
 mount(`<div class="frame library"><div class="spread sect"><h2>${{find:'全部题目',wrong:'错题册',star:'我的收藏'}[view]}</h2>${language()}</div>
 ${v==='wrong'?`<div class="wrongtabs">${button('wrongtab','待复习 '+wrong().length,!fixedTab?'sel':'','0')+button('wrongtab','已订正 '+fixed().length,fixedTab?'sel':'','1')}</div>`:''}
 <div class="filter"><label>${ic('search')}<input id="query" type="search" placeholder="搜索题号、英文或中文" value="${esc(finder.text)}"></label>
 ${select('group',Object.fromEntries(Object.entries(names).map(([k,t])=>[k,k+'  '+t])),'所有分组')+select('kind',Object.fromEntries(types.map(t=>[t,t])),'所有题型')}</div>
 <div id="found"></div>${foot()}</div>`);results()
}
function results(){
 const keys=filtered();
 $('#found').innerHTML=`<div class="spread resultbar"><b>共 ${keys.length} 题</b>${keys.length?button('batch','练习筛选结果 '+ic('next',17),'textBtn'):''}</div>`+(keys.length?keys.map(k=>{
 let q=by[k],h=historyOf(k);
 const rowButton=button('single',`<div class="qline">${tag(k)}${q.t} · ${names[k[0]]} ${state.stars[k]?ic('star',16,true):''} ${h?`<span class="${h.ok?'green':'red'}">${h.ok?'已掌握':'待复习'}</span>`:''}</div><strong lang="en">${esc(q.e)}</strong>${state.cn?`<small>${esc(q.z)}</small>`:''}`,'paper questionRow',k);return view==='wrong'?`<article class="paper wrongitem">${rowButton}${mistake(k)}</article>`:rowButton
 }).join(''):`<div class="empty paper">${ic(view==='star'?'star':'book',35)}<h3>${!finder.group&&!finder.kind&&!finder.text?(view==='star'?'还没有收藏，练习时轻点星标即可收藏。':fixedTab?'订正后，题目会出现在这里。':'当前没有错题，去练一组吧。'):'没有符合条件的题目，试试其他关键词。'}</h3>${button('home','回到练习首页','lite')}</div>`)
}

const norm=s=>String(s).normalize('NFKC').toLowerCase().trim().replace(/[‐‑‒–—]/g,'-').replace(/\s+/g,' ').replace(/[.。]$/,'').replace(/\s*-\s*/g,'-');
function matches(q,val){return [q.a,...(variant[q.id]||[])].some(a=>norm(a)===norm(val))}
const keyEdition='2026-12-23';
const replacedKeys={I08:'B',J07:'D',J10:'C','I31.01':'旧版认可的规范拼写（未保留原输入）'};
function reconcile(record){
 if(record.keyEdition===keyEdition)return;
 for(const [id,old] of Object.entries(replacedKeys)){
  for(const s of Object.values(record.sessions||{})){
   if(s.grades?.[id]!=null)s.grades[id]=matches(by[id],s.ans[id]||'')?points(by[id]):0;
  }
  const h=record.history[id];
  if(!h)continue;
  if(h.ok){h.ok=false;h.previous=old;h.miss=(h.miss||0)+1}
  else if(matches(by[id],h.previous||''))h.ok=true;
 }
 record.keyEdition=keyEdition;
}
reconcile(state);
function examSet(){
 const pool=i=>filters['t'+i].filter(k=>!['D21.13','B04','I30','G31.07','B01','D21.17','I08','I31.01','J07','J10'].includes(k));
 return nums.flatMap((n,i)=>{
  let src=pool(i);
  if(i===4)return ['S01',...shuffle(src.slice(1)).slice(0,2)];
  if(i>1)return shuffle(src).slice(0,n);
  const first='ABCDEFGHIJ'.split('').map(g=>shuffle(src.filter(k=>k[0]===g))[0]).filter(Boolean);
  return shuffle(first.concat(shuffle(src.filter(k=>!first.includes(k))).slice(0,n-first.length)))
 })
}
function begin(k,force=false,list=null,at=0){
 close();mode=k;
 let s=state.sessions[k];
 if(!s||s.finished||force){
  let seq=list||(k==='exam'?examSet():k==='rand'?shuffle(base).slice(0,10):filters[k]);
  if(!seq?.length)return home();
  s=state.sessions[k]={ids:seq,i:at,ans:{},grades:{},done:{},finished:false,ink:[],start:Date.now()};
 }
 if(k!=='exam')state.last=k;
 active=s;save();play()
}
function confirmExam(){
 modal(`<h2>期末模拟考</h2><p>按卷面比例随机抽题，选择、判断和填空共 61 分。另有 5 道名词解释、3 道简答，包含一道句法树，交卷后对照参考答案自评 39 分。</p><p>交卷前可以修改作答，题卡可随时跳转。练习没有限时，离开后可继续。已排除主要争议题。</p>${button('new','开始答题 '+ic('next'),'mainBtn wide','exam')}`)
}
const current=()=>by[active.ids[active.i]];
const locked=k=>active.finished||!!active.done[k];
const answered=k=>!!active.ans[k]?.trim()||k==='S01'&&active.ink?.length>0;
const scanned=k=>active.grades[k]!=null;
const completed=k=>mode==='exam'&&!active.finished?answered(k):scanned(k);
function remember(k,v){
 const prev=historyOf(k)||{},ok=v===points(by[k]),missed=scanned(k)&&active.grades[k]<points(by[k]);
 active.grades[k]=v;
 state.history[k]={...prev,ok,date:Date.now(),miss:(prev.miss||0)+(!ok&&!missed?1:0)};
 if(!ok)state.history[k].previous=(active.ans[k]||((k==='S01'&&active.ink.length)?'绘图未得满分':'未作答')).slice(0,1300);
}
function grade(k){const q=by[k];if(!subject(q))remember(k,matches(q,active.ans[k]||'')?points(q):0)}
function sheet(){
 modal(`<h2>答题卡</h2><p>${active.ids.filter(completed).length} / ${active.ids.length} 题　${mode==='exam'&&!active.finished?'已填答案用绿色标记':'绿色为答对，橙色为待复习'}</p><div class="cells">${active.ids.map((k,i)=>button('jump',i+1,(i===active.i?'here ':'')+(scanned(k)?(active.grades[k]===points(by[k])?'pass':'miss'):answered(k)?'pass':''),i,`aria-label="第 ${i+1} 题"`)).join('')}</div>`+(mode==='exam'&&!active.finished?button('submit','交卷','mainBtn wide'):!active.finished?button('restart','重新开始本组','lite wide'):button('report','查看成绩','mainBtn wide',mode)));
 const here=$('.here');if(here)here.scrollIntoView({block:'nearest'})
}
function selfGrade(q){
 let mark=active.grades[q.id],n=points(q);
 return `<div class="self"><b>对照参考答案自评</b><p>${n===3?'定义准确 2 分，例子贴切 1 分。':q.check.map(t=>esc(t)).join(' · ')+'。每点 2 分。'}（练习评分建议）</p>
 <div class="grades">${Array.from({length:n+1},(_,i)=>button('grade',i,mark===i?'active':'',i,`aria-label="自评 ${i} 分"`)).join('')}</div></div>`
}
function feedback(q){
 const v=active.grades[q.id],ok=v===points(q),sub=subject(q);
 const label=sub?'参考答案':(note[q.id]?'作业答案':'正确答案');
 const answer=q.t==='判断'?(q.a==='T'?'True · 正确':'False · 错误'):q.a;
 return `<section class="feedback ${!ok&&!sub?'incorrect':''}" id="feedback"><div class="spread">
 <b>${sub?(v==null?'待自评':`自评 ${v} / ${points(q)} 分`):(ok?'回答正确':answered(q.id)?(note[q.id]?'与作业答案不同':'回答有误'):'未作答')}</b><small>${sub?'自评练习':'按作业批改页'}</small></div>
 ${note[q.id]?`<div class="attention">${ic('info',17)}${note[q.id]}</div>`:''}
 <div class="answer">${label}　<strong lang="en">${esc(answer)}</strong></div>
 ${q.fix?`<p class="corrected">改正原句<br><span lang="en">${esc(q.fix)}</span></p>`:''}
 ${q.id==='S01'?'<img class="tree" src="tree.svg" alt="句法树。S 分 NP 和 VP，VP 分 V 和 PP，PP 分 P 和 NP。">':''}
 <h4>解析</h4><p>${esc(q.w)}</p>
 ${sub?selfGrade(q):''}</section>`
}
function field(q){
 const k=q.id,val=active.ans[k]||'',lock=locked(k);
 if(q.o)return `<div class="choices ${q.t==='判断'?'judge':''}">${q.o.map(([a,b],i)=>{
  const code=(q.t==='单选'?'ABCD':'TF')[i],pick=val===code,good=q.a===code;
  return button('pick',`<span class="letterOpt">${code}</span><span class="words"><span lang="en">${esc(a)}</span>${state.cn?`<small>${esc(b)}</small>`:''}</span>${lock&&good?ic('tick'):lock&&pick?ic('x'):pick?ic('tick'):''}`,'choice '+(lock?(good?'ok':pick?'bad':''):pick?'checked':''),code,`aria-pressed="${pick}" ${lock?'disabled':''}`)
 }).join('')}</div>`;
 const attrs=`id="answer" aria-label="填写答案" autocomplete="off" autocapitalize="off" spellcheck="false" autocorrect="off" ${lock?'readonly':''}`;
 if(subject(q))return (k==='S01'?`<p class="minor">可在下方画树，或用括号写出层次。</p><canvas id="draw" width="960" height="570" aria-label="画树草稿区" class="${lock?'locked':''}"></canvas>${lock?'':button('undo','撤销一笔','textBtn')}`:'')+`<textarea ${attrs} placeholder="用英语作答，或先在纸上默写…">${esc(val)}</textarea>`;
 return `<input ${attrs} value="${esc(val)}" enterkeyhint="done" type="text" lang="en" placeholder="填入英文答案"><p class="minor">忽略大小写和首尾空格，解析保留作业拼写。</p>`;
}
function play(keep=false){
 view='play';let q=current(),k=q.id,s=active,n=s.ids.length,idx=s.i,exam=mode==='exam',lock=locked(k),end=idx===n-1,limit=s.finished,mark=scanned(k),sub=subject(q);
 let main,side='';
 if(!lock&&!exam){
  main=button('check',sub?'看参考答案':'提交答案','mainBtn','',!sub&&!answered(k)?'disabled':'');
  if(!sub)side=button('reveal','直接看解析','textBtn');
 }else if(exam&&!limit){
  main=end?button('submit','交卷','mainBtn'):button('next','下一题 '+ic('right',17),'mainBtn');
  if(!end)side=button('submit','交卷','textBtn');
 }else{
  const pending=s.ids.filter(i=>!scanned(i)).length;
  main=button('next',end?pending?'继续未完成题':'查看结果':'下一题 '+ic('right',17),'mainBtn','',sub&&!mark?'disabled':'');
  if(limit&&!end)side=button('report','查看成绩','textBtn',mode)
 }
 const focus=q.t==='名词解释'?`<p class="minor">Define the following term and give an example.</p>`:'';
 mount(`<div class="desk"><div class="spread crumb"><span>${captions[mode]}　<b>${idx+1}</b> / ${n}</span>${button('sheet',ic('grid',16)+'答题卡','textBtn')}</div>
 ${progress(idx+1,n)}
 <article class="paper quiz">
 <div class="spread"><div class="qline">${tag(task[type(q)])} ${k}　${exam?points(q)+' 分':names[k[0]]} ${'IJ'.includes(k[0])?' · 已核对批改页':''}</div>${button('favorite',ic('star',24,!!state.stars[k]),'icon favorite '+(state.stars[k]?'fav':''),k,`aria-label="收藏此题" aria-pressed="${!!state.stars[k]}"`)}</div>
 ${focus}<h2 class="prompt" lang="en">${esc(q.e)}</h2>
 ${state.cn?`<p class="translation">${esc(q.z)}</p>`:''}
 ${field(q)}
 ${lock?feedback(q):''}
 <div class="controls">${button('prev',ic('left',17)+'上一题','lite','',''+(!idx?'disabled':''))}${side}${main}</div>
 </article><div class="spread after"><small>${limit?'试卷回顾':exam?'交卷前可改答案':sub?'主观题按要点自评':'作答后显示解析'}</small>
 ${limit?button('report','返回成绩','textBtn',mode):!exam&&!lock?button('next','先跳过 '+ic('right',15),'textBtn'):''}</div></div>`,keep);
 if(k==='S01')drawing(lock);save()
}
function drawing(lock){
 const canvas=$('#draw'),ctx=canvas.getContext('2d');
 ctx.strokeStyle='#153f3a';ctx.lineCap='round';ctx.lineWidth=3;ctx.lineJoin='round';
 function stroke(pts){ctx.beginPath();for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.stroke()}
 active.ink.forEach(stroke);if(lock)return;
 let line;
 function add(e){const b=canvas.getBoundingClientRect();return [Math.round((e.clientX-b.left)*960/b.width),Math.round((e.clientY-b.top)*570/b.height)]}
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);line=[add(e)];active.ink.push(line)};
 canvas.onpointermove=e=>{if(line&&e.isPrimary){line.push(add(e));stroke(line.slice(-2))}};
 canvas.onlostpointercapture=()=>{line=null;save()};
}
function finish(){
 const s=active,exam=mode==='exam',pending=s.ids.filter(k=>exam?!answered(k):!scanned(k)).length;
 modal(`<h2>确认${exam?'交卷':'结束练习'}？</h2><p>${pending?'还有 '+pending+' 题未作答。':'所有题都已填写。'}${exam?'交卷后客观题自动计分，名词解释与简答题可逐一自评。交卷后无法修改原答。':'之后可查看解析。'}</p><div class="actions">${button('close','继续作答','lite')+button('finish','确认交卷','mainBtn')}</div>`)
}
function showReport(){
 view='report';let s=active,exam=mode==='exam',bad=s.ids.filter(k=>scanned(k)&&s.grades[k]<points(by[k])),need=s.ids.filter(k=>!scanned(k)),obj=s.ids.filter(k=>!subject(by[k])),sub=s.ids.filter(k=>subject(by[k]));
 const sum=list=>list.reduce((a,k)=>a+(s.grades[k]||0),0);
 const correct=s.ids.length-bad.length-need.length;
 mount(`<div class="desk"><section class="paper quiz report"><h2>${captions[mode]} · ${need.length?'待自评':'已完成'}</h2>
 <div class="grade">${exam?sum(s.ids):correct}<small> / ${exam?'100 分':s.ids.length+' 题答对'}</small></div>
 <p>${exam?`客观题 ${sum(obj)} / 61 分　主观题 ${sum(sub)} / 39 分`:`本轮掌握率 ${ratio(correct,s.ids.length)}　待复习 ${bad.length} 题`}</p>
 ${need.length?`<p class="minor">还有 ${need.length} 道主观题未评分，当前为已评得分。</p>`:''}
 <div class="actions">${need.length?button('jump','去自评 '+ic('next'),'mainBtn',s.ids.indexOf(need[0])):button('home','回到首页','mainBtn')}
 ${bad.length?button('retry','重练错题 '+bad.length,'lite'):''}${button('restart',exam?'再考一次':'再练一遍','textBtn')}</div>
 <h3>点题号看解析</h3><p class="minor">绿色为已掌握，橙色为待复习，灰色为待自评。</p>
 <div class="cells">${s.ids.map((k,i)=>button('jump',i+1,need.includes(k)?'':bad.includes(k)?'miss':'pass',i)).join('')}</div></section></div>`)
}
function reveal(direct=false){
 const q=current(),k=q.id;if(locked(k)||mode==='exam')return;
 if(direct)active.ans[k]='';
 if(!subject(q)&&!direct&&!answered(k))return;
 active.done[k]=true;grade(k);play(true);
 requestAnimationFrame(()=>{if($('#feedback'))$('#feedback').scrollIntoView({block:'nearest',behavior:'smooth'})})
}
function jump(i){if(i<0||i>=active.ids.length)return;close();active.i=i;play()}
function next(){
 if(active.i+1<active.ids.length)return jump(active.i+1);
 if(mode==='exam'&&!active.finished)return finish();
 let i=active.ids.findIndex(k=>!scanned(k));
 if(i>=0){toast('已回到尚未完成的题目');return jump(i)}
 active.finished=true;save();showReport()
}

function backup(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:key,keyEdition,history:state.history,stars:state.stars})],{type:'application/json'}));a.download='语言学练习记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function restore(file){
 if(!file)return;
 try{
  if(file.size>1e6)throw Error();
  let data=JSON.parse(await file.text());if(data.app!==key||!data.history||!data.stars)throw Error();
  reconcile({history:data.history,keyEdition:data.keyEdition});
  for(const id of ids){
   const v=data.history[id];
   if(v&&typeof v.ok==='boolean'&&Number.isSafeInteger(v.date)&&v.date>(historyOf(id)?.date||0))state.history[id]={ok:v.ok,date:v.date,miss:Math.max(historyOf(id)?.miss||0,Number.isSafeInteger(v.miss)?v.miss:0),previous:String(v.previous||'').slice(0,1300)};
   if(data.stars[id]===true)state.stars[id]=true;
  }
  save();close();home();toast('已合并练习记录及收藏')
 }catch{toast('请使用本站导出的练习记录文件')}
}
function flip(v){
 state.cn=v==='1';save();
 if(view==='play'){
  const before=$('.prompt').getBoundingClientRect().top;
  play(true);
  if(before<0)window.scrollBy(0,$('.prompt').getBoundingClientRect().top-before)
 }else if(view==='report')showReport();
 else listView(view,false)
}
const handlers={
 home,find:()=>listView('find'),star:()=>listView('star'),wrong:()=>listView('wrong'),
 wrongtab:v=>{fixedTab=v==='1';listView('wrong',false)},redo:k=>begin('results',true,[k]),qr,settings,close,export:backup,import:()=>$('#upload').click(),
 copy:async()=>{try{await navigator.clipboard.writeText(url);close();toast('网址已复制')}catch{let r=document.createRange();r.selectNodeContents($('.url'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);panel.querySelector('button.wide').textContent='长按网址可复制'}},
 lang:flip,go:k=>k==='exam'&&(!state.sessions.exam||state.sessions.exam.finished)?confirmExam():begin(k),
 new:k=>begin(k,true),note:()=>begin('note'),batch:()=>begin('results',true,filtered()),single:k=>{const keys=filtered();begin('results',true,keys,keys.indexOf(k))},
 favorite:k=>{state.stars[k]=!state.stars[k];save();$('.favorite').classList.toggle('fav',state.stars[k]);$('.favorite').setAttribute('aria-pressed',String(state.stars[k]));$('.favorite').innerHTML=ic('star',24,state.stars[k]);toast(state.stars[k]?'已收藏':'已取消收藏')},
 pick:v=>{let k=current().id;if(locked(k))return;active.ans[k]=v;play(true)},
 prev:()=>jump(active.i-1),next,jump:v=>jump(+v),sheet,undo:()=>{active.ink.pop();play(true)},
 check:()=>reveal(),reveal:()=>reveal(true),grade:v=>{remember(current().id,+v);play(true);$('.controls').scrollIntoView({block:'nearest'})},
 submit:finish,finish:()=>{close();for(const k of active.ids){grade(k);active.done[k]=true}active.finished=true;save();showReport()},
 report:k=>{close();mode=k;active=state.sessions[k];showReport()},
 retry:()=>begin('results',true,active.ids.filter(k=>scanned(k)&&active.grades[k]!==points(by[k]))),
 restart:()=>{if(active.finished){if(mode==='exam')confirmExam();else begin(mode,true,mode==='results'?active.ids:null);return}
  modal(`<h2>重新开始这组练习？</h2><p>仅重新计本轮成绩，保留已练记录、错题和收藏。</p><div class="actions">${button('close','取消','lite')+button('reset','重新开始','mainBtn')}</div>`)},
 reset:()=>begin(mode,true,mode==='results'?active.ids:null)
};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(b&&!b.disabled)handlers[b.dataset.act]?.(b.dataset.v)});
document.addEventListener('input',e=>{
 let el=e.target;
 if(el.id==='answer'){active.ans[current().id]=el.value;let btn=$('[data-act=check]');if(btn&&!subject(current()))btn.disabled=!el.value.trim();save()}
 if(el.id==='query'){finder.text=el.value;results()}
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='upload')restore(el.files[0]);
 if(['kind','group'].includes(el.id)){finder[el.id]=el.value;results()}
});
document.addEventListener('keydown',e=>{
 if(view!=='play'||panel.open||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target.id==='answer'&&!e.target.readOnly){if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();mode==='exam'?next():reveal()}return}
 let q=current(),val=e.key.toUpperCase();
 if(q.o&&!locked(q.id)&&(type(q)?['T','F']:['A','B','C','D']).includes(val))handlers.pick(val);
 if(e.key==='ArrowLeft')handlers.prev();
 if(e.key==='ArrowRight'&&(!locked(q.id)||scanned(q.id)))next();
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(mode!=='exam'&&!locked(q.id))reveal();else if(!locked(q.id)||scanned(q.id))next()}
});
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX>=0){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
home();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
