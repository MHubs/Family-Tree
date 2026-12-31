/* Half-circle fan. Angles in radians, PI at left to 0 at right. Father's side left. */
const T={k:1,x:0,y:0,max:99,leads:true,nodes:[],svg:null,g:null,anim:0};
const R0=92,depth=g=>g===1?70:g===2?88:g===3?104:132,RIN=[0,R0];for(let g=1;g<40;g++)RIN[g+1]=RIN[g]+depth(g);
const leadFor=(id,r)=>D.leads.find(l=>l.child===id&&l.role===r&&l.grade!=='Disproven');
const leaves={};function L(id){if(!id)return 1;if(leaves[id])return leaves[id];leaves[id]=1;const{f,m}=parents(id);return leaves[id]=f||m?L(f)+L(m):1}
function layout(){const out=[];
  const visible=(id,r)=>{const q=D.parentage[id]||{},p=q[r];if(!p||!live4.test(q[r+'Grade']))return null;if(q[r+'Grade']==='Possible'&&!T.leads)return null;return p};
  (function walk(id,g,a0,a1,side){if(g>T.max)return;const f=visible(id,'father'),m=visible(id,'mother'),q=D.parentage[id]||{};
    const wf=Math.pow(L(f),.85),wm=Math.pow(L(m),.85),lo=g===1?.5:g===2?.34:.24,s=Math.max(lo,Math.min(1-lo,wf/(wf+wm))),mid=a0-(a0-a1)*s;
    for(const[r,p,b0,b1]of[['father',f,a0,mid],['mother',m,mid,a1]]){const b=g===1?(r==='father'?'hubbard':'bemis'):g===2?(side==='hubbard'?(r==='father'?'hubbard':'bright'):(r==='father'?'bemis':'boucher')):side;
      const ld=!p&&T.leads?leadFor(id,r):null;out.push({id:p,child:id,role:r,g,a0:b0,a1:b1,b,lead:ld,grade:q[r+'Grade']});if(p)walk(p,g+1,b0,b1,b)}})(D.root,1,Math.PI,0,null);return out}
