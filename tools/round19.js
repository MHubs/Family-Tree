// Round 18: aunts, uncles and cousins; Foote's will; the Hay side. Run: node tools/round18.js && node tools/build.js
const fs=require('fs');const acc='2026-12-30',FS='https://www.familysearch.org/ark:/61903/3:1:',G='Proven',B='Probable';
const NY=', New York',DU='Durham'+NY,CO='Conesville'+NY,SB='Saybrook, Connecticut',GU='Guilford, Connecticut',IX='https://www.familysearch.org/en/search/record/results';
const o={people:[],parentage:[],marriages:[],events:[],sources:[],artifacts:[],leads:[],places:[],openSlots:[],searchLog:[]};
const S=(id,title,date,repository,reference,url,quote,level,type)=>{o.sources.push({id:'src-r19-'+id,title,type,date,repository,reference,url,level,quote,accessed:acc});return'src-r19-'+id};
const F=(id,title,date,ref,code,quote,type='will')=>S(id,title,date,'FamilySearch',ref,FS+code,quote,'original image',type),bk=(id,title,date,reference,url,quote)=>S(id,title,date,'Internet Archive',reference,'https://archive.org/details/'+url,quote,'published book','book');
const NP=(id,name,sex,x)=>o.people.push({id,name,sex,living:false,branch:'hubbard',...x});
const log=(question,checked,result,detail)=>o.searchLog.push({question,checked,result,detail});
const lead=(id,child,name,grade,claim,caution,settle,sources)=>o.leads.push({id:'lead-r19-'+id,child,role:'other',name,dates:'',grade,claim,caution,settle,sources});
const A=(slug,file,title,date,place,src,summary,facts,people)=>{const x=o.sources.find(x=>x.id===src);o.artifacts.push({id:'art-r19-'+slug,file:file+'.jpg',title,date,reference:x.reference,imageNumber:x.url.split('3:1:')[1]||'',summary,facts,transcription:x.quote,translation:null,people,place,source:src,related:[]})};
const E=(slug,date,year,place,people,title,text,sources,art)=>o.events.push({id:'ev-r19-'+slug,type:'other',date,year,place,people,title,text,sources,...(art?{artifact:'art-r19-'+art}:{}),story:true});
const P=(child,father,mother,fg,mg,why,sources)=>o.parentage.push({child,father,mother,fatherGrade:father?fg:'Unresolved',motherGrade:mother?mg:'Unresolved',why,sources});
const M=(a,b,date,place,grade,why,sources)=>o.marriages.push({a,b,date,place,grade,why,sources});
const live=(id,name,sex,branch)=>o.people.push({id,name,sex,living:true,branch});
const X=(id,title,date,ref,quote)=>S(id,title,date,'FamilySearch',ref+'; index entry only',IX,quote,'index','index');


const slot=(person,missing,nextRecord)=>o.openSlots.push({person,missing,nextRecord});
const EN=', England',BT='Burlington, Vermont',NM='New Mount Calvary Cemetery, Burlington, Vermont',RA='Ramsey, Essex'+EN,GB='Great Bentley, Essex'+EN,WR='Wrabness, Essex'+EN,ET='Etton, Yorkshire'+EN,CB='Cherry Burton, Yorkshire'+EN,DG='Dengie, Essex'+EN;

