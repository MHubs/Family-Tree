const VIEWS=[['tree','Tree'],['artifacts','Artifacts'],['timeline','Timeline'],['places','Places'],['notable','Notable'],['stats','Statistics'],['summary','Summary']];
const mac=/Mac|iPhone|iPad/.test(navigator.platform);$('#searchbtn kbd').textContent=mac?'⌘K':'Ctrl K';
$('#switch').innerHTML=VIEWS.map(([v,n])=>`<button data-view="${v}">${n}</button>`).join('');
const Z=`<div class="pill zoom"><button data-z="-" aria-label="Zoom out">${ICON.minus}</button><button id="zoomv" data-z="0" title="Fit to screen">100%</button><button data-z="+" aria-label="Zoom in">${ICON.plus}</button></div>`,FS=`<button class="pill sq" data-full aria-label="Full screen">${ICON.full}</button>`;
let cur=null;
function tools(){const t=$('#tools'),v=S.view,gens=Math.max(1,...Object.values(P).map(p=>p.gen||0));
  t.innerHTML=(v==='tree'?`<button class="pill" id="leadb" aria-pressed="${T.leads}"><span class="hatch"></span>Leads ${T.leads?'on':'off'}</button><button class="pill" id="genb">${T.max>gens?gens+' generations':T.max+(T.max===1?' generation':' generations')}</button>`:'')+(v==='places'?`<button class="pill" id="yearb">${M.from?`${M.from}–${M.to}`:'All years'}</button>`:'')+(v==='summary'?'<button class="pill" id="dlb">Download</button>':'')+(/tree|places/.test(v)||(v==='artifacts'&&gal==='gallery')?Z:'')+FS;
  const m=$('#topmid');m.hidden=!/artifacts|timeline|stats/.test(v);if(v==='stats')m.innerHTML=[['anc','Ancestors'],['all','Everyone']].map(([x,n])=>`<button data-st="${x}" aria-pressed="${stWho===x}">${n}</button>`).join('');if(v==='artifacts')m.innerHTML=['gallery','index'].map(x=>`<button data-gal="${x}" aria-pressed="${gal===x}">${cap(x)}</button>`).join('');if(v==='timeline')m.innerHTML=[['stories','Stories'],['all','All events']].map(([x,n])=>`<button data-tl="${x}" aria-pressed="${tl===x}">${n}</button>`).join('');
  $('#leadb')?.addEventListener('click',()=>{T.leads=!T.leads;drawTree();tools();apply()});
  $('#genb')?.addEventListener('click',e=>{const el=pop(e.currentTarget,`<div class="gens">${Array.from({length:gens},(_,i)=>i+1).map(g=>`<button data-g="${g}" aria-pressed="${T.max===g||(T.max>gens&&g===gens)}">${g}</button>`).join('')}</div><div class="legend"><span><i style="background:${BR.hubbard.c}"></i>Proven, or lighter if probable</span><span><i class="hatch"></i>Unproven lead</span><span><i class="mtk"></i>Not yet found</span></div>`);el&&(el.onclick=x=>{const g=x.target.dataset.g;if(!g)return;T.max=+g===gens?99:+g;drawTree();closePop();tools();flyTo(fitK())})});
  $('#yearb')?.addEventListener('click',e=>yearPop(e.currentTarget));
  $('#dlb')?.addEventListener('click',e=>{const el=pop(e.currentTarget,'<button class="mi" data-d="pdf">Print, or save as PDF</button><button class="mi" data-d="md">Text file (Markdown)</button>');el&&(el.onclick=x=>{const d=x.target.dataset.d;if(!d)return;closePop();if(d==='md')dl();else print()})});
  if(v==='tree')apply();if(v==='places'&&M.ready)$('#zoomv').textContent=Math.round(M.k/innerWidth*100)+'%';if(v==='artifacts'&&$('#zoomv'))$('#zoomv').textContent=Math.round(col/2.3)+'%'}
function render(){parseHash();if(cur!==S.view){closePop();for(const[v]of VIEWS)$('#v-'+v).hidden=v!==S.view;if(cur&&/place|desk/.test($('#panel').dataset.kind))closePanel();cur=S.view;({tree(){},artifacts:vArtifacts,timeline:vTimeline,places:vPlaces,notable:vNotable,stats:vStats,summary:vSummary})[S.view]();tools()}
  $$('#switch button').forEach(b=>{const on=b.dataset.view===S.view;b.setAttribute('aria-current',on?'page':'false');if(on){const n=$('#switch');n.scrollLeft=b.offsetLeft-(n.clientWidth-b.offsetWidth)/2}});
  if(S.item&&A[S.item])openViewer(S.item);else if(!$('#viewer').hidden)closeViewer();
  if(S.p)personPanel(S.p);else if($('#panel').dataset.kind==='person')closePanel()}
