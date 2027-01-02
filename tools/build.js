// Merges research/findings/*.json + research/narrative.md into site/data/data.js.
// Refuses to build if a living person has details, or a proven/probable link has no source.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..'),F=path.join(root,'research/findings'),ART=path.join(root,'site/artifacts');
const ROOT='maxwell-stimpson-hubbard';
const errors=[],warn=[];
const D={people:{},parentage:{},marriages:[],events:[],sources:{},artifacts:[],leads:[],places:{},openSlots:[],searchLog:[]};
const empty=v=>v==null||v===''||(typeof v==='object'&&!Object.keys(v).length);
for(const f of fs.readdirSync(F).filter(f=>f.endsWith('.json')).sort()){
  let j;try{j=JSON.parse(fs.readFileSync(path.join(F,f),'utf8'))}catch(e){errors.push(f+': '+e.message);continue}
  for(const p of j.people||[]){const q=D.people[p.id]??={id:p.id};for(const k in p)if(empty(q[k]))q[k]=p[k];}
  for(const p of j.parentage||[]){const q=D.parentage[p.child]??={child:p.child};for(const k in p)if(empty(q[k]))q[k]=p[k];}
  for(const m of j.marriages||[]){const o=D.marriages.find(x=>[x.a,x.b].sort().join()===[m.a,m.b].sort().join());if(o){for(const k in m)if(empty(o[k]))o[k]=m[k]}else D.marriages.push({...m})}
  for(const s of j.sources||[]){const q=D.sources[s.id]??={};for(const k in s)if(empty(q[k]))q[k]=s[k]}
  for(const p of j.places||[])D.places[p.name]??={lat:p.lat,lon:p.lon};
  for(const k of ['events','artifacts','leads'])for(const x of j[k]||[])if(!D[k].some(y=>y.id===x.id))D[k].push({...x});
  for(const k of ['openSlots','searchLog'])for(const x of j[k]||[])D[k].push({...x,file:f.replace(/\.json$/,'')});
}
const P=D.people,yr=s=>{const m=String(s||'').match(/\b(1[0-9]{3}|20\d\d)\b/);return m?+m[1]:null};
// merged openSlots: drop those already filled
D.openSlots=D.openSlots.filter(o=>{const q=D.parentage[o.person];if(!q||!/father|mother|parent/.test(o.missing))return true;const wantF=/father|parent/.test(o.missing),wantM=/mother|parent/.test(o.missing);return (wantF&&!q.father)||(wantM&&!q.mother)});
// privacy
for(const p of Object.values(P)){
  if(p.living===undefined){errors.push(`person ${p.id}: living not stated`);p.living=true}
  const by=yr(p.birth?.date);if(!p.living&&!p.death&&by&&by>1926)warn.push(`${p.id}: marked dead without a death record`);
  if(p.living)P[p.id]={id:p.id,name:p.name,sex:p.sex,living:true};
}
const isL=id=>P[id]?.living;
D.events=D.events.filter(e=>{if((e.people||[]).length&&e.people.every(isL)){warn.push('dropped event about living people: '+e.id);return false}return true});
D.marriages.forEach(m=>{if(isL(m.a)||isL(m.b)){delete m.date;delete m.place}});
// refs
const need=(ok,msg)=>{if(!ok)errors.push(msg)};
const src=(a,w)=>(a||[]).forEach(s=>need(D.sources[s],`${w}: unknown source ${s}`));
const per=(a,w)=>(a||[]).forEach(s=>need(P[s],`${w}: unknown person ${s}`));
for(const p of Object.values(P))for(const k of ['birth','death','burial'])if(p[k]){src(p[k].sources,p.id+' '+k);if(p[k].date&&!(p[k].sources||[]).length)errors.push(`${p.id} ${k}: date has no source`)}
for(const q of Object.values(D.parentage)){per([q.child,q.father,q.mother].filter(Boolean),'parentage');src(q.sources,'parentage '+q.child);need((q.sources||[]).length,`parentage ${q.child}: no source`);
  for(const r of ['father','mother'])if(q[r]){need(/^(Proven|Probable|Possible|Unresolved|Disproven)$/.test(q[r+'Grade']),`parentage ${q.child}: bad ${r} grade`);
    const a=yr(P[q[r]]?.birth?.date),b=yr(P[q.child]?.birth?.date);if(a&&b&&(b-a<14||b-a>(r==='mother'?52:80)))warn.push(`age check: ${q[r]} was ${b-a} at birth of ${q.child}`);
    const d=yr(P[q[r]]?.death?.date);if(d&&b&&b>d+1)warn.push(`date check: ${q.child} born ${b} after ${r} died ${d}`)}}