// Joanne and Dylan
const ark=(id,t,d,ref,code,q)=>S(id,t,d,'FamilySearch',ref+'; index entry only','https://www.familysearch.org/ark:/61903/1:1:'+code,q,'index','index');
const jd=ark('joanne-death','Death of Joanne R. Rathe Bemis','25 Oct 2008','Vermont, Vital Records, 1760–2008','KN3V-468','Joanne R Rathe Bemis, born 14 November 1965, died 25 October 2008 at Williston, Chittenden County. Parents Louis P. Rathe and Suzanne Tougas; husband Michael Bemis.');
const jg=ark('joanne-grave','Burial of Joanne Laura Rathe Bemis','2008','Find a Grave Index','4KVS-1VN2','Joanne Laura Rathe Bemis, 14 November 1965 – 25 October 2008, New Mount Calvary Cemetery, Burlington.');
const db=ark('dylan-birth','Birth of Dylan Michael Bemis','14 Dec 1992','Vermont, Vital Records, 1760–2008','KNMF-WQ1','Dylan Michael Bemis, born 14 December 1992 at Burlington. Parents Michael Bemis and Joanne Rathe.');
const dg=ark('dylan-grave','Burial of Dylan Michael Bemis','2015','Find a Grave Index','4KVS-1X3Z','Dylan Michael Bemis, 1992 – 27 May 2015, New Mount Calvary Cemetery, Burlington.');
const dn='src-r18-dylan-notice';
NP('joanne-bemis','Joanne Laura Rathe','F',{branch:'bemis',birth:{date:'14 Nov 1965',place:BT,sources:[jd,jg]},death:{date:'25 Oct 2008',place:'Williston, Vermont',sources:[jd,jg]},burial:{date:'after 25 Oct 2008',place:NM,sources:[jg]},story:'Joanne was Mike Bemis’s first wife and the mother of Dylan and Erik. She died at 42. She and Dylan are buried in the same cemetery in Burlington.',notes:'The birthplace is garbled in the state index. Burlington comes from a summary of her Find a Grave page.'});
NP('dylan-bemis','Dylan Michael Bemis','M',{branch:'bemis',birth:{date:'14 Dec 1992',place:BT,sources:[db]},death:{date:'27 May 2015',place:'Newport, Vermont',sources:[dg,dn]},burial:{date:'after 27 May 2015',place:NM,sources:[dg]},story:'Dylan was the son of Mike and Joanne. He died at 22 and is buried in the same cemetery as his mother.',notes:'The place of death comes from a search summary of his newspaper obituary, not from the page itself.'});
NP('louis-p-rathe','Louis P. Rathe','M',{branch:'bemis'});NP('suzanne-tougas-rathe','Suzanne Tougas','F',{branch:'bemis'});
P('joanne-bemis','louis-p-rathe','suzanne-tougas-rathe',B,B,'The index of her death record names both parents. The record itself has not been seen.',[jd]);
M('louis-p-rathe','suzanne-tougas-rathe','','',B,'Named together as Joanne’s parents.',[jd]);

