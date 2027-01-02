'use strict';
const D=window.DATA,P=D.people,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https?:\/\//.test(u||'')?u:'';
const BR={hubbard:{c:'#d3c5ab',d:'#7a6540',n:'Hubbard line'},bright:{c:'#bccab0',d:'#526643',n:'Bright line'},bemis:{c:'#b3c4d1',d:'#466177',n:'Bemis line'},boucher:{c:'#dcbfbc',d:'#8a5550',n:'Boucher line'},none:{c:'#dedacf',d:'#5f5a4e',n:''}};
const br=p=>BR[p?.branch]||BR.none;
const A=Object.fromEntries(D.artifacts.map((a,i)=>(a.i=i,[a.id,a])));
const yr=s=>{const m=String(s||'').match(/\b(1\d{3}|20\d\d)\b/);return m?+m[1]:null};
const plainName=n=>/\(surname unknown\)/.test(n)?n.replace(/\s*\(surname unknown\).*/," (née ?)"):n.replace(/[“"(].*?[”")]\s*/g,"");
const initials=n=>{const w=plainName(n).replace(/ of .*/,"").split(/\s+/).filter(x=>/^[A-Z]/.test(x)&&!/^(Jr|Sr|II+|IV|Rev|Dr|Capt|Lt|Deacon|Dea|Ensign)\.?,?$/.test(x));return((w[0]||'')[0]||'?')+(w.length>1?w[w.length-1][0]:'')};
const live4=/^(Proven|Probable|Possible)$/;
const kidsOf={},spousesOf={},evOf={},artOf={};
for(const q of Object.values(D.parentage))for(const r of['father','mother'])if(q[r]&&live4.test(q[r+'Grade']))(kidsOf[q[r]]??=[]).push(q.child);
for(const m of D.marriages){(spousesOf[m.a]??=[]).push([m.b,m]);(spousesOf[m.b]??=[]).push([m.a,m])}
for(const e of D.events)for(const p of e.people)(evOf[p]??=[]).push(e);
for(const a of D.artifacts)for(const p of a.people||[])(artOf[p]??=[]).push(a);
const parents=id=>{const q=D.parentage[id]||{};return{f:live4.test(q.fatherGrade)?q.father:null,m:live4.test(q.motherGrade)?q.mother:null,q}};
const dates=p=>{if(p.living)return'Living';const b=p.birth?.date,d=p.death?.date,y=s=>{const v=yr(s);return v?(/^before|^bef/i.test(s)?'before ':/^after|^aft/i.test(s)?'after ':/about|abt|c\.|circa|or /i.test(s)?'c. ':'')+v:''};if(!b&&!d)return'Dates unknown';return b&&d?`${y(b)}–${y(d)}`:b?`Born ${y(b)}`:`Died ${y(d)}`};
/* relationship to the root person */
const up={};(function(){let q=[[D.root,0]];while(q.length){const[i,g]=q.shift();if(up[i]!==undefined)continue;up[i]=g;const{f,m}=parents(i);if(f)q.push([f,g+1]);if(m)q.push([m,g+1])}})();
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const greats=(g,s)=>g<=0?s:g===1?'great-'+s:`${ord(g)} great-${s}`;
function relBlood(id){const p=P[id],F=p.sex==='F',seen={};let q=[[id,0]],best;while(q.length){const[i,b]=q.shift();if(seen[i])continue;seen[i]=1;if(up[i]!==undefined&&(!best||up[i]+b<best[0]+best[1]))best=[up[i],b];const{f,m}=parents(i);if(f)q.push([f,b+1]);if(m)q.push([m,b+1])}
  if(!best)return null;const[a,b]=best;if(!a&&!b)return'You';if(!b)return a===1?(F?'Mother':'Father'):greats(a-2,F?'grandmother':'grandfather');if(!a)return b===1?(F?'Daughter':'Son'):greats(b-2,F?'granddaughter':'grandson');
  if(a===1&&b===1)return F?'Sister':'Brother';if(b===1)return greats(a-2,F?'aunt':'uncle');if(a===1)return greats(b-2,F?'niece':'nephew');
  const n=Math.min(a,b)-1,r=Math.abs(a-b);return`${ord(n)} cousin${r?`, ${r===1?'once':r===2?'twice':r+' times'} removed`:''}`}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function rel(id){if(P[id].relation)return P[id].relation;const b=relBlood(id);if(b)return cap(b);for(const[s]of spousesOf[id]||[]){const r=relBlood(s);if(r==='You')return P[id].sex==='F'?'Wife':'Husband';if(r)return`${P[id].sex==='F'?'Wife':'Husband'} of ${plainName(P[s].name)}, ${r.toLowerCase()}`}return'Connected family'}