document.addEventListener('click',e=>{const t=e.target,c=s=>t.closest(s);let b;
  if(b=c('[data-view]'))return go({view:b.dataset.view,item:null,p:null});
  if(b=c('[data-tab]')){ptab=b.dataset.tab;return personPanel(S.p)}
  if(c('[data-close]')){if(S.p)go({p:null});M.sel=null;closePanel();if(S.view==='places')pins();return}
  if(b=c('[data-show]')){const id=b.dataset.show;if(S.view!=='tree')go({view:'tree',item:null});if(innerWidth<900){go({view:'tree',item:null,p:null});closePanel()}return setTimeout(()=>showInTree(id),60)}
  if(b=c('[data-a]')){closeSearch();return go({item:b.dataset.a})}
  if(b=c('[data-p]')){closeSearch();closePop();if(b.dataset.p!==S.p)ptab='story';return go({p:b.dataset.p,item:null})}
  if(b=c('[data-place]')){closeSearch();go({view:'places',item:null,p:null});const pl=D.places[b.dataset.place],[x,y]=mer(pl.lat,pl.lon);return setTimeout(()=>{flyMap({x,y,k:Math.max(M.k,60000)});placePanel(b.dataset.place)},80)}
  if(b=c('[data-gal]')){gal=b.dataset.gal;vArtifacts();return tools()}
  if(b=c('[data-st]')){stWho=b.dataset.st;vStats();$('#v-stats').scrollTop=0;return tools()}
  if(b=c('[data-tl]')){tl=b.dataset.tl;vTimeline();$('#v-timeline').scrollTop=0;return tools()}
  if(b=c('[data-z]')){const z=b.dataset.z;if(S.view==='tree')z==='0'?flyTo(fitK()):zoomTree(z==='+'?1.5:1/1.5);if(S.view==='places')z==='0'?flyMap(fitMap()):zoomMap(z==='+'?1.6:1/1.6);if(S.view==='artifacts'){col=z==='0'?230:Math.max(120,Math.min(520,col*(z==='+'?1.25:.8)));vArtifacts();$('#zoomv').textContent=Math.round(col/2.3)+'%'}return}
  if(c('[data-full]'))return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
  if(c('#brand')){if($('#panel').dataset.kind==='desk'&&!$('#panel').hidden)return closePanel();if(S.p)go({p:null});return setTimeout(deskPanel,S.p?40:0)}
  if(c('#searchbtn'))return openSearch();if(t.id==='search')closeSearch()});
/* search */
let hits=[],hi=0,back;const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function openSearch(){back=document.activeElement;$('#search').hidden=false;$('#q').value='';find();$('#q').focus()}
function closeSearch(){if($('#search').hidden)return;$('#search').hidden=true;back?.focus?.()}
function find(){const w=norm($('#q').value).split(/\s+/).filter(Boolean),ok=s=>{const n=norm(s);return w.every(x=>n.includes(x))};
  const ps=Object.values(P).filter(p=>ok([p.name,p.birth?.date,p.birth?.place,p.death?.date,p.death?.place,p.occupation].join(' '))).sort((a,b)=>(a.gen??99)-(b.gen??99)).slice(0,w.length?14:8).map(p=>row(p.id));
  const as=!w.length?[]:D.artifacts.filter(a=>ok([a.title,a.date,a.reference,a.transcription].join(' '))).slice(0,6).map(a=>`<button class="row" data-a="${esc(a.id)}"><img class="sth" src="artifacts/thumbs/${esc(a.file)}" alt=""><span><b>${esc(a.title)}</b><small>Record · ${esc(a.date)}</small></span></button>`);
  const pl=!w.length?[]:Object.keys(D.places).filter(n=>ok(n)&&D.events.some(e=>e.place===n)).slice(0,6).map(n=>`<button class="row" data-place="${esc(n)}"><span class="av pin-i"></span><span><b>${esc(n)}</b><small>Place</small></span></button>`);
  $('#res').innerHTML=[...ps,...as,...pl].join('')||'<p class="quiet">No matches. Try a surname, a town or a year.</p>';hits=$$('.row',$('#res'));hi=0;hits[0]?.classList.add('hi')}
$('#q').addEventListener('input',find);$('#q').addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d&&hits.length){e.preventDefault();hits[hi].classList.remove('hi');hi=(hi+d+hits.length)%hits.length;hits[hi].classList.add('hi');hits[hi].scrollIntoView({block:'nearest'})}if(e.key==='Enter')hits[hi]?.click()});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();return $('#search').hidden?openSearch():closeSearch()}
  if(e.key==='Escape'){if(!$('#search').hidden)closeSearch();else if(popEl)closePop();else if(!$('#viewer').hidden)go({item:null});else if(!$('#panel').hidden){if(S.p)go({p:null});closePanel()}}
  if(e.key==='Enter'&&e.target.matches('tr[data-a]'))go({item:e.target.dataset.a})});
addEventListener('hashchange',render);addEventListener('resize',()=>{if(S.view==='tree'){Object.assign(T,fitK());apply()}if(S.view==='places')drawMap()});
document.fonts.load('16px "Libre Caslon Text"').finally(()=>{initTree();initViewer();render()});