// Marvin
const mv=(id,page,t,d,q)=>bk('marvin-'+id,t,d,'W. T. R. Marvin, The English Ancestry of Reinold and Matthew Marvin, Boston 1900, '+page,'englishancestryo00marv',q);
const w1=mv('will-1554','pp. 78–79, printing the will in full from the original at Somerset House','Will of Raynold Marven of Ramsey','22 Dec 1554','“Item I gyve to Edwarde my Sonne a tenament lying in Wrabnes with ye landes therto be longyng bothe free and copye after the decesse of hys mother”');
const w2=mv('will-1615','pp. 112–115, printing the will in full from the original at Somerset House','Will of Edward Marvin of Great Bentley','13 Nov 1615, proved 17 Jan 1616','“Item I geve & bequethe unto Mathewe my sonne my howsse that I nowe dwelle in wth all the Landes thare unto belonging Called Edons alles Dreybrockes”');
const mb=mv('children','pp. 110–111 and 158–159, using the Great Bentley register','The children of Edward Marvin','baptisms 1593–1600','“Matthew, bap. at Great Bentley, 26 March, 1599/1600”. In April 1635 Matthew Marvin sailed for New England in the Increase.');
const mr=mv('reinold','pp. 75–78','Reinold Marvin of Ramsey','about 1514 – about 1554','“Reinold married Johan —, who survived him and was made sole executrix of his Will.” He was taxed at Ramsey in 1540.');
const mg=mv('guess','pp. 30–31','The author’s guess at Reinold’s father','1900','“… leaving the correctness of the conjecture to be proved or disproved by future investigation”');
NP('matthew-marvin','Matthew Marvin','M',{birth:{date:'baptised 26 Mar 1600',place:GB,sources:[mb]},death:{date:'about 1680',place:'Norwalk, Connecticut',sources:[mb]},story:'Matthew was fifteen when his father left him the family house at Great Bentley. He sailed on the Increase in April 1635 with his wife and five children, and was one of the earliest settlers of Hartford. He moved to Norwalk about 1650.',notes:'His will is dated 20 December 1678 and the exact date of death is not known.'});
NP('edward-marvin-great-bentley','Edward Marvin','M',{birth:{date:'about 1550',place:'Essex'+EN,sources:[mr,w1]},death:{date:'between 13 Nov 1615 and 17 Jan 1616',place:GB,sources:[w2]},story:'Edward was a small child when his father’s will gave him a house at Wrabness. Sixty years later he left his own “howsses & Landes” there to his eldest son. He signed his will with a mark.'});
NP('margaret-marvin-great-bentley','Margaret, wife of Edward Marvin','F',{notes:'Her maiden name is not known. She outlived Edward, who had two of his sons pay her six pounds a year each.'});
NP('reinold-marvin-ramsey','Reinold Marvin','M',{birth:{date:'about 1514',place:'England',sources:[mr]},death:{date:'after 22 Dec 1554',place:RA,sources:[w1,mr]},occupation:'Yeoman',story:'Reinold farmed at Ramsey, near Harwich. His will gave each of his three sons a house and land, left money to mend Ramsey bridge, and gave a ewe to each of three maids. He signed it “Rynalde mervyn”.',notes:'The will has no date of probate, but it is recorded among wills of December 1554. The book leaves open the chance that he lived a few years longer.'});
NP('johan-marvin-ramsey','Johan, wife of Reinold Marvin','F',{notes:'Her maiden name is not known.'});
P('matthew-marvin','edward-marvin-great-bentley','margaret-marvin-great-bentley',B,B,'Edward’s will, printed in full, names his son Mathewe, and the register has the baptism in 1600. The settler Matthew matches by name and age, and his brother Reinold, also in the will, came to Connecticut too. The original will and register have not been read.',[w2,mb]);
P('edward-marvin-great-bentley','reinold-marvin-ramsey','johan-marvin-ramsey',B,B,'Reinold gave his son Edward a house and land at Wrabness in 1554. Edward of Great Bentley owned land at Wrabness in 1615. Reinold’s will calls Johan “hys mother”. The original wills have not been read.',[w1,w2]);
M('edward-marvin-great-bentley','margaret-marvin-great-bentley','before 1593','',B,'Edward’s will names his wife Margaret.',[w2]);
M('reinold-marvin-ramsey','johan-marvin-ramsey','before 1554','',B,'Reinold’s will names his wife Johan.',[w1]);
const ms=(id,name,sex,x,why,src)=>{NP(id,name,sex,x);P(id,'edward-marvin-great-bentley','margaret-marvin-great-bentley',B,B,why||'Named in Edward’s will of 1615.',src||[w2])};
ms('edward-marvin-wrabness','Edward Marvin the younger','M',{});ms('thomas-marvin-ramsey','Thomas Marvin','M',{});ms('richard-marvin-bentley','Richard Marvin','M',{});ms('robert-marvin-bentley','Robert Marvin','M',{});
ms('john-marvin-1593','John Marvin','M',{birth:{date:'baptised 7 Jun 1593',place:GB,sources:[mb]},notes:'He is not in his father’s will and probably died young.'},'Great Bentley register, as printed.',[mb]);
ms('reinold-marvin-lyme','Reinold Marvin of Lyme','M',{birth:{date:'baptised 7 Jun 1593',place:GB,sources:[mb]},death:{date:'1662',place:'Lyme, Connecticut',sources:[mb]},story:'Reinold followed his brother Matthew to Connecticut and lived at Hartford, Farmington and Lyme.'},'Named in Edward’s will, and in the register as printed.',[w2,mb]);
ms('elizabeth-marvin-hayes','Elizabeth Marvin','F',{notes:'She married John Hayes, her father’s executor.'});
const rs=(id,name,sex)=>{NP(id,name,sex,{});P(id,'reinold-marvin-ramsey','johan-marvin-ramsey',B,B,'Named in Reinold’s will of 1554, as printed.',[w1])};
rs('richard-marvin-ramsey','Richard Marvin of Ramsey','M');rs('john-marvin-ramsey','John Marvin of Ramsey','M');rs('audre-marvin','Audre Marvin','F');rs('margere-marvin','Margere Marvin','F');rs('barbara-marvin','Barbara Marvin','F');
lead('marvin-father','reinold-marvin-ramsey','John Marvin, and Roger Marvin of Ipswich','Unresolved','The 1900 book suggests that Reinold’s father was a John, born about 1480, and that John descended from Roger Marvin, who made his will at Ipswich in 1475.','The author calls this a conjecture. Even the first name of Reinold’s father is a guess, so none of these men are in the tree.','Wills or manor court rolls at Ramsey or Harwich, 1500–1555, naming Reinold, John, Thomas and Christian as children.',[mg]);

