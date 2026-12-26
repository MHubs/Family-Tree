// Writes research/findings/00-0-0-0-0-round9.json. The name sorts first, so values set here replace earlier ones.
const fs=require('fs');const J='john-hubbard-1655',M='mary-unknown-hubbard-1660',I='isaac-hubbard-1701',T='src-hub-jacobus',GL='Glastonbury, Connecticut';
const o={people:[],parentage:[],marriages:[],events:[],sources:[],artifacts:[],leads:[],places:[],openSlots:[],searchLog:[]};
const D=(date,place)=>({date,place,sources:[T]});
[['john-hubbard-1685','John Hubbard Jr. of Glastonbury','M',D('about 1685',''),D('1756',GL),'Probable'],
['jonathan-hubbard-1688','Jonathan Hubbard of Bolton','M',D('about 1688',''),D('1720','Bolton, Connecticut'),'Probable'],
['hannah-hubbard-smith-1690','Hannah Hubbard','F',D('about 1690',''),null,'Probable'],
['ephraim-hubbard-1695','Deacon Ephraim Hubbard','M',D('about 1695',GL),D('14 Sep 1780',GL),'Proven'],
['david-hubbard-1697','Captain David Hubbard','M',D('about 1697',GL),D('15 Oct 1760',GL),'Proven']].forEach(([id,name,sex,birth,death,g])=>{
 o.people.push({id,name,sex,living:false,birth,...(death?{death}:{})});
 o.parentage.push({child:id,father:J,mother:M,fatherGrade:g,motherGrade:'Probable',why:g==='Proven'?'Deeds abstracted by Jacobus name him as John’s son or as Isaac’s brother.':'Jacobus’s account of the family.',sources:[T]})});
o.places.push({name:'Bolton, Connecticut',lat:41.77,lon:-72.43});
o.parentage.push({child:I,father:J,mother:M,fatherGrade:'Proven',motherGrade:'Probable',
why:'Three deeds, as abstracted by Jacobus. In 1725 John gave land to “his son, Isaac Hubbard”. In 1735 Isaac named his father as John Hubbard, Sr., and dealt with his brothers David and Ephraim. In 1736 “Isaac Hubbard, Sr.” gave land to his minor son Isaac, whom a will identifies as the captain’s son; if an older Isaac had been living there, the captain would not have been the “Sr.” John was about 46 when Isaac was born and Mary about 41, with other children born about 1695 and 1697. The deeds themselves have not been seen.',sources:[T,'src-hub-judd']});
o.people.push({id:I,notes:'His birth year comes from his gravestone, which gives his age as 62 in 1763. Older books put another Isaac, born in 1679 and husband of Hannah Dickinson, between him and John. No record of that man has been found.'});
o.leads.push({id:'lead-hub-dickinson',child:I,role:'mother',name:'Hannah Dickinson',dates:'1684–',grade:'Disproven',
claim:'Family story: an Isaac Hubbard married a Dickinson related to Emily Dickinson. Day (1895) and the Dickinson genealogy (1955) say an Isaac born in 1679 married Hannah, daughter of Nehemiah Dickinson, about 1700, and make them the parents of Captain Isaac. That would add a generation between Captain Isaac and John.',
caution:'The deeds make Captain Isaac John’s own son. The story also fails on its dates: Hannah was born on 6 September 1684, so she was 16 or younger when Isaac was born, and she married Benjamin Church in 1714 although her supposed husband was receiving land in 1725. Judd lists only the Church marriage.',
settle:'Glastonbury Deeds, volume 4, pages 30, 171 and 203. FamilySearch film 8299005 has them, but only at a FamilySearch Center or affiliate library.',
sources:['src-hub-day','src-hub-dickinson','src-hub-goodrich',T,'src-hub-judd']});
const log=(question,checked,result,detail)=>o.searchLog.push({question,checked,result,detail});
log('Is a generation missing between John Hubbard (1655) and Captain Isaac (about 1701)?','Jacobus’s 1951 article in full; Day, Judd and the Dickinson and Goodrich genealogies; Manwaring’s probate digest; FamilySearch index, Isaac Hubbard, Hartford County, 1675–1765, and Hannah Dickinson with a Hubbard husband, marriages 1698–1712, first page of results each.','No','No record of an older Isaac in Glastonbury was found. The books that include him give no record for him.');
log('What do the original Glastonbury deeds say?','FamilySearch full-text search, two searches, 1700–1745; the catalogue entry for land records volumes 4–5, film 8299005.','Not read','The film can be viewed only at a FamilySearch Center or affiliate library.');
o.openSlots.push({person:I,missing:'original deeds',nextRecord:'Glastonbury Deeds vol. 4, pp. 30, 171 and 203, on FamilySearch film 8299005 at a FamilySearch Center or affiliate library.'});
fs.writeFileSync('research/findings/00-0-0-0-0-round9.json',JSON.stringify(o,null,1));
let n=fs.readFileSync('research/narrative.md','utf8').replace(/\r/g,'');
if(!n.includes('He was about 46')){const r=(a,b)=>{if(!n.includes(a))throw Error('missing: '+a);n=n.replace(a,()=>b)};
r('after eight rounds of research','after nine rounds of research');
r('but Hannah Dickinson married Benjamin Church in 1714.[^src-hub-judd]\n',`but Hannah Dickinson married Benjamin Church in 1714.[^src-hub-judd] She was born in September 1684, so she was only sixteen or so when Captain Isaac was born.

John was not young when Isaac arrived. He was about 46, and his wife Mary about 41. But Isaac was the youngest of six known children, and the two before him were born about 1695 and 1697.[^src-hub-jacobus] Late fathers run in this family: the [Rev. Isaac](@isaac-george-hubbard-1818) was born when his father was 47, and [Dr. William](@william-stimpson-hubbard-1866) when his was 48.
`);fs.writeFileSync('research/narrative.md',n)}