const pt=(r,a)=>`${(r*Math.cos(a)).toFixed(2)} ${(-r*Math.sin(a)).toFixed(2)}`;
const seg=(r0,r1,a0,a1)=>`M${pt(r0,a0)}L${pt(r1,a0)}A${r1} ${r1} 0 0 1 ${pt(r1,a1)}L${pt(r0,a1)}A${r0} ${r0} 0 0 0 ${pt(r0,a0)}Z`;
const mix=(h,t)=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)),p=[247,244,236];return`rgb(${c.map((v,i)=>Math.round(v+(p[i]-v)*t)).join()})`};
const mctx=document.createElement('canvas').getContext('2d');
const tw=(s,f)=>{mctx.font=`${f}px "Libre Caslon Text",Georgia,serif`;return mctx.measureText(s).width};
function drawTree(){T.svg=$('#fan');T.nodes=layout();let h='',defs='';
  for(const b in BR)defs+=`<pattern id="h-${b}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" stroke="none" fill="${mix(BR[b].c,.8)}"/><path d="M0 0V6" stroke="${BR[b].c}" stroke-width="2.4"/></pattern>`;
  T.nodes.forEach((n,i)=>{const r0=RIN[n.g],r1=RIN[n.g+1],am=(n.a0+n.a1)/2,rm=(r0+r1)/2,dep=r1-r0,arc=rm*(n.a0-n.a1),c=BR[n.b],p=P[n.id];
    if(!p&&!n.lead&&arc<26)return; // slivers of unknown parents would blur into solid blocks
    const poss=n.grade==='Possible',fill=p?(poss?`url(#h-${n.b})`:mix(c.c,Math.min(.45,(n.g-1)*.045)+(n.grade==='Probable'?.18:0))):n.lead?`url(#h-${n.b})`:'none';
    const cls=p?'seg':n.lead?'seg ld':'seg mt',lab=p?p.name:n.lead?n.lead.name:'';
    h+=`<g class="${cls}" data-i="${i}" ${p||n.lead?`tabindex="0" role="button" aria-label="${esc(lab+(p?', '+rel(n.id):', lead'))}"`:''}><path d="${seg(r0,r1,n.a0,n.a1)}" fill="${fill}"${n.lead||poss?` stroke="${c.d}" stroke-dasharray="3 2.5" stroke-opacity=".6"`:!p?` stroke="${c.d}" stroke-opacity=".32"`:''}/>`;
    let name=p?plainName(p.name):n.lead?(n.lead.name||'Lead').replace(/\s*[(,;].*$/,''):n.g<=4||arc>40?`${n.role==='father'?'Father':'Mother'} unknown`:'',sub=p?dates(p):n.lead?'lead':'';
    name=name.replace(/ of [A-Z].*/,"");if(n.g>2&&name.split(' ').length>3){const w=name.split(' ');name=w[0]+' '+w.slice(1,-1).map(x=>x[0]+'.').join(' ')+' '+w[w.length-1]}
    if(name){const col=p?'#2b2720':c.d,tang=arc>dep*1.15;const room=(tang?arc:dep)-12;let fs=Math.min(n.g===1?15:13,room/tw(name,1),(tang?dep:arc)/(sub?2.7:1.6));if(!p&&!n.lead)fs*=.85;
      if(tang&&n.g<=4){const ri=rm+fs*.1,ro=rm-fs*1.15;defs+=`<path id="a${i}" d="M${pt(ri,n.a0)}A${ri} ${ri} 0 0 1 ${pt(ri,n.a1)}"/><path id="b${i}" d="M${pt(ro,n.a0)}A${ro} ${ro} 0 0 1 ${pt(ro,n.a1)}"/>`;
        h+=`<text data-f="${fs}" font-size="${fs}" fill="${col}"><textPath href="#a${i}" startOffset="50%">${esc(name)}</textPath></text>`;if(sub)h+=`<text class="d" data-f="${fs*.68}" font-size="${fs*.68}" fill="${col}"><textPath href="#b${i}" startOffset="50%">${esc(sub)}</textPath></text>`}
      else{const deg=am*180/Math.PI,rot=tang?90-deg:deg>90?180-deg:-deg;h+=`<g transform="translate(${pt(rm,am).replace(' ',',')}) rotate(${rot.toFixed(2)})"><text data-f="${fs}" font-size="${fs}" y="${sub?-fs*.1:fs*.35}" fill="${col}">${esc(name)}</text>${sub?`<text class="d" data-f="${fs*.68}" font-size="${fs*.68}" y="${fs*.95}" fill="${col}">${esc(sub)}</text>`:''}</g>`}}
    h+='</g>'});
  const sp=(spousesOf[D.root]||[])[0]?.[0],q=D.parentage[D.root],sibs=(kidsOf[q.father]||[]).filter(x=>x!==D.root);
  h+=`<g class="root" data-id="${D.root}" tabindex="0" role="button" aria-label="${esc(P[D.root].name)}"><path d="${seg(0,R0-3,Math.PI,0)}" fill="#fffdf8"/><text y="-34" font-size="25" data-f="25" font-style="italic">${esc(initials(P[D.root].name))}</text><text y="-15" font-size="10" data-f="10">Maxwell Hubbard</text></g>`;
  h+=`<g class="kin">${[sp&&[sp,'Wife'],...sibs.map(s=>[s,rel(s)])].filter(Boolean).map(([id,l],i,a)=>`<g data-id="${id}" tabindex="0" role="button" transform="translate(${(i-(a.length-1)/2)*150},0)"><text y="24" font-size="10.5" data-f="10.5">${esc(plainName(P[id].name))}</text><text class="d" y="37" font-size="8" data-f="8">${esc(l)}</text></g>`).join('')}</g>`;
  T.svg.innerHTML=`<defs>${defs}</defs><g id="fg">${h}</g>`;T.g=$('#fg');apply()}
function apply(){T.g.setAttribute('transform',`translate(${T.x} ${T.y}) scale(${T.k})`);for(const t of $$('text',T.g)){t.style.visibility=t.dataset.f*T.k<4?'hidden':''}const z=$('#zoomv');if(z&&S.view==='tree')z.textContent=Math.round(T.k/fitK().k*100)+'%'}
function fitK(){const w=innerWidth,h=innerHeight;let X=RIN[3],Y=RIN[2];for(const n of T.nodes){const r=RIN[n.g+1];X=Math.max(X,r*Math.abs(Math.cos(n.a0)),r*Math.abs(Math.cos(n.a1)));Y=Math.max(Y,r*(n.a0>=Math.PI/2&&n.a1<=Math.PI/2?1:Math.max(Math.sin(n.a0),Math.sin(n.a1))))}
  const top=70,bot=w<=800?120:84,H=h-top-bot,k=Math.min((w-(w<=800?20:56))/(2*X),H/(Y+46),2.6);return{k,x:w/2,y:top+(H-(Y+46)*k)/2+Y*k}}
const smooth=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function flyTo(t,ms=650){cancelAnimationFrame(T.anim);if(!smooth||document.hidden)return Object.assign(T,t),apply();const s={k:T.k,x:T.x,y:T.y},t0=performance.now(),cx=innerWidth/2,cy=innerHeight/2,w=o=>[(cx-o.x)/o.k,(cy-o.y)/o.k],a=w(s),b=w(t);
  (function f(n){const u=Math.min(1,(n-t0)/ms),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,k=s.k*Math.pow(t.k/s.k,e),m=Math.abs(t.k-s.k)<1e-6?e:(1/s.k-1/k)/(1/s.k-1/t.k);T.k=k;T.x=cx-(a[0]+(b[0]-a[0])*m)*k;T.y=cy-(a[1]+(b[1]-a[1])*m)*k;apply();if(u<1)T.anim=requestAnimationFrame(f)})(t0)}
function zoomTree(f,cx=innerWidth/2,cy=innerHeight/2,an=true){const min=fitK().k*.6,k=Math.max(min,Math.min(14,T.k*f)),r=k/T.k,t={k,x:cx-(cx-T.x)*r,y:cy-(cy-T.y)*r};an?flyTo(t,260):(cancelAnimationFrame(T.anim),Object.assign(T,t),apply())}
function showInTree(id){const i=T.nodes.findIndex(n=>n.id===id);if(i<0){if(id!==D.root&&P[id]?.gen>T.max){T.max=99;drawTree();return showInTree(id)}return flyTo(fitK())}const n=T.nodes[i],a=(n.a0+n.a1)/2,r=(RIN[n.g]+RIN[n.g+1])/2,arc=r*(n.a0-n.a1),fsz=+($(`[data-i="${i}"] text`,T.g)?.dataset.f||8),k=Math.min(14,Math.max(fitK().k,15/fsz)),pw=innerWidth>900&&!$('#panel').hidden?400:0;
  $$('.on',T.g).forEach(e=>e.classList.remove('on'));$(`[data-i="${i}"]`,T.g).classList.add('on');flyTo({k,x:(innerWidth-pw)/2-r*Math.cos(a)*k,y:innerHeight/2+r*Math.sin(a)*k},900)}
function initTree(){drawTree();Object.assign(T,fitK());apply();const s=T.svg,ptr=new Map();let moved=0,pd=0;
  s.addEventListener('wheel',e=>{e.preventDefault();zoomTree(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.clientX,e.clientY,false)},{passive:false});
  s.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;pd=0;cancelAnimationFrame(T.anim)});
  addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;if(ptr.size===1){T.x+=e.clientX-o[0];T.y+=e.clientY-o[1]}moved+=Math.abs(e.clientX-o[0])+Math.abs(e.clientY-o[1]);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoomTree(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2,false);pd=d}else apply()});
  for(const v of['pointerup','pointercancel'])addEventListener(v,e=>{ptr.delete(e.pointerId);pd=0});
  const pick=t=>{const g=t.closest?.('[data-i],[data-id]');if(!g)return;if(g.dataset.id)return go({p:g.dataset.id});const n=T.nodes[g.dataset.i];if(n.id)go({p:n.id});else{ptab='notes';if(S.p===n.child)personPanel(n.child);else go({p:n.child})}};
  s.addEventListener('click',e=>{if(moved<6)pick(e.target)});s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e.target)}});
  s.addEventListener('dblclick',e=>zoomTree(2.2,e.clientX,e.clientY));
  const tip=$('#tip');s.addEventListener('pointermove',e=>{const g=e.target.closest('[data-i]');if(!g||ptr.size||e.pointerType==='touch'){tip.hidden=true;return}const n=T.nodes[g.dataset.i],p=P[n.id];tip.innerHTML=p?`${esc(p.name)}<small>${esc(rel(n.id))} · ${esc(dates(p))}${n.grade!=='Proven'?' · '+esc(n.grade):''}</small>`:n.lead?`${esc(n.lead.name)}<small>Unproven lead</small>`:`${n.role==='father'?'Father':'Mother'} of ${esc(plainName(P[n.child].name))}<small>Not yet found</small>`;tip.hidden=false;tip.style.left=Math.min(innerWidth-tip.offsetWidth-8,e.clientX+14)+'px';tip.style.top=e.clientY+16+'px'});s.addEventListener('pointerleave',()=>tip.hidden=true)}