D.marriages.forEach(m=>{per([m.a,m.b],'marriage');src(m.sources,`marriage ${m.a}+${m.b}`)});
D.artifacts=D.artifacts.filter(a=>{per(a.people,a.id);src([a.source].filter(Boolean),a.id);const ok=fs.existsSync(path.join(ART,a.file));if(!ok)errors.push(`${a.id}: image missing ${a.file}`);return ok});
const artIds=new Set(D.artifacts.map(a=>a.id));
D.artifacts.forEach(a=>a.related=(a.related||[]).filter(r=>artIds.has(r)));
D.events.forEach(e=>{per(e.people,e.id);src(e.sources,e.id);need((e.sources||[]).length,e.id+': event has no source');if(e.artifact&&!artIds.has(e.artifact)){warn.push(`${e.id}: artifact ${e.artifact} missing`);e.artifact=null}});
D.leads.forEach(l=>{per([l.child],l.id);src(l.sources,l.id)});
D.openSlots.forEach(o=>per([o.person],'openSlot'));
// notable tab: research/notable.json, written by tools/notable.js
const nb=path.join(root,'research/notable.json');D.notable={cousins:[],voyages:[],leaders:[]};
if(fs.existsSync(nb)){const j=JSON.parse(fs.readFileSync(nb,'utf8'));for(const s of j.sources)D.sources[s.id]??=Object.fromEntries(Object.entries(s).filter(([k])=>k!=='id'));
  for(const k of ['cousins','voyages','leaders'])D.notable[k]=j[k];
  for(const c of j.cousins){per([c.person||c.via],'notable '+(c.name||c.person));if(!c.person){src(c.sources,'notable '+c.name);need((c.sources||[]).length,`notable ${c.name}: no source`);need(!!c.line!==!!c.steps,`notable ${c.name}: needs a line or a number of steps`)}}
  for(const x of [...j.voyages.flatMap(v=>v.people),...j.leaders]){per([x.person],'notable');src(x.sources,'notable '+x.person);need(x.sources.length,`notable ${x.person}: no source`);need(!isL(x.person),`notable ${x.person}: living`)}}