// Lothrop
const lo=(id,page,t,d,q)=>bk('lothrop-'+id,t,d,'E. B. Huntington, A Genealogical Memoir of the Lo-Lathrop Family, Ridgefield 1884, '+page,'genealogicalmemo00byuhunt',q);
const l1=lo('robert-will','pp. 15–17, abstract','Will of Robert Lowthroppe of Cherry Burton','16 Jul 1558, proved at York 20 Oct 1558','“To wife Ellen, during widowhood, and then to son Thomas all leases and terms of years of his two ‘fermolds’ in Burton and Rainthorpe.”');
const l2=lo('thomas-will','pp. 17–18, abstract','Will of Thomas Lowthropp of Etton','5 Oct 1606, proved 13 Jan 1607','“Robert, all my freehold land in So. Dalton and Walkinton.” The book adds: “neither of the sons who were educated is named in the will.”');
const l3=lo('etton','pp. 17–19','Children of Thomas Lowthropp in the Etton register','1568–1605','“John, baptized in Etton, Dec. 20, 1584, and became the pioneer and founder of the LOTHROP-LATHROP family in America.”');
const l4=lo('ellen-will','p. 15, summary','Will of Ellen Lowthroppe','1572','“The names preserved to us in this will are the eldest son Thomas, and his children Robert, Elizabeth, and Isabell …”');
const l5=lo('john-elder','p. 15','John Lowthroppe of Cherry Burton','1545','In the 37th year of Henry VIII “he appears on a Yorkshire subsidy roll, assessed twice as much as any other inhabitant of the parish.”');
const l6=lo('thomas-barnstable','p. 38, quoting his father’s own church record','Marriage of Thomas Lothrop and the widow Ewer','11 Dec 1639','“My sonn Thomas and brother Larnett’s daughter, widow Ewer, were married in the Bay (Boston) Dec. 11, 1639.”');
const ws=S('lothrop-web','Modern web trees for John Lothrop','read 2026','WikiTree and others','Seen only as search summaries','https://www.wikitree.com/wiki/Lothrop-3','Summary: they agree on the 1584 baptism and on Thomas, Robert and John, but give his mother several different names.','search summary','website');
NP('john-lothrop-minister','Rev. John Lothrop','M',{birth:{date:'baptised 20 Dec 1584',place:ET,sources:[l3]}});
NP('thomas-lothrop-barnstable','Thomas Lothrop','M',{death:{date:'1707',place:'Barnstable, Massachusetts',sources:[l6]}});
P('thomas-lothrop-barnstable','john-lothrop-minister',null,G,'','John’s own church record, as printed, calls him “My sonn Thomas” in 1637 and 1639, and his will names Thomas as his eldest son.',[l6,'src-r5-hinckley-cbr']);
M('thomas-lothrop-barnstable','sarah-learned','11 Dec 1639','Boston, Massachusetts',B,'His father’s church record, as printed.',[l6]);
NP('thomas-lowthropp-etton','Thomas Lowthropp','M',{birth:{date:'before 1558',place:CB,sources:[l1,l3]},death:{date:'between 5 Oct 1606 and 13 Jan 1607',place:ET,sources:[l2]},story:'Thomas farmed at Etton, a few miles from Beverley. He married three times and had more than twenty children baptised or named. In 1558 his father left him a dapple grey gelding, a coat of mail, a battle axe and a steel cap.',notes:'Web trees give his birth as about 1536. No record has been seen for that.'});
NP('mary-lowthropp-etton','Mary, second wife of Thomas Lowthropp','F',{burial:{date:'6 Jan 1588',place:ET,sources:[l3]},notes:'Her maiden name is not known. Web trees offer several.'});
NP('robert-lowthroppe-cherry-burton','Robert Lowthroppe','M',{death:{date:'between 16 Jul and 20 Oct 1558',place:CB,sources:[l1]},story:'Robert had land in several villages near Beverley. His will hands out horses, cows, pewter, a buckskin doublet and two violet jackets. He left five shillings to the church for forgotten tithes.'});
NP('ellen-lowthroppe-cherry-burton','Ellen, wife of Robert Lowthroppe','F',{death:{date:'about 1572',place:CB,sources:[l4]},notes:'Her maiden name is not known. She had a sister Margaret.'});
NP('john-lowthroppe-cherry-burton','John Lowthroppe','M',{story:'John was taxed at Cherry Burton in 1545 at twice the rate of anyone else in the parish.',notes:'Nothing is known of his parents.'});
P('john-lothrop-minister','thomas-lowthropp-etton','mary-lowthropp-etton',B,B,'The book prints his baptism at Etton in 1584, while Mary was Thomas’s wife. It identifies him with the minister, who studied at Queens’ College, Cambridge, as did his brother Thomas. His father’s will does not name him. The register has not been read.',[l3,l2]);
P('thomas-lowthropp-etton','robert-lowthroppe-cherry-burton','ellen-lowthroppe-cherry-burton',B,B,'Robert’s will of 1558 and Ellen’s of 1572 both name a son Thomas. Robert left Thomas land at Walkington, and Thomas of Etton left land at Walkington to his own son. The wills were read only as printed abstracts.',[l1,l2,l4]);
P('robert-lowthroppe-cherry-burton','john-lowthroppe-cherry-burton',null,'Possible','','The 1884 book says so, but prints no record that names Robert’s father. Its evidence is that John was the chief taxpayer in the same parish in 1545.',[l5]);
M('thomas-lowthropp-etton','mary-lowthropp-etton','about 1575','',B,'The book lists her as his second wife. His first wife was buried in July 1574 and their first child was baptised in July 1576.',[l3]);
M('robert-lowthroppe-cherry-burton','ellen-lowthroppe-cherry-burton','before 1558','',B,'Robert’s will names his wife Ellen.',[l1]);
const ls=(id,name,sex,x)=>{NP(id,name,sex,x||{});P(id,'robert-lowthroppe-cherry-burton','ellen-lowthroppe-cherry-burton',B,B,'Named in Robert’s will of 1558, as printed.',[l1])};
ls('john-lowthroppe-dalton','John Lowthroppe of South Dalton','M');ls('lawrence-lowthroppe','Lawrence Lowthroppe','M');ls('margaret-lowthroppe-hodgeson','Margaret Lowthroppe','F',{notes:'She married Robert Hodgeson by 1572.'});
NP('thomas-lowthropp-dengie','Thomas Lowthropp of Dengie','M',{occupation:'Rector of Dengie, Essex',death:{date:'between 20 Oct 1628 and May 1629',place:DG,sources:[l3]},story:'Thomas went to Queens’ College, Cambridge, a few years before his brother John. His will left something to his brothers John and William.'});
P('thomas-lowthropp-dengie','thomas-lowthropp-etton','mary-lowthropp-etton',B,B,'Baptised at Etton, as printed, during Thomas’s second marriage. His will names his brothers John and William.',[l3]);
lead('lothrop-wives','thomas-lowthropp-etton','Ellen Aston and Mary Howell','Unresolved','Some web trees give Robert’s wife as Ellen Aston and Thomas’s second wife as Mary Howell.','No record is cited in what was seen, and the trees disagree with each other.','A marriage entry, or a will of an Aston or Howell family that names a Lowthropp.',[ws]);


