/* Notable and Statistics */
const cousinOf=(a,b)=>{if(b===1)return greats(a-2,'aunt or uncle');const n=Math.min(a,b)-1,r=Math.abs(a-b);return n<0?'direct ancestor':`${ord(n)} cousin${r?`, ${r===1?'once':r===2?'twice':r+' times'} removed`:''}`};
const GR=['Proven','Probable','Possible'],worst=(...g)=>GR[Math.max(...g.map(x=>Math.max(0,GR.indexOf(x))))];
/* best-graded route from the root to an ancestor, among the shortest ones */
function routeTo(id){let best=null;(function w(i,path,g){if(path.length>up[id]||(best&&g>=best.g))return;if(i===id){best={path,g};return}const q=D.parentage[i]||{};for(const r of['father','mother'])if(q[r]&&live4.test(q[r+'Grade'])&&up[q[r]]!==undefined)w(q[r],[...path,q[r]],Math.max(g,GR.indexOf(q[r+'Grade'])))})(D.root,[],0);return best}
const routes={},route=id=>routes[id]??=routeTo(id);
/* people already in the archive: climb to the nearest ancestor of the root */
function climb(id){let q=[[id,[],0]],best;const seen={};while(q.length){const[i,l,g]=q.shift();if(seen[i])continue;seen[i]=1;if(up[i]!==undefined){const s=up[i]+l.length;if(!best||s<best.s)best={via:i,line:l.slice(0,-1).map(x=>P[x].name),b:l.length,g,s};continue}const p=D.parentage[i]||{};for(const r of['father','mother'])if(p[r]&&live4.test(p[r+'Grade']))q.push([p[r],[...l,p[r]],Math.max(g,GR.indexOf(p[r+'Grade']))])}return best}
const KG=[['presidents','Presidents'],['culture','Writers and artists, and one famous cook'],['screen','Screen and music'],['public','Public life']];
const ol=(names)=>`<ol>${names.join('')}</ol>`;
function kinCard(c){const inT=c.person&&climb(c.person),via=inT?inT.via:c.via,b=inT?inT.b:c.line?c.line.length+1:c.steps,r=route(via),line=inT?inT.line:c.line,name=c.name||P[c.person].name,g=worst(GR[r.g],inT?GR[inT.g]:'Probable');
  return`<article class="kcard"><header>${c.person?av(c.person,'lg'):`<span class="av lg">${esc(initials(name))}</span>`}<div><h3>${c.person?`<button class="pl" data-p="${esc(c.person)}">${esc(name)}</button>`:esc(name)}</h3><small>${esc(c.role)}</small></div></header>
  <p class="deg">${esc(cap(cousinOf(up[via],b)))}</p><p class="via">Through <button class="pl" data-p="${esc(via)}">${esc(P[via].name)}</button> ${grade(g)}</p>
  <details><summary>See the two lines</summary><div class="lines"><div><h4>To Maxwell</h4>${ol([...r.path.slice(0,-1)].reverse().map(i=>`<li><button class="pl" data-p="${esc(i)}">${esc(P[i].name)}</button></li>`).concat(`<li><b>${esc(P[D.root].name)}</b></li>`))}</div><div><h4>To ${esc(name)}</h4>${line?ol([...line].reverse().map(n=>`<li>${esc(n)}</li>`).concat(`<li><b>${esc(name)}</b></li>`)):`<p class="quiet">${b} generations. The names are not printed in the sources read.</p>`}</div></div>${c.note?`<p class="why">${esc(c.note)}</p>`:''}<ul class="srcs">${(c.sources||inT&&srcOf(c.person)||[]).map(srcItem).join('')}</ul></details></article>`}
