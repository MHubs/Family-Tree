/* Artifacts, viewer, timeline, summary */
let gal='gallery',tl='stories',col=230;
function vArtifacts(){const el=$('#v-artifacts');if(!D.artifacts.length){el.innerHTML='<div class="none"><h2>No record images yet</h2><p>Images saved during research will appear here.</p></div>';return}
  const s=[...D.artifacts].sort((a,b)=>(yr(a.date)||9e3)-(yr(b.date)||9e3));
  el.innerHTML=gal==='gallery'?`<div class="gal" style="--col:${col}px">${s.map(a=>`<figure>${thumb(a)}<figcaption><b>${esc(a.title)}</b><small>${esc(a.date)}</small></figcaption></figure>`).join('')}</div>`:`<table class="idx"><thead><tr><th>Date</th><th>Record</th><th>People</th><th>Reference</th></tr></thead><tbody>${s.map(a=>`<tr data-a="${esc(a.id)}" tabindex="0"><td>${esc(a.date)}</td><td><b>${esc(a.title)}</b></td><td>${esc((a.people||[]).map(p=>plainName(P[p].name)).join(', '))}</td><td>${esc(a.reference)}</td></tr>`).join('')}</tbody></table>`}
const order=()=>[...D.artifacts].sort((a,b)=>(yr(a.date)||9e3)-(yr(b.date)||9e3));
const mark=t=>esc(t).replace(/\[([^\]\n]{1,40})\]/g,'<mark title="Uncertain reading">[$1]</mark>');
const V={k:1,x:0,y:0,info:innerWidth>800};
function openViewer(id){const el=$('#viewer'),o=order(),i=o.findIndex(a=>a.id===id);if(i<0)return closeViewer();const a=o[i],s=D.sources[a.source],u=safeUrl(s?.url);V.k=1;V.x=V.y=0;V.id=id;el.hidden=false;
  el.innerHTML=`<div class="vtop"><span>${String(i+1).padStart(3,'0')} / ${String(o.length).padStart(3,'0')}</span><span class="sp"></span><button class="ic" data-v="info" aria-label="Show or hide details">${ICON.info}</button><button class="ic" data-v="close" aria-label="Close viewer">${ICON.x}</button></div>
  <div class="vimg"><img src="artifacts/${esc(a.file)}" alt="${esc(a.title)}" draggable="false"></div>
  <button class="ic nav l" data-v="prev" aria-label="Previous">${ICON.l}</button><button class="ic nav r" data-v="next" aria-label="Next">${ICON.r}</button>
  <div class="vcap"><i>${esc(a.title)}</i><small>${esc([a.date,a.reference,a.imageNumber&&'image '+String(a.imageNumber).replace(/^image /i,''),s?.repository].filter(Boolean).join(' · '))}</small></div>
  <div class="pill vz"><button data-v="out" aria-label="Zoom out">${ICON.minus}</button><span id="vzv">100%</span><button data-v="in" aria-label="Zoom in">${ICON.plus}</button></div>
  <div class="vside"><small>${esc(a.date)}</small><h2>${esc(a.title)}</h2>${parHtml(a.summary)}
  ${(a.facts||[]).length?`<h3>What it tells us</h3><ul class="facts">${a.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}
  ${(a.people||[]).length?`<h3>People</h3><div class="chips">${a.people.map(chip).join('')}</div>`:''}
  ${a.related.length?`<h3>Related records</h3>${a.related.map(r=>`<button class="relb" data-a="${esc(r)}">${esc(A[r].title)}<small>${esc(A[r].date)}</small></button>`).join('')}`:''}
  ${a.transcription?`<h3>Transcription</h3><div class="tr">${mark(a.transcription)}</div>`:''}${a.translation?`<h3>Translation</h3><div class="tr">${mark(a.translation)}</div>`:''}
  ${s?`<h3>Source</h3><p>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>`:esc(s.title)}</p>`:''}</div>`;
  el.classList.toggle('noinfo',!V.info);$('[data-v=close]',el).focus()}
function vz(f,cx,cy){const im=$('.vimg'),r=im.getBoundingClientRect(),k=Math.max(1,Math.min(12,V.k*f)),q=k/V.k,x=(cx??r.left+r.width/2)-r.left-r.width/2,y=(cy??r.top+r.height/2)-r.top-r.height/2;V.x=k===1?0:x-(x-V.x)*q;V.y=k===1?0:y-(y-V.y)*q;V.k=k;vap()}
const vap=()=>{$('.vimg img').style.transform=`translate(${V.x}px,${V.y}px) scale(${V.k})`;$('#vzv').textContent=Math.round(V.k*100)+'%'};
function closeViewer(){$('#viewer').hidden=true;$('#viewer').innerHTML=''}
function initViewer(){const el=$('#viewer');let dr=null;const step=d=>{const o=order(),i=o.findIndex(a=>a.id===V.id);go({item:o[(i+d+o.length)%o.length].id})};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;({info(){V.info=!V.info;el.classList.toggle('noinfo',!V.info)},close(){go({item:null})},prev(){step(-1)},next(){step(1)},in(){vz(1.5)},out(){vz(1/1.5)}})[b.dataset.v]()});
  el.addEventListener('wheel',e=>{if(e.target.closest('.vside'))return;e.preventDefault();vz(Math.exp(-e.deltaY*.0018),e.clientX,e.clientY)},{passive:false});
  el.addEventListener('pointerdown',e=>{if(e.target.closest('.vimg'))dr=[e.clientX,e.clientY]});addEventListener('pointermove',e=>{if(!dr||V.k===1)return;V.x+=e.clientX-dr[0];V.y+=e.clientY-dr[1];dr=[e.clientX,e.clientY];vap()});addEventListener('pointerup',()=>dr=null);
  addEventListener('keydown',e=>{if(el.hidden||!$('#search').hidden)return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);if(e.key==='+'||e.key==='=')vz(1.5);if(e.key==='-')vz(1/1.5)})}