A('marvin-1554','marvin-reinold-will-1554','Reinold Marvin’s will, 1554','22 Dec 1554',RA,w1,'The opening of the will, as printed in 1900. It gives Edward the house at Wrabness.',['Edward: a tenement at Wrabness','Signed “Rynalde mervyn”'],['reinold-marvin-ramsey','johan-marvin-ramsey','edward-marvin-great-bentley']);
A('marvin-1615','marvin-edward-will-1615','Edward Marvin’s will, 1615','13 Nov 1615',GB,w2,'Part of the will, as printed in 1900. Reinold and Matthew, who both went to Connecticut, are named one after the other.',['Reinold: the land called Moysses','Matthew: the family house'],['edward-marvin-great-bentley','matthew-marvin','reinold-marvin-lyme']);
A('lothrop-1558','lothrop-robert-will-1558','Robert Lowthroppe’s will, 1558','16 Jul 1558',CB,l1,'Part of an abstract printed in 1884. It names his wife Ellen and his children John, Thomas, Lawrence and Margaret.',['Thomas: land at Walkington and a dapple grey gelding','His wife: Ellen'],['robert-lowthroppe-cherry-burton','ellen-lowthroppe-cherry-burton','thomas-lowthropp-etton']);
A('lothrop-1584','lothrop-john-baptism-1584','John Lothrop’s baptism, 1584','20 Dec 1584',ET,l3,'The entry as reported in the 1884 Lathrop memoir.',['Baptised at Etton'],['john-lothrop-minister','thomas-lowthropp-etton']);
E('will-1554','22 Dec 1554',1554,RA,['reinold-marvin-ramsey','edward-marvin-great-bentley'],'A yeoman makes his will','Reinold Marvin left each of his three young sons a house and land, and gave money to mend Ramsey bridge.',[w1],'marvin-1554');
E('will-1558','16 Jul 1558',1558,CB,['robert-lowthroppe-cherry-burton','thomas-lowthropp-etton'],'Horses, pewter and armour','Robert Lowthroppe shared out his farms and goods. Thomas got a dapple grey gelding and a coat of mail.',[l1],'lothrop-1558');
E('will-1615','13 Nov 1615',1615,GB,['edward-marvin-great-bentley','matthew-marvin'],'Matthew inherits the house','Edward Marvin left the family house to Matthew, his youngest son, who was fifteen. Twenty years later Matthew sailed for New England.',[w2],'marvin-1615');