// implied events
const has=(t,id)=>D.events.some(e=>e.type===t&&e.people.includes(id));
const verb={birth:'Birth',death:'Death',burial:'Burial'};
for(const p of Object.values(P))for(const k in verb)if(p[k]&&(p[k].date||p[k].place)&&!has(k,p.id)&&(k!=='burial'||p[k].place))D.events.push({id:`auto-${k}-${p.id}`,type:k,date:p[k].date||'',year:yr(p[k].date)??(k==='burial'?yr(p.death?.date):null),place:p[k].place||'',people:[p.id],title:`${verb[k]} of ${p.name}`,text:'',sources:p[k].sources||[],auto:true});
for(const m of D.marriages)if(m.date&&!D.events.some(e=>e.type==='marriage'&&e.people.includes(m.a)&&e.people.includes(m.b)))D.events.push({id:`auto-m-${m.a}-${m.b}`,type:'marriage',date:m.date,year:yr(m.date),place:m.place||'',people:[m.a,m.b],title:`Marriage of ${P[m.a]?.name} and ${P[m.b]?.name}`,text:'',sources:m.sources||[],auto:true});
const mon={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
const key=e=>{const m=String(e.date).match(/(?:(\d{1,2}) )?([A-Za-z]{3})[a-z]* \d{4}/);return (e.year??9999)*400+(m&&mon[m[2].toLowerCase()]?mon[m[2].toLowerCase()]*32+(+m[1]||0):0)};
D.events.sort((a,b)=>key(a)-key(b));
for(const e of D.events)if(e.place&&!D.places[e.place])warn.push('no coordinates: '+e.place);
// ancestors: branch + generation
const branchOf=['hubbard','bright','bemis','boucher'];
(function walk(id,g,n){const p=P[id];if(!p||g>30)return;if(p.gen===undefined||g<p.gen){p.gen=g;p.branch=g<1?null:g===1?(n&1?'bemis':'hubbard'):branchOf[(n>>(g-2))&3]}const q=D.parentage[id];if(!q)return;
  const live=r=>q[r]&&!/Disproven|Unresolved/.test(q[r+'Grade']);if(live('father'))walk(q.father,g+1,n*2);if(live('mother'))walk(q.mother,g+1,n*2+1)})(ROOT,0,1);
for(let i=0;i<4;i++){for(const q of Object.values(D.parentage)){const c=P[q.child];if(c&&!c.branch&&c.gen===undefined){const x=P[q.father]?.branch||P[q.mother]?.branch;if(x)c.branch=x}}for(const m of D.marriages){const a=P[m.a],b=P[m.b];if(!a||!b)continue;if(!a.branch&&a.gen===undefined&&b.branch)a.branch=b.branch;if(!b.branch&&b.gen===undefined&&a.branch)b.branch=a.branch}}
// images
fs.mkdirSync(path.join(ART,'thumbs'),{recursive:true});
for(const a of D.artifacts){const s=path.join(ART,a.file),t=path.join(ART,'thumbs',a.file);if(!fs.existsSync(t)||fs.statSync(t).mtimeMs<fs.statSync(s).mtimeMs)execFileSync('ffmpeg',['-v','error','-y','-i',s,'-vf',"scale='min(560,iw)':-1",'-q:v','4',t]);
  const d=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',s]).toString().trim().split(',');a.w=+d[0];a.h=+d[1]}
const nf=path.join(root,'research/narrative.md');D.narrative=fs.existsSync(nf)?fs.readFileSync(nf,'utf8').replace(/\r/g,''):'';
for(const m of D.narrative.matchAll(/\[\^([\w-]+)\]/g))need(D.sources[m[1]],'narrative: unknown source '+m[1]);
for(const m of D.narrative.matchAll(/!\[.*?\]\(([\w-]+)\)/g))need(artIds.has(m[1]),'narrative: unknown artifact '+m[1]);
for(const m of D.narrative.matchAll(/\]\(@([\w-]+)\)/g))need(P[m[1]],'narrative: unknown person '+m[1]);
D.root=ROOT;D.built=new Date().toISOString().slice(0,10);
warn.forEach(w=>console.log('warn  '+w));errors.forEach(e=>console.log('ERROR '+e));
const strict=!process.argv.includes('--draft');
if(errors.length&&strict){console.log(`${errors.length} errors; site data NOT written`);process.exit(1)}
fs.writeFileSync(path.join(root,'site/data/data.js'),'window.DATA='+JSON.stringify(D).replace(/</g,'\\u003c')+';');
const anc=Object.values(P).filter(p=>p.gen>0);
console.log(`built: ${Object.keys(P).length} people (${anc.length} ancestors, ${Math.max(0,...anc.map(p=>p.gen))} generations back), ${D.events.length} events, ${D.artifacts.length} artifacts, ${Object.keys(D.sources).length} sources, ${D.leads.length} leads`);