function vTimeline(){const list=D.events.filter(e=>tl==='all'||e.story),el=$('#v-timeline');let last=null;
  el.innerHTML=`<ol class="tl ${tl}">${list.map(e=>{const a=A[e.artifact],y=e.year??'';const same=y===last;last=y;return`<li><div class="yr">${same?'':esc(y||'Undated')}</div><div class="dot"></div><div class="card">${tl==='stories'&&a?thumb(a):''}<div><small>${esc([e.date&&String(e.date)!==String(e.year)?e.date:'',e.place].filter(Boolean).join(' · '))}</small><h3>${esc(e.title)}</h3>${e.text&&tl==='stories'?`<p>${esc(e.text)}</p>`:''}<div class="chips">${e.people.slice(0,6).map(chip).join('')}</div></div></div></li>`}).join('')}</ol>`}
/* summary: small markdown subset */
let FN=[];
function md(t){FN=[];let sec=0;const inl=s=>esc(s).replace(/\[\^([\w-]+)\]/g,(m,id)=>{let i=FN.indexOf(id);if(i<0){FN.push(id);i=FN.length-1}return`<sup><button data-fn="${i}" aria-label="Note ${i+1}">${i+1}</button></sup>`}).replace(/\[([^\]]+)\]\(@([\w-]+)\)/g,(m,x,id)=>`<button class="pl" data-p="${id}">${x}</button>`).replace(/\*([^*]+)\*/g,'<em>$1</em>');
  return t.trim().split(/\n\s*\n/).map(b=>{let m;if(m=b.match(/^# (.*)/))return`<h1>${inl(m[1])}</h1>`;if(m=b.match(/^## (.*)/))return`<h2 id="s${++sec}">${inl(m[1])}</h2>`;if(m=b.match(/^!\[(.*?)\]\(([\w-]+)\)$/)){const a=A[m[2]];return a?`<figure>${thumb(a,'big').replace('artifacts/thumbs/','artifacts/')}<figcaption>${inl(m[1])}</figcaption></figure>`:''}return`<p>${inl(b.replace(/\n/g,' '))}</p>`}).join('\n')}
function vSummary(){const el=$('#v-summary');if(el.dataset.ok)return;el.dataset.ok=1;el.innerHTML=`<nav class="rail" aria-label="Sections"></nav><article class="book">${md(D.narrative)}<h2 id="s-notes">Notes</h2><ol class="fns">${FN.map((s,i)=>srcItem(s).replace('<li','<li id="fn'+i+'"')).join('')}</ol></article>`;
  const hs=$$('h2',el);$('.rail',el).innerHTML=hs.map((h,i)=>`<button data-i="${i}"><span>${esc(h.textContent)}</span></button>`).join('');const rb=$$('.rail button',el);rb.forEach((b,i)=>b.onclick=()=>hs[i].scrollIntoView({behavior:smooth?'smooth':'auto',block:'start'}));
  const on=()=>{let c=0;hs.forEach((h,i)=>{if(h.getBoundingClientRect().top<innerHeight*.4)c=i});rb.forEach((b,i)=>b.classList.toggle('on',i===c))};el.addEventListener('scroll',on,{passive:true});on();
  el.addEventListener('click',e=>{const b=e.target.closest('[data-fn]');if(b)pop(b,`<ul class="srcs">${srcItem(FN[b.dataset.fn])}</ul>`)})}
function dl(){const n=[],body=D.narrative.replace(/\]\(@[\w-]+\)/g,']').replace(/\[([^\]^]+)\](?!\()/g,'$1').replace(/!\[(.*?)\]\(([\w-]+)\)/g,(m,c,id)=>`![${c}](artifacts/${A[id]?.file})`).replace(/\[\^([\w-]+)\]/g,(m,id)=>{let i=n.indexOf(id);if(i<0){n.push(id);i=n.length-1}return`[^${i+1}]`});
  const t=body+'\n\n'+n.map((id,i)=>{const s=D.sources[id];return`[^${i+1}]: ${[s.title,s.repository,s.reference,s.url].filter(Boolean).join('. ')}`}).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/markdown'}));a.download='hubbard-family-history.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}