slot('reinold-marvin-ramsey','father and mother','Wills and manor rolls for Ramsey and Harwich, 1500–1555.');
slot('johan-marvin-ramsey','father and mother','Essex wills before 1555 that name a daughter Johan Marvin.');
slot('margaret-marvin-great-bentley','father and mother','Essex marriage registers, about 1575–1582.');
slot('robert-lowthroppe-cherry-burton','proof of his father, and his mother','The will of John Lowthroppe, about 1545–1558, in the York probate registers.');
slot('ellen-lowthroppe-cherry-burton','father and mother','Her will of 1572 in the York probate registers, for her sister Margaret’s married name.');
slot('mary-lowthropp-etton','father and mother','A marriage entry for 1574–1576 at Etton or nearby.');
log('What are Joanne’s and Dylan’s dates?','FamilySearch: Vermont Vital Records 1760–2008 and the Find a Grave Index. Legacy.com and Find a Grave refuse automated reading.','Found','All dates come from indexes. Dylan’s place of death comes from a search summary.');
log('Is there a 14th generation?','Marvin (1900), pp. 5–7, 29–33, 73–80, 105–115 and 158–160; Lo-Lathrop memoir (1884), pp. 15–19 and 38; a text search of the Porter genealogy (1893) for Messing, Felsted, Robert White and Allgar','Yes, on the Lothrop line','Robert and Ellen Lowthroppe, Probable. John Lowthroppe is a Possible 15th. The Marvin line reaches the 13th.');
log('Who were the parents of John Porter of Windsor’s wife?','Descendants of John Porter of Windsor (1893), text search for Messing, Felsted, Anna White, Rose White, Robert White and Allgar','Not found in that book','The White family books have not been read.');
for(const[name,lat,lon]of[[RA,51.93,1.22],[GB,51.85,1.06],[WR,51.94,1.17],['Essex'+EN,51.8,.6],[ET,53.88,-.50],[CB,53.86,-.49],[DG,51.68,.88],[BT,44.4759,-73.2121],['Williston, Vermont',44.44,-73.07],['Newport, Vermont',44.94,-72.21],[NM,44.50,-73.21],['Norwalk, Connecticut',41.12,-73.41],['Lyme, Connecticut',41.32,-72.33]])o.places.push({name,lat,lon});
fs.writeFileSync('research/findings/00-0-0-0-0-0-0-0-0-0-0-0-0-0-0-round19.json',JSON.stringify(o,null,1));