const srcOf=id=>[...new Set([...(D.parentage[id]?.sources||[]),...(P[id].birth?.sources||[])])];
const person=(x)=>`<li class="who">${av(x.person)}<div><button class="pl" data-p="${esc(x.person)}">${esc(P[x.person].name)}</button> <small>${esc(rel(x.person))}</small><p>${esc(x.text)}</p><details><summary>${x.sources.length===1?'Source':x.sources.length+' sources'}</summary><ul class="srcs">${x.sources.map(srcItem).join('')}</ul></details></div></li>`;
function vNotable(){const el=$('#v-notable');if(el.dataset.ok)return;el.dataset.ok=1;const N=D.notable;
  const ship=v=>`<article class="ship"><header><small>${esc(v.year)}</small><h3>${v.expedition?esc(v.name):`<em>${esc(v.name)}</em>`}</h3><small>To ${esc(v.to)}</small></header><ul>${v.people.map(person).join('')}</ul></article>`;
  el.innerHTML=`<div class="wide"><header class="intro"><h1>Notable family</h1><p>Ancestors who came on named ships or helped to found towns, and well-known people who share an ancestor with Maxwell. The cousins’ own lines come from published genealogies, so none is graded higher than Probable unless it was checked for this archive.</p></header>
  ${KG.map(([k,t])=>`<section><h2>${t}</h2><div class="kins">${N.cousins.filter(c=>c.group===k).map(kinCard).join('')}</div></section>`).join('')}
  <section><h2>Ships and expeditions</h2><div class="ships">${N.voyages.map(ship).join('')}</div></section>
  <section><h2>Founders, soldiers and leaders</h2><ul class="lead2">${N.leaders.map(person).join('')}</ul></section></div>`}