const av=(id,cls='')=>{const p=P[id];return`<span class="av ${cls}" style="--c:${br(p).c};--d:${br(p).d}">${p.photo?`<img src="artifacts/${esc(p.photo)}" alt="">`:esc(initials(p.name))}</span>`};
const chip=id=>`<button class="chip" data-p="${esc(id)}">${av(id)}<span>${esc(plainName(P[id].name))}</span></button>`;
const row=(id,sub)=>`<button class="row" data-p="${esc(id)}">${av(id)}<span><b>${esc(P[id].name)}</b><small>${esc(sub||rel(id))} · ${esc(dates(P[id]))}</small></span></button>`;
const grade=g=>g?`<span class="grade g-${esc(g.toLowerCase())}">${esc(g)}</span>`:'';
const srcItem=(s,i)=>{const x=D.sources[s];if(!x)return'';const u=safeUrl(x.url);return`<li class="src">${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>`:`<b>${esc(x.title)}</b>`}<small>${esc([x.repository,x.reference,x.date].filter(Boolean).join(' · '))}${x.level?` · read as ${esc(x.level)}`:''}</small>${x.quote?`<q class="noq">${esc(x.quote)}</q>`:''}</li>`};
const thumb=(a,cls='')=>`<button class="thumb ${cls}" data-a="${esc(a.id)}" title="${esc(a.title)}"><img loading="lazy" src="artifacts/thumbs/${esc(a.file)}" alt="${esc(a.title)}" width="${a.w}" height="${a.h}"></button>`;
const ICON={x:'<svg viewBox="0 0 16 16"><path d="m4 4 8 8M12 4l-8 8"/></svg>',minus:'<svg viewBox="0 0 16 16"><path d="M3.5 8h9"/></svg>',plus:'<svg viewBox="0 0 16 16"><path d="M3.5 8h9M8 3.5v9"/></svg>',full:'<svg viewBox="0 0 16 16"><path d="M3 6V3h3M10 3h3v3M13 10v3h-3M6 13H3v-3"/></svg>',info:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 7.3v3.4M8 5.2v.1"/></svg>',l:'<svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"/></svg>',r:'<svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5"/></svg>'};
/* routing: #/view[/item][?p=person] */
const S={view:'tree',item:null,p:null};
function parseHash(){const m=location.hash.match(/^#\/(\w+)(?:\/([^?]+))?(?:\?p=(.+))?$/);S.view=m&&['tree','artifacts','timeline','places','notable','stats','summary'].includes(m[1])?m[1]:'tree';S.item=m&&m[2]?decodeURIComponent(m[2]):null;S.p=m&&m[3]&&P[decodeURIComponent(m[3])]?decodeURIComponent(m[3]):null}
function go(o){const n={...S,...o};location.hash=`#/${n.view}${n.item?'/'+encodeURIComponent(n.item):''}${n.p?'?p='+encodeURIComponent(n.p):''}`}
/* popover */
let popEl;function closePop(){popEl?.remove();popEl=null}
function pop(btn,html){const was=popEl?.btn===btn;closePop();if(was)return null;popEl=document.createElement('div');popEl.className='pop';popEl.btn=btn;popEl.innerHTML=html;document.body.append(popEl);const r=btn.getBoundingClientRect(),w=popEl.offsetWidth,h=popEl.offsetHeight;popEl.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';popEl.style.top=(r.top>innerHeight/2?r.top-h-8:r.bottom+8)+'px';return popEl}
document.addEventListener('pointerdown',e=>{if(popEl&&!popEl.contains(e.target)&&!popEl.btn.contains(e.target))closePop()});
/* person panel */
let ptab='story';
function openPanel(html,label){const el=$('#panel');el.innerHTML=html;el.hidden=false;el.setAttribute('aria-label',label);el.scrollTop=0;document.body.classList.add('has-panel')}
function closePanel(){$('#panel').hidden=true;$('#panel').dataset.kind='';document.body.classList.remove('has-panel')}
const parHtml=t=>String(t||'').split(/\n\n+/).filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join('');
function evHtml(e){const a=A[e.artifact];return`<li class="ev"><div class="evh"><div><small>${esc([e.date,e.place].filter(Boolean).join(' · '))||'Undated'}</small><h4>${esc(e.title)}</h4>${e.text?`<p>${esc(e.text)}</p>`:''}</div>${a?thumb(a,'sm'):''}</div>${(e.sources||[]).length?`<details><summary>${e.sources.length===1?esc(D.sources[e.sources[0]].title):e.sources.length+' sources'}</summary><ul>${e.sources.map(srcItem).join('')}</ul></details>`:''}</li>`}
function personPanel(id){const p=P[id],{f,m,q}=parents(id),arts=artOf[id]||[],evs=evOf[id]||[];
  let body='';
  if(ptab==='story'){body=p.living?`<p class="quiet">${esc(plainName(p.name))} is living, so this archive shows a name and family links only.</p>`:`${parHtml(p.story)||'<p class="quiet">No story yet. The events below are what the records show so far.</p>'}
    ${arts.length?`<h3>Records <small>${arts.length}</small></h3><div class="strip">${arts.map(a=>thumb(a)).join('')}</div>`:''}
    ${evs.length?`<h3>Life events</h3><ol class="evs">${evs.map(evHtml).join('')}</ol>`:''}`}
  if(ptab==='family'){const sibs=[...new Set([...(kidsOf[f]||[]),...(kidsOf[m]||[])])].filter(x=>x!==id);
    const par=(r,x,l)=>x?`${row(x,l)}${grade(q[r+'Grade'])}`:`<div class="row empty">${l} not yet found</div>`;
    body=`<h3>Parents</h3>${par('father',f,'Father')}${par('mother',m,'Mother')}${q.why?`<p class="why">${esc(q.why)}</p>`:''}
    ${(spousesOf[id]||[]).length?`<h3>Married</h3>${spousesOf[id].map(([s,mm])=>row(s,mm.date?`Married ${mm.date}`:P[s].sex==='F'?'Wife':'Husband')+grade(mm.grade)+(mm.why?`<p class="why">${esc(mm.why)}</p>`:'')).join('')}`:''}
    ${kidsOf[id]?`<h3>Children</h3>${[...new Set(kidsOf[id])].sort((a,b)=>(yr(P[a].birth?.date)||9e3)-(yr(P[b].birth?.date)||9e3)).map(x=>row(x)).join('')}`:''}${sibs.length?`<h3>Brothers and sisters</h3>${sibs.map(x=>row(x)).join('')}`:''}`}
  if(ptab==='sources'){const ids=new Set();for(const k of['birth','death','burial'])(p[k]?.sources||[]).forEach(s=>ids.add(s));(q.sources||[]).forEach(s=>ids.add(s));evs.forEach(e=>(e.sources||[]).forEach(s=>ids.add(s)));(spousesOf[id]||[]).forEach(([,mm])=>(mm.sources||[]).forEach(s=>ids.add(s)));arts.forEach(a=>a.source&&ids.add(a.source));body=ids.size?`<ul class="srcs">${[...ids].map(srcItem).join('')}</ul>`:'<p class="quiet">No sources recorded.</p>'}
  if(ptab==='notes'){const ls=D.leads.filter(l=>l.child===id),os=D.openSlots.filter(o=>o.person===id);body=`${p.living?'':parHtml(p.notes)}${ls.length?`<h3>Leads</h3>${ls.map(leadHtml).join('')}`:''}${os.length?`<h3>Still open</h3>${os.map(o=>`<div class="lead"><b>${esc(cap(o.missing))}</b><p>${esc(o.nextRecord)}</p></div>`).join('')}`:''}`||'<p class="quiet">No notes on this person.</p>'}
  openPanel(`<header class="ph">${av(id,'lg')}<div><h2>${esc(p.name)}</h2><p>${esc(rel(id))} · ${esc(dates(p))}</p></div><button class="ic" data-close aria-label="Close">${ICON.x}</button></header>
   ${p.gen!==undefined?`<button class="dark" data-show="${esc(id)}">Show in tree</button>`:''}
   <div class="tabs" role="tablist">${['story','family','sources','notes'].map(t=>`<button role="tab" aria-selected="${t===ptab}" data-tab="${t}">${cap(t)}</button>`).join('')}</div><div class="pb">${body}</div>`,p.name);$('#panel').dataset.kind='person'}
function leadHtml(l){return`<div class="lead"><b>${esc(l.name||'Unnamed')}</b> <small>${esc([l.dates,`possible ${l.role==='other'?'connection':l.role} of ${plainName(P[l.child].name)}`].filter(Boolean).join(' · '))}</small> ${grade(l.grade)}<dl><dt>Claim</dt><dd>${esc(l.claim)}</dd><dt>Caution</dt><dd>${esc(l.caution)}</dd><dt>Would settle it</dt><dd>${esc(l.settle)}</dd></dl></div>`}
function deskPanel(){const anc=Object.values(P).filter(p=>p.gen>0),g={};for(const q of Object.values(D.parentage))for(const r of['father','mother'])if(q[r])g[q[r+'Grade']]=(g[q[r+'Grade']]||0)+1;
  openPanel(`<header class="ph"><div><h2>State of the research</h2><p>Built ${esc(D.built)}</p></div><button class="ic" data-close aria-label="Close">${ICON.x}</button></header><div class="pb">
  <p>${Object.keys(P).length} people, ${anc.length} of them direct ancestors, reaching ${Math.max(...anc.map(p=>p.gen))} generations back. ${Object.keys(D.sources).length} sources and ${D.artifacts.length} record images.</p>
  <p class="gl">${['Proven','Probable','Possible','Unresolved','Disproven'].filter(x=>g[x]).map(x=>`${grade(x)} ${g[x]}`).join('&ensp;')}</p>
  <p class="quiet">Grades count parent links. Living people appear by name only. This page makes no requests to the internet unless you open a source.</p>
  <h3>Still open <small>${D.openSlots.length}</small></h3>${D.openSlots.map(o=>`<div class="lead"><button class="link" data-p="${esc(o.person)}">${esc(P[o.person].name)}</button> <small>${esc(o.missing)}</small><p>${esc(o.nextRecord)}</p></div>`).join('')}
  <h3>Leads <small>${D.leads.length}</small></h3>${D.leads.map(leadHtml).join('')||'<p class="quiet">None yet.</p>'}
  <h3>What was checked <small>${D.searchLog.length}</small></h3>${D.searchLog.map(l=>`<details class="log"><summary>${esc(l.question)} <small>${esc(l.result)}</small></summary><p>${esc(l.checked)}</p><p>${esc(l.detail)}</p></details>`).join('')}</div>`,'State of the research');$('#panel').dataset.kind='desk'}