let n=fs.readFileSync('research/narrative.md','utf8');
if(!n.includes('src-r19-')){
if(!n.includes('after eighteen rounds'))throw Error('rounds');n=n.replace('after eighteen rounds','after nineteen rounds');
const add=`## Two families in Tudor England

Two of the Hubbard lines can be followed back across the Atlantic with wills. The links in England are probable, because the wills and registers were read as printed in old family books and not in the originals.

[Matthew Marvin](@matthew-marvin) sailed on the Increase in 1635 and was one of the first settlers of Hartford.[^src-r19-marvin-children] He was the youngest son of [Edward Marvin](@edward-marvin-great-bentley) of Great Bentley in Essex, who left him “my howsse that I nowe dwelle in”.[^src-r19-marvin-will-1615] Edward had land at Wrabness, a few miles away. In 1554 a yeoman named [Reinold Marvin](@reinold-marvin-ramsey) had given his son Edward a house and land in that same village.[^src-r19-marvin-will-1554]

![Reinold Marvin’s will, printed in 1900.](art-r19-marvin-1554)

The other family goes back further. The [Rev. John Lothrop](@john-lothrop-minister), who led his church to Barnstable, was baptised at Etton in Yorkshire on 20 December 1584.[^src-r19-lothrop-etton] His father [Thomas](@thomas-lowthropp-etton) was a son of [Robert](@robert-lowthroppe-cherry-burton) and [Ellen](@ellen-lowthroppe-cherry-burton) Lowthroppe of Cherry Burton. Robert’s will of 1558 left Thomas a dapple grey gelding, a coat of mail and a battle axe.[^src-r19-lothrop-robert-will] Robert and Ellen are the 14th generation back from Maxwell.

![Robert Lowthroppe’s will, printed in 1884.](art-r19-lothrop-1558)

The 1884 book adds one more name: [John Lowthroppe](@john-lowthroppe-cherry-burton), the chief taxpayer of Cherry Burton in 1545.[^src-r19-lothrop-john-elder] He may be Robert’s father, but no record seen so far says so.

`;
const i=n.indexOf('\n## ',n.indexOf('## Back to the 1630s')+5)+1;if(i<10)throw Error('heading');n=n.slice(0,i)+add+n.slice(i);fs.writeFileSync('research/narrative.md',n)}