/* ---- statistics ---- */
let stWho='anc';
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* year as a number, with month and day when known; null when the date is only a limit or a range */
function when(s){s=String(s||'');if(!s||/before|after|between|\bby\b|\bor\b|–\d{4}|\d{4}-\d{4}|earlier/i.test(s))return null;const m=s.match(/(?:(\d{1,2}) )?(?:([A-Z][a-z]{2})[a-z]* )?(\d{4})(?:\/(\d\d))?/);if(!m)return null;const y=+m[3]+(m[4]?1:0),mo=m[2]?MON.indexOf(m[2]):-1;return{y,mo:mo<0?null:mo,d:m[1]&&mo>=0?+m[1]:null,about:/about|bapt|buried/i.test(s),exact:!!(m[1]&&mo>=0&&!/about|bapt|buried/i.test(s)),bapt:/bapt/i.test(s)}}
function lifespan(p){const b=when(p.birth?.date),d=when(p.death?.date);if(!b||!d)return null;const ex=b.exact&&d.exact;let a=d.y-b.y;if(b.mo!=null&&d.mo!=null&&(d.mo<b.mo||(d.mo===b.mo&&b.d&&d.d&&d.d<b.d)))a--;return a<0||a>112?null:{a,ex,b,d,rough:b.about||d.about}}
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,med=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
const tally=(list,f)=>{const o=new Map();for(const x of list)for(const k of new Set([f(x)].flat()))if(k)o.set(k,(o.get(k)||0)+1);return[...o].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))};
const TITLE=/^(Rev|Dr|Col|Colonel|Capt|Captain|Lt|Lieutenant|Deacon|Dea|Ensign|Judge|Major|Sir|Elder)\.?$/;
const words=p=>p.name.replace(/\(.*?\)|["“].*?["”]/g,' ').replace(/,.*| dit .*| of .*/,'').split(/\s+/).filter(w=>w&&!TITLE.test(w)&&!/^(Jr|Sr|Esq|II|III|IV)\.?$/.test(w));
const first=p=>{const w=words(p);return/^(Unnamed|Mrs|Infant)/.test(w[0]||'')?null:(w[0]||'').split('-')[0]||null};
const last=p=>{if(/\(surname|, (second )?wife of|, probably/.test(p.name))return null;const w=words(p);return w.length<2||/^Unnamed/.test(w[0])?null:/^(de|la|le|du)$/i.test(w[w.length-2])?w.slice(-2).join(' '):w[w.length-1]};
const region=s=>{const q=s.split(', '),l=q[q.length-1];return l==='Canada'?(q.length>1?q[q.length-2]:'Canada, place unknown'):/^(at sea|New England|Acadia)$/.test(l)?null:l};
const town=s=>{const q=s.split(', '),l=q[q.length-1];return q.length<2||(l==='Canada'&&q.length<3)||/ County$/.test(q[0])?null:s};
const nn=n=>n.toLocaleString('en-US'),pl=(n,w)=>`${nn(n)} ${w}${n===1?'':'s'}`;
function bars(rows,o={}){if(!rows.length)return'<p class="quiet">Not enough dates.</p>';const mx=o.max||Math.max(...rows.map(r=>r[1]));return`<div class="bars">${rows.map(([k,v,tip,attr])=>{const t=attr?'button':'div';return`<${t} class="br" ${attr||'tabindex="0"'} data-tip="${esc(tip||`${k}: ${v}`)}"><span>${esc(k)}</span><i><b style="width:${Math.max(.6,v/mx*100)}%"></b><em>${esc(o.fmt?o.fmt(v):nn(v))}</em></i></${t}>`}).join('')}</div>`}
function cols(rows,o={}){const mx=Math.max(1,...rows.map(r=>r[1]));return`<div class="cols">${rows.map(([k,v,tip])=>`<div tabindex="0" data-tip="${esc(tip||`${k}: ${v}`)}"><em>${esc(v?(o.fmt?o.fmt(v):v):'')}</em><b style="height:${v/mx*130}px"></b><span>${esc(k)}</span></div>`).join('')}</div>${o.x?`<p class="ax">${esc(o.x)}</p>`:''}`}
const tile=(l,v,s)=>`<div class="tile"><small>${esc(l)}</small><strong>${esc(v)}</strong>${s?`<p>${s}</p>`:''}</div>`;
const who=id=>`<button class="pl" data-p="${esc(id)}">${esc(plainName(P[id].name))}</button>`;
const sec=(t,sub,body,cls='')=>`<section class="st ${cls}"><h3>${esc(t)}</h3>${sub?`<p class="sub">${esc(sub)}</p>`:''}${body}</section>`;
const ppl=(rows)=>`<ol class="rank">${rows.map(([id,v,s])=>`<li>${av(id)}<div>${who(id)}<small>${esc(s)}</small></div><strong>${esc(v)}</strong></li>`).join('')}</ol>`;
function vStats(){const el=$('#v-stats'),anc=Object.values(P).filter(p=>p.gen>0),all=Object.values(P).filter(p=>!p.living),set=(stWho==='anc'?anc:all).filter(p=>!p.living),inS=new Set(set.map(p=>p.id));
  const L=set.map(p=>({p,...lifespan(p)})).filter(x=>x.a!==undefined),ages=L.map(x=>x.a),sure=L.filter(x=>x.ex),grown=L.filter(x=>x.a>=20),by=(f)=>{const a=grown.filter(f).map(x=>x.a);return a.length?Math.round(avg(a)):'–'};
  const old=[...sure].sort((a,b)=>b.a-a.a||a.p.name.localeCompare(b.p.name)),young=[...sure].sort((a,b)=>a.a-b.a);
  const dec=[];for(let i=0;i<11;i++){const n=ages.filter(a=>Math.floor(a/10)===i).length;dec.push([i*10+'s',n,`${pl(n,'person').replace('persons','people')} died aged ${i*10}–${i*10+9}`])}dec[0][0]='0–9';while(dec.length&&!dec[dec.length-1][1])dec.pop();
  const cen=[1500,1600,1700,1800,1900].map(c=>{const a=grown.filter(x=>Math.floor(x.b.y/100)*100===c).map(x=>x.a);return a.length>=5?[c+'s',Math.round(avg(a)),`Born in the ${c}s: average ${Math.round(avg(a))} years, from ${a.length} people`]:null}).filter(Boolean);
  /* children and parents */
  const kid=[],mar=[],len=[];for(const q of Object.values(D.parentage))for(const r of['father','mother'])if(q[r]&&live4.test(q[r+'Grade'])&&inS.has(q[r])&&!P[q.child].living){const a=when(P[q[r]].birth?.date),b=when(P[q.child].birth?.date);if(a&&b&&b.y-a.y>=13&&b.y-a.y<=(r==='mother'?52:80))kid.push({r,a:b.y-a.y,par:q[r],child:q.child,ok:q[r+'Grade']==='Proven'&&!/about/.test(P[q[r]].birth.date)})}
  for(const m of D.marriages){if(P[m.a].living||P[m.b].living||!(inS.has(m.a)||inS.has(m.b)))continue;const w=when(m.date);if(!w)continue;for(const i of[m.a,m.b])if(inS.has(i)){const b=when(P[i].birth?.date);if(b&&w.y-b.y>=13&&w.y-b.y<90)mar.push({i,a:w.y-b.y,f:P[i].sex==='F'})}
    const e=[m.a,m.b].map(i=>when(P[i].death?.date));if(e[0]&&e[1]){const n=Math.min(...e.map(x=>x.y-w.y-(x.mo!=null&&w.mo!=null&&(x.mo<w.mo||(x.mo===w.mo&&x.d&&w.d&&x.d<w.d))?1:0)));if(n>=0&&n<85)len.push({m,n})}}
  const mA=f=>{const a=mar.filter(x=>x.f===f).map(x=>x.a);return a.length?Math.round(med(a)):'–'},kA=r=>{const a=kid.filter(x=>x.r===r).map(x=>x.a);return a.length?Math.round(avg(a)):'–'};
  const fam=Object.entries(kidsOf).filter(([i])=>inS.has(i)).map(([i,k])=>[i,new Set(k).size]).sort((a,b)=>b[1]-a[1]),fam1=[];for(const[i,n]of fam){if(fam1.length>4)break;if(!fam1.some(([j])=>(spousesOf[j]||[]).some(s=>s[0]===i)||kidsOf[j].some(c=>kidsOf[i].includes(c))))fam1.push([i,n])}
  len.sort((a,b)=>b.n-a.n);
  /* places */
  const at={};for(const e of D.events)if(e.place)for(const i of e.people)if(inS.has(i))(at[i]??=new Set()).add(e.place);const placed=Object.entries(at);
  const reg=tally(placed,([,s])=>[...s].map(region)),tow=tally(placed,([,s])=>[...s].map(town)),short=s=>s.replace(', Canada','').replace(', Quebec','');
  const fn=s=>tally(set.filter(p=>p.sex===s),first).slice(0,10).map(([k,n])=>[k,n]),sur=tally(set,last).slice(0,12);
  const bm=Array(12).fill(0);let bmn=0;for(const p of set){const b=when(p.birth?.date);if(b&&b.mo!=null&&!b.bapt){bm[b.mo]++;bmn++}}
  const job=p=>{const o=(p.occupation||'').toLowerCase();return[[/farmer|cultivateur|yeoman|husbandman/,'Farming'],[/militia|soldier|general|officer/,'Military'],[/minister|clergy|vicar|rector/,'Church'],[/carpenter|joiner|cooper|housewright/,'Woodworking'],[/weaver|mill|cloth|tailor|hatter/,'Cloth and clothing'],[/merchant|huckster|store|sales|grocer|trader/,'Trade'],[/physician|nurse|surgeon/,'Medicine'],[/blacksmith|smith/,'Smithing'],[/judge|magistrate|deputy|representative|selectman|clerk|treasurer|president|sheriff/,'Public office'],[/labour|labor/,'Labouring']].filter(([x])=>x.test(o)).map(x=>x[1])};
  const jobs=tally(set,job);
  /* the tree itself */
  const gmax=Math.max(...anc.map(p=>p.gen)),slots=Array(gmax+1).fill(0);let times={};(function w(i,g){for(const x of Object.values(parents(i)).slice(0,2))if(x){slots[g+1]=(slots[g+1]||0)+1;times[x]=(times[x]||0)+1;if(g<30)w(x,g+1)}})(D.root,0);
  const comp=slots.map((n,g)=>g&&g<=12?[g===1?'Parents':g===2?'Grandparents':ord(g-2)+' great-grandparents',n/2**g*100,`Generation ${g}: ${nn(n)} of ${nn(2**g)} places filled`]:null).filter(Boolean);comp.forEach(r=>{if(r[0].startsWith('1st '))r[0]='Great-grandparents'});
  const twice=Object.entries(times).filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]||up[a[0]]-up[b[0]]);
  const ev=Object.entries(evOf).filter(([i])=>inS.has(i)).map(([i,e])=>[i,e.length+(artOf[i]||[]).length]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const days={};for(const p of set){const b=when(p.birth?.date);if(b?.exact&&b.d)(days[b.d+' '+MON[b.mo]]??=[]).push(p)}const share=Object.entries(days).sort((a,b)=>b[1].length-a[1].length)[0];
  const same=sure.filter(x=>x.b.mo===x.d.mo&&x.b.d===x.d.d),leap=days['29 Feb']||[];
  const oldest=set.map(p=>[p,when(p.birth?.date)]).filter(x=>x[1]).sort((a,b)=>a[1].y-b[1].y)[0];
  const oldDad=kid.filter(x=>x.ok&&x.r==='father').sort((a,b)=>b.a-a.a)[0],yMum=kid.filter(x=>x.ok&&x.r==='mother').sort((a,b)=>a.a-b.a)[0],oMum=kid.filter(x=>x.ok&&x.r==='mother').sort((a,b)=>b.a-a.a)[0];
  const g=s=>Object.values(D.parentage).reduce((n,q)=>n+['father','mother'].filter(r=>q[r]&&q[r+'Grade']===s).length,0);
  const fact=(t,b)=>b?`<li><small>${esc(t)}</small><p>${b}</p></li>`:'';
  el.innerHTML=`<div class="wide"><header class="intro"><h1>Family statistics</h1><p>Counted from the dates and places in this archive. Living people are left out. ${stWho==='anc'?`These are the ${nn(set.length)} direct ancestors. They all lived long enough to have children, which raises their average age.`:`These are all ${nn(set.length)} people, including brothers, sisters, in-laws and neighbours.`}</p></header>
  <div class="tiles">${tile('Average life',ages.length?Math.round(avg(ages))+' years':'–',`From ${nn(ages.length)} people with both dates`)}${tile('Middle of the range',ages.length?Math.round(med(ages))+' years':'–','Half lived longer, half shorter')}${old[0]?tile('Longest life',old[0].a+' years',who(old[0].p.id)):''}${young[0]?tile('Shortest life',young[0].a?pl(young[0].a,'year'):'Under 1 year',who(young[0].p.id)):''}</div>
  <div class="grid">
  ${sec('Age at death','Number of people in each ten-year band',cols(dec,{x:'Age at death'}))}
  ${sec('Average life by century of birth','People who reached 20; centuries with at least five people',bars(cen,{fmt:v=>v+' years'}))}
  ${sec('Longest lives','Full dates of birth and death only',ppl(old.slice(0,8).map(x=>[x.p.id,x.a,dates(x.p)])))}
  ${sec('Shortest lives','Full dates of birth and death only',ppl(young.slice(0,8).map(x=>[x.p.id,x.a||'<1',dates(x.p)])))}
  ${sec('Most common men’s names','',bars(fn('M')))}
  ${sec('Most common women’s names','',bars(fn('F')))}
  ${sec('Most common surnames','Women are counted under the name they were born with',bars(sur))}
  ${sec('States, provinces and countries','People with a birth, marriage, home or death there. One person can count in several.',bars(reg.slice(0,12)))}
  ${sec('Towns','Choose a town to see it on the map',bars(tow.slice(0,15).map(([k,n])=>[short(k),n,`${k}: ${n}`,D.places[k]?`data-place="${esc(k)}"`:''])))}
  ${sec('Work','People with a known occupation. Many had more than one.',bars(jobs.slice(0,10)))}
  ${sec('Births by month',`${nn(bmn)} people with a known month`,cols(bm.map((n,i)=>[MON[i],n])))}
  ${sec('How full is the tree?','Share of each generation’s places that are filled',bars(comp,{max:100,fmt:v=>v>=10||v===0?Math.round(v)+'%':v.toFixed(1)+'%'}))}
  ${sec('Largest families','Children recorded in this archive',ppl(fam1.map(([i,n])=>[i,n,dates(P[i])])))}
  ${sec('Longest marriages','From the wedding to the first death',`<ol class="rank">${len.slice(0,5).map(({m,n})=>`<li><div>${who(m.a)} and ${who(m.b)}<small>Married ${esc(m.date)}</small></div><strong>${n}</strong></li>`).join('')}</ol>`)}
  ${sec('Best documented','Events and record images in this archive',ppl(ev.map(([i,n])=>[i,n,dates(P[i])])))}
  ${sec('Marriage and children','',`<ul class="facts2">${fact('Typical age at marriage, men',mA(false)+' years')}${fact('Typical age at marriage, women',mA(true)+' years')}${fact('Average age of a father at a child’s birth',kA('father')+' years')}${fact('Average age of a mother at a child’s birth',kA('mother')+' years')}${fact('Average life of men who reached 20',by(x=>x.p.sex==='M')+' years')}${fact('Average life of women who reached 20',by(x=>x.p.sex==='F')+' years')}</ul>`)}
  ${sec('Odds and ends','',`<ul class="facts2">${fact('Earliest birth',oldest?`${who(oldest[0].id)}, ${esc(oldest[0].birth.date)}`:'')}${fact('Oldest father',oldDad?`${who(oldDad.par)}, about ${oldDad.a} when ${who(oldDad.child)} was born`:'')}${fact('Oldest mother',oMum?`${who(oMum.par)}, about ${oMum.a} when ${who(oMum.child)} was born`:'')}${fact('Youngest mother',yMum?`${who(yMum.par)}, about ${yMum.a} when ${who(yMum.child)} was born`:'')}${fact('Most shared birthday',share&&share[1].length>1?`${esc(share[0])}: ${share[1].slice(0,6).map(p=>who(p.id)).join(', ')}`:'')}${fact('Died on a birthday',same.slice(0,4).map(x=>`${who(x.p.id)}, aged ${x.a}`).join('; '))}${fact('Born on a leap day',leap.map(p=>who(p.id)).join(', '))}${fact('In the tree more than once',twice.length?`${nn(twice.length)} ancestors, because distant cousins married. ${who(twice[0][0])} appears ${twice[0][1]} times.`:'')}</ul>`)}
  ${sec('The archive','',`<ul class="facts2">${fact('People',nn(Object.keys(P).length))}${fact('Direct ancestors',nn(anc.length))}${fact('Generations back',gmax)}${fact('Sources',nn(Object.keys(D.sources).length))}${fact('Record images',nn(D.artifacts.length))}${fact('Parent links',`${nn(g('Proven'))} proven, ${nn(g('Probable'))} probable, ${nn(g('Possible'))} possible`)}</ul>`)}
  </div></div>`}
(function(){const tip=$('#tip2'),hide=()=>tip.hidden=true,show=(t,x,y)=>{tip.textContent=t;tip.hidden=false;tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,x+12))+'px';tip.style.top=Math.max(8,y-tip.offsetHeight-10)+'px'},v=$('#v-stats');
  v.addEventListener('pointermove',e=>{const b=e.target.closest('[data-tip]');b?show(b.dataset.tip,e.clientX,e.clientY):hide()});v.addEventListener('pointerleave',hide);v.addEventListener('scroll',hide,{passive:true});v.addEventListener('focusin',e=>{const b=e.target.closest('[data-tip]');if(b&&b.matches(':focus-visible')){const r=b.getBoundingClientRect();show(b.dataset.tip,r.left+r.width/2,r.top)}});v.addEventListener('focusout',hide)})();
