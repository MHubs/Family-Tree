// Builds site/data/map.js from Natural Earth GeoJSON. Usage: node tools/map.js <folder with ne_10m_*.json>
const fs=require('fs'),path=require('path'),dir=process.argv[2];
const read=f=>JSON.parse(fs.readFileSync(path.join(dir,f+'.json'),'utf8')).features;
const fine=[[-80,-66,38,46.5]],mid=[[-98,-52,28,54],[-11,3,49,60]];
const inb=(p,bs)=>bs.some(b=>p[0]>b[0]&&p[0]<b[1]&&p[1]>b[2]&&p[1]<b[3]);
const tol=p=>inb(p,fine)?.003:inb(p,mid)?.02:.25;
const merc=p=>{const la=Math.max(-84,Math.min(84,p[1]))*Math.PI/180;return[(p[0]+180)/360,(1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2]};
function simp(pts){const out=[pts[0]];let l=pts[0];for(let i=1;i<pts.length-1;i++){const p=pts[i];if(Math.hypot(p[0]-l[0],p[1]-l[1])>=tol(p)){out.push(p);l=p}}out.push(pts[pts.length-1]);return out}
const enc=pts=>{let px=0,py=0;return pts.map(p=>{const m=merc(p),x=Math.round(m[0]*1e6),y=Math.round(m[1]*1e6),r=(x-px)+','+(y-py);px=x;py=y;return r}).join(' ')};
function polys(fs_,min){const o=[];for(const f of fs_){const g=f.geometry;if(!g)continue;for(const poly of g.type==='Polygon'?[g.coordinates]:g.coordinates)for(const ring of poly){const s=simp(ring);const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);const d=Math.max(Math.max(...xs.slice(0,5000))-Math.min(...xs.slice(0,5000)),Math.max(...ys.slice(0,5000))-Math.min(...ys.slice(0,5000)));if(s.length>3&&d>min(ring[0]))o.push(enc(s))}}return o}
function lines(fs_,ok){const o=[];for(const f of fs_){const g=f.geometry;if(!g)continue;for(const l of g.type==='LineString'?[g.coordinates]:g.coordinates)if(ok(f,l))o.push(enc(simp(l)))}return o}
const land=polys(read('ne_10m_land'),p=>inb(p,fine)?.01:inb(p,mid)?.05:.8);
const lakes=polys(read('ne_10m_lakes').filter(f=>true),p=>inb(p,fine)?.05:inb(p,mid)?.2:2);
const states=lines(read('ne_10m_admin_1_states_provinces_lines'),(f,l)=>inb(l[0],[[-125,-52,24,54]])&&/USA|CAN/.test(f.properties.ADM0_A3||f.properties.adm0_a3||''));
const borders=lines(read('ne_10m_admin_0_boundary_lines_land'),()=>true);
const js='window.MAP='+JSON.stringify({land,lakes,states,borders})+';';fs.writeFileSync(path.join(__dirname,'../site/data/map.js'),js);console.log((js.length/1e6).toFixed(2)+' MB',land.length,lakes.length,states.length,borders.length);
