// Writes research/findings/00-0-round5.json. The name sorts first, so values set here replace earlier ones.
const fs=require('fs');const acc='2026-12-24',FS='https://www.familysearch.org/ark:/61903/3:1:',G='Proven',B='Probable',FSn='FamilySearch',IA='https://archive.org/details/';
const o={people:[],parentage:[],marriages:[],events:[],sources:[],artifacts:[],leads:[],places:[],openSlots:[],searchLog:[]};
const P=(id,name,sex,b,d,x={})=>o.people.push({id,name,sex,living:false,...(b?{birth:{date:b[0],place:b[1],sources:b[2]}}:{}),...(d?{death:{date:d[0],place:d[1],sources:d[2]}}:{}),...x});
const L=(child,father,mother,fatherGrade,motherGrade,why,sources)=>o.parentage.push({child,father,mother,fatherGrade,motherGrade,why,sources});
const M=(a,b,date,place,why,sources,grade=G)=>o.marriages.push({a,b,date,place,grade,why,sources});
const S=(id,title,date,repository,reference,url,quote,level='original image',type='vital record')=>{o.sources.push({id:'src-r5-'+id,title,type,date,repository,reference,url,level,quote,accessed:acc});return'src-r5-'+id};
const TO='Tolland, Connecticut',SP='Springfield, Vermont',WE='Wethersfield, Connecticut',BA='Barnstable, Massachusetts',BO='Boston, Massachusetts',ME='Medford, Massachusetts',FA='Falmouth, Massachusetts',SA='Sandwich, Massachusetts',CA='Cambridge, Massachusetts',PL='Plymouth, Massachusetts',CH='Charlestown, Massachusetts',NP='Newport, Rhode Island',CL='Claremont, New Hampshire';
const CARD='town clerk’s card copy',PUB='published transcript',BK='published book';
const s={
bc:S('cobb-bride-card','Marriage of Ruth Cobb and Isaac Hubbard, bride’s card','17 Dec 1805',FSn,'Vermont vital records cards, Springfield',FS+'9398-QH9V-QF','“Cobb, Ruth … Isaac Hubbard … Springfield … 1805 Dec. 17 … R. Smiley, Pr.”',CARD),
gc:S('hubbard-groom-card','Marriage of Isaac Hubbard and Ruth Cobb, groom’s card','17 Dec 1805',FSn,'Vermont vital records cards, Springfield',FS+'939V-S6KN-Z','“Hubbard, Isaac … Ruth Cobb … Claremont, N.H. … 1805 Dec. 17 … R. Smiley, Pr.”',CARD),
dc:S('cobb-death-card','Death of Dr. Samuel Cobb','15 Mar 1806',FSn,'Vermont vital records cards, Springfield; Summer Hill cemetery',FS+'9398-QH9N-XV','“Cobb, Dr. Samuel … 59 Yrs. 7 Mos. 13 Days … Ann … March 15, 1806 … Departed this life at the house of Rev. R. Smiley on his way from the center of the town to his own house.”',CARD),
ig:S('isaac-george-death','Death of Isaac George Hubbard','30 Mar 1879',FSn,'New Hampshire death records, Claremont',FS+'S3HY-XWB9-B4Q','“Isaac George Hubbard … March 30, 1879 … Clergyman … Heart Disease … Isaac Hubbard … Ruth Cobb … Tolland, Conn. … Tolland, Conn.”','certified copy'),
tc:S('tolland-cobb','Family of Samuel Cobb Jr.','1769–1781',FSn,'Tolland register copy, p. 84; film 7619770, image 558',FS+'3QS7-89K7-17L6','“Saml Cobb Jr & Esther Grant were married Dec 14 1769 … Esther wife died Feby 20 1771 … Saml Cobb Jr & Ann [Slat or Steel] were married Dec 16 1773 … Ruth … Feby 5 1781”','original image (register copy)'),
t4:S('tolland-cobb-1743','Marriage of Samuel Cobb and Mary Hinckley, and their children','1743–1746',FSn,'Tolland vital records, p. 147; film 7619770, image 81',FS+'3QS7-89K7-1WKH','“Mr Samuel Cobb & Mrs Mary Hinckly both of Tolland Were Married August ye 25th Day AD 1743 … Samuel ye Son of Doct. Samuel Cobb was Born ye 2d Day of August AD 1746 … Mrs Mary ye Wife of Doct. Saml Cobb Dyed ye 9th Day of December AD 1746”'),
th:S('tolland-hinckley','Marriage of Jonathan Hatch and Thankful Hinckley, and their children','1740–1749',FSn,'Tolland register copy, p. 50; film 7619770, image 541',FS+'3QS7-89K7-17KH','“Jonathan Hatch & Thankful Hinckley were married Sept 2 1740 … Rebecca … Feby 14 1740/1 … Thankful … Oct 24 1742 … Jonathan Hatch died Feby 5 1742/3 … Rebecca daughter [died] Dec 28 1749”','original image (register copy)'),
cb:S('hinckley-cbr','Hinckley family','published about 1903',FSn,'Commemorative Biographical Record, pp. 214–215; image 188',FS+'3QSQ-G9DX-1SN6','“Mary, born Sept. 26, 1718, married Dr. Samuel Cobb, of Tolland … Thankful, born Dec. 2, 1723, married (first) Jonathan Hatch”',BK,'book'),
ot:S('otis','Genealogical Notes of Barnstable Families (Amos Otis)','1888','Internet Archive','Articles on Davis, Goodspeed, Hatch, Hinckley and Lothrop',IA+'genealogicalnote0001cfsw','Joseph Hatch “married Dec. 7, 1683, Amy Allen of Chilmark”; John Hinckley “married for his first wife July 1668, Bethia Lothrop”',BK,'book'),
sw:S('hinckley-bassett','Marriage of Ichabod Hinckley and Mary Bassett','3 Aug 1721','Internet Archive','Vital Records of Sandwich, vol. 1',IA+'vitalrecordsofsakard_1','“Ichabod Hinckley of Barnstable and Mary Bassett of Sandwich entered into a Solemn covenant of Maryage … before Mr. Rowland Cotton Minester the third day of August”',PUB),
gs:S('goodspeed','History of the Goodspeed Family','1907','Internet Archive','Part I, Benjamin (5) and Mary (18)',IA+'historyofgoodspe00good','“Mary (18) married Jan. 7, 1702, Ichabod Hinckley, she died Oct. 1, 1719”',BK,'book'),
de:S('cutter-deed','Heirs of Ebenezer and Sarah Cutter appoint an attorney','recorded 1789',FSn,'Middlesex County Deeds, vol. 100, p. 415; image 495',FS+'3QS7-L9Z7-68P8','“Isaac Hall of Medford aforesaid Gentleman & Abigail his Wife … Heirs to the Estate of Ebenezer Cutter late of Medford … deceased & Heirs also to the Estate of Sarah Cutter widow to the s[ai]d deceased, also deceased”','original image (record-book copy)','deed'),
cg:S('cutter-gen','A History of the Cutter Family of New England','1871','Internet Archive','pp. 1–35, 88–90',IA+'historyofcutterf00byucutt','“Ebenezer, b. in Charlestown, 11 Nov. 1698 … July 19, 1722, he married Sarah Cutter, daughter of William and Rebecca (Rolfe) Cutter”',BK,'book'),
dv:S('davies-call','Marriage of Charles Davies and Hannah Call','16 May 1799',FSn,'Register of Publishments and Marriages in Boston, 1646–1799; image 284',FS+'3QSQ-G9Q1-QQVQ','“1799 May 16 Charles Davies, Hannah Call, Rev Peter Thacher”','original image (city’s typed register)'),
bm:S('boston-marriages','Boston Marriages from 1752 to 1809','1759','Internet Archive','Record Commissioners’ Report, vol. 30, marriages of 1759',IA+'volumeofrecordsr3017bost','“Recomponce Wadsworth Simpson & Susanna Blodget. Int. reads [Stimpson] [Bloggett]”',PUB),
fg:S('findagrave-stimpson','Recompense Wadsworth Stimpson, burial index','1790',FSn,'Find a Grave index, Trinity Church, Boston','https://www.familysearch.org/ark:/61903/1:1:6Y4P-PDN5','Born 21 February 1728, died 17 March 1790','index only','index'),
w6:S('wethersfield-churchill','Wethersfield town records: Churchill','1639–1700','Internet Archive','New England Historical and Genealogical Register, vol. 16 (1862)',IA+'newenglandhistor1618unse','“Churchill, Josias. Children of, by Elizabeth his wife … Benjamin, May 16, ’52”',PUB),
w7:S('wethersfield-goodrich','Wethersfield town records: Goodrich','1648–1723','Internet Archive','New England Historical and Genealogical Register, vol. 17 (1863), pp. 357–358',IA+'newenglandhistor1718unse','“Goodrich, William and Sarah, dau. of Matthew Marvin, of Hartford, were m. Oct. 4, 1648 … D. G. and Prudence, the 2d wife of said G., the dau. of Benjn. Churchill, were m. Dec. 1, 1698 … Hannah, Aug. 2, ’07”',PUB),
hu:S('hubert-card','Birth of John Hubert','12 Apr 1655',FSn,'Barbour Collection, Wethersfield Vital Records vol. LR1, p. 20',FS+'3Q9M-CS5X-JYRZ','“HUBERT, John s. John & Marie, b. Apr. 12, 1655”','derivative image'),
md:S('delano-marriage','Marriage of Philip Delano and Hester Dewsbury','19 Dec 1634','Internet Archive','Plymouth Colony Records, printed in The Mayflower Descendant',IA+'mayflowerdescendv1314mass','“Phillip Delanoe and Hester Dewsbery wer maried”',PUB,'court record'),
fv:S('falmouth-hatch','Marriage of Joseph Hatch and Amy Allen','7 Dec 1683','Internet Archive','Vital Records of Falmouth to 1850, p. 176',IA+'vitalrecordsoffa00brow','“HATCH, Joseph and Amey Allen, 7 Dec 1683”',PUB),
ar:S('arnold-newport','Newport County marriages and births: Weaver','1710–1735','Internet Archive','Arnold, Vital Record of Rhode Island, vol. 4',IA+'cu31924098819976','“WEAVER John, of Newport, and Alice Berry, of East Greenwich … March 15, 1710 … Thomas, of John, and Sarah Davis … May 1, 1735”',PUB)};
const JU='src-hub-judd',JA='src-hub-jacobus',HA='src-hub-hatch',WA='src-hub-waldo',GO='src-hub-goodrich';
// Links raised or filled in
L('ruth-cobb-1781','samuel-cobb-1746','ann-slate-cobb',G,G,'Ruth of Springfield, Vermont, married Isaac Hubbard there in December 1805. Dr. Samuel Cobb, with wife Ann, died there three months later, and his exact age gives a birth on 2 August 1746, the day Tolland records for Samuel, son of Dr. Cobb. Tolland lists Ruth, born in 1781, in his family. Her son’s death record says she was born at Tolland.',[s.bc,s.gc,s.dc,s.tc,s.ig,WA]);
L('samuel-cobb-1746','samuel-cobb-1716','mary-hinckley-cobb',G,G,'Read in the old Tolland book: his parents’ marriage in 1743, his birth in August 1746 and his mother’s death that December, all on one page. The birth entry names only the father.',[s.t4,WA]);
L('isaac-george-hubbard-1818','isaac-hubbard-1770','ruth-cobb-1781',G,G,'His death record names Isaac Hubbard and Ruth Cobb, both born at Tolland. Three printed accounts agree.',[s.ig,'src-hub-waite','src-hub-ministry','src-hub-day']);
L('thankful-hinckley-hatch','ichabod-hinckley-of-tolland','mary-bassett-hinckley',G,B,'Her husband’s will calls Ichabod his father-in-law. The Hinckley genealogy makes her the child of his second marriage, born in 1723. Ichabod did marry Mary Bassett at Sandwich in 1721.',['src-hub-manwaring',HA,s.th,s.cb,s.ot,s.sw]);
L('mary-hinckley-cobb','ichabod-hinckley-of-tolland','mary-goodspeed-hinckley',B,B,'The Hinckley genealogy names her husband as Dr. Samuel Cobb. The Goodspeed history lists her as a daughter but puts her birth in 1719. No will or birth entry has been read.',[s.cb,s.gs,s.ot]);
L('ichabod-hinckley-of-tolland','john-hinckley-1644','bethia-lothrop',B,B,'Otis, using the Barnstable town record, and the Hinckley genealogy agree. Both take Ichabod to Tolland.',[s.ot,s.cb]);
L('john-hinckley-1644','samuel-hinckley','sarah-unknown-hinckley',B,B,'Otis and the Hinckley genealogy.',[s.ot,s.cb]);
L('bethia-lothrop','thomas-lothrop-barnstable','sarah-learned',B,B,'The Hinckley genealogy.',[s.cb]);
L('thomas-lothrop-barnstable','john-lothrop-minister',null,B,'Unresolved','The Hinckley genealogy.',[s.cb]);
L('sarah-learned','william-learned',null,B,'Unresolved','The Hinckley genealogy.',[s.cb]);
L('mary-goodspeed-hinckley','benjamin-goodspeed','mary-davis-1654',B,B,'The Goodspeed history, Otis and the Hinckley genealogy agree.',[s.gs,s.ot,s.cb]);
L('benjamin-goodspeed','roger-goodspeed','alice-goodspeed',B,B,'The Goodspeed history.',[s.gs]);
L('mary-davis-1654','john-davis-barnstable','hannah-linnell',B,B,'Otis; the Hinckley genealogy names the same parents.',[s.ot,s.cb]);
L('john-davis-barnstable','dolar-davis',null,B,'Unresolved','Otis.',[s.ot]);
L('hannah-linnell','robert-linnell',null,B,'Unresolved','Otis.',[s.ot]);
L('abigail-cutter-1742','ebenezer-cutter','sarah-cutter-cutter',G,G,'A deed recorded in 1789 names “Isaac Hall … & Abigail his Wife” among the heirs of both Ebenezer Cutter and his widow Sarah. The Cutter genealogy gives her birth, and the other heirs match its list of the family.',[s.de,s.cg,'src-r3-cutter-gen','src-r3-hall-gen']);
L('ebenezer-cutter','nathaniel-cutter-1663','mary-fillebrown',B,B,'The Cutter genealogy, which cites baptisms.',[s.cg]);
L('sarah-cutter-cutter','william-cutter-1650','rebecca-rolfe',B,B,'The Cutter genealogy, which cites her baptism and a legacy from her father.',[s.cg]);
L('nathaniel-cutter-1663','richard-cutter','frances-cutter',B,B,'The Cutter genealogy, which says he was an executor of his father’s will.',[s.cg]);
L('william-cutter-1650','richard-cutter',null,B,'Unresolved','The Cutter genealogy.',[s.cg]);
L('mary-fillebrown','thomas-fillebrown','anne-fillebrown',B,B,'The Cutter genealogy.',[s.cg]);
L('rebecca-rolfe','john-rolfe-of-cambridge',null,B,'Unresolved','The Cutter genealogy.',[s.cg]);
L('richard-cutter',null,'elizabeth-cutter-immigrant','Unresolved',B,'The Cutter genealogy, which used her account to Cambridge church and her will. Her husband’s name is only a guess there.',[s.cg]);
L('hannah-goodrich-1707','david-goodrich-1667','prudence-churchill-1678',G,G,'Wethersfield’s town records, as printed in 1863, list Hannah, born 2 August 1707, to David and his second wife Prudence. The Goodrich genealogy and Jacobus agree.',[s.w7,GO,JA]);
L('prudence-churchill-1678','benjamin-churchill-of-wethersfield','mary-unknown-churchill',G,B,'The printed Wethersfield records call her daughter of Benjamin Churchill. Her mother comes from the Goodrich genealogy only.',[s.w7,GO]);
L('david-goodrich-1667','william-goodrich-of-wethersfield','sarah-marvin',G,G,'The printed Wethersfield records list David among the children of William Goodrich and Sarah Marvin. The Goodrich genealogy agrees.',[s.w7,GO]);
L('sarah-marvin','matthew-marvin','elizabeth-unknown-marvin',G,B,'Her marriage entry, as printed, calls her daughter of Matthew Marvin of Hartford. Her mother comes from the Goodrich genealogy.',[s.w7,GO]);
L('benjamin-churchill-of-wethersfield','josiah-churchill','elizabeth-unknown-churchill',B,B,'The printed Wethersfield records list a Benjamin of the right age. No record ties that birth to Prudence’s father by name.',[s.w6]);
L('charles-stimpson-1766','recompense-stimpson','susanna-blodget',B,B,'A family record names his father. The mother is inferred: Recompense, whose name is very rare, married Susanna Blodget seven years before Charles was born. No birth record has been found.',['src-r3-hall-gen',s.bm]);
L('elizabeth-call-stimpson','charles-davis-boston','hannah-davis-boston',B,B,'Her death record names Charles and Hannah Davis. Charles Davies married Hannah Call in Boston in 1799, and this daughter was called Elizabeth Call Davis. No birth record joins them.',['src-r3-stimpson-d-1869',s.dv]);
L('jonathan-delano-1648','philip-delano','hester-dewsbury',B,B,'Philip’s estate papers do not name him. The case rests on the rare surname and land at Dartmouth. If he was Philip’s son, his birth about 1648 falls after the marriage to Hester in 1634.',['src-r3-delano-page','src-r3-delano-gen',s.md]);
L('joseph-hatch-1689','joseph-hatch-1654','amy-allen-hatch',G,G,'Otis gives his birth from local records and says this son moved to Tolland. The Hatch genealogy agrees, and Falmouth has his parents’ marriage in 1683.',[s.ot,HA,s.fv]);
L('joseph-hatch-1654','jonathan-hatch-1625','sarah-rowley',B,B,'Otis and the Hatch genealogy.',[s.ot,HA]);
L('sarah-rowley','henry-rowley',null,B,'Unresolved','Otis. Her mother was a daughter of William Palmer, by Otis’s reading of Palmer’s will of 1637.',[s.ot]);
L('thomas-weaver-1713','john-weaver-1690','alice-berry-1690',G,G,'The Newport records, as printed, list Thomas among the children of John and Alice, and his marriage in 1735 calls him “of John”. The Weaver genealogy agrees.',[s.ar,'src-hub-weaver']);
L('john-hubbard-1655','john-hubbard-of-hadley','mary-unknown-hubbard-of-hadley',B,B,'Wethersfield has the birth of a John, son of John and Marie “Hubert”, on the date Judd and Jacobus give. They identify him as the later John of Glastonbury. No will or deed says so.',[JU,JA,s.hu]);
M('isaac-hubbard-1770','ruth-cobb-1781','17 Dec 1805',SP,'Bride’s and groom’s cards from the Springfield records.',[s.bc,s.gc]);
M('samuel-cobb-1746','ann-slate-cobb','16 Dec 1773',TO,'Tolland register copy.',[s.tc,WA]);
M('samuel-cobb-1716','mary-hinckley-cobb','25 Aug 1743',TO,'Read in the old Tolland book.',[s.t4]);
M('jonathan-hatch-1718','thankful-hinckley-hatch','2 Sep 1740',TO,'Tolland register copy. The Hatch genealogy says 1 September.',[s.th,HA]);
M('charles-davis-boston','hannah-davis-boston','16 May 1799',BO,'Boston’s register has Charles Davies and Hannah Call. The match to this couple is probable.',[s.dv,'src-r3-stimpson-d-1869'],B);
M('recompense-stimpson','susanna-blodget','1759',BO,'Boston’s printed marriages. The clerk wrote Simpson; the intention has Stimpson.',[s.bm]);
M('david-goodrich-1667','prudence-churchill-1678','1 Dec 1698',WE,'Printed Wethersfield records.',[s.w7,GO]);
M('william-goodrich-of-wethersfield','sarah-marvin','4 Oct 1648','Hartford, Connecticut','Printed Wethersfield records. The place is taken from her father’s home.',[s.w7,GO],B);
M('ebenezer-cutter','sarah-cutter-cutter','19 Jul 1722','','The Cutter genealogy; the 1789 deed calls Sarah his widow.',[s.cg,s.de]);
M('ichabod-hinckley-of-tolland','mary-bassett-hinckley','3 Aug 1721',SA,'Printed Sandwich records; the year comes from the Hinckley genealogy.',[s.sw,s.cb]);
M('ichabod-hinckley-of-tolland','mary-goodspeed-hinckley','Jan 1702',BA,'Otis and the Goodspeed history say 7 January, the Hinckley genealogy 5 January.',[s.ot,s.gs,s.cb],B);
M('john-hinckley-1644','bethia-lothrop','Jul 1668',BA,'Otis and the Hinckley genealogy.',[s.ot,s.cb],B);
M('philip-delano','hester-dewsbury','19 Dec 1634',PL,'Printed Plymouth Colony records.',[s.md]);
M('joseph-hatch-1654','amy-allen-hatch','7 Dec 1683',FA,'Printed Falmouth records and Otis.',[s.fv,s.ot]);
M('jonathan-hatch-1625','sarah-rowley','11 Apr 1646','','Otis.',[s.ot],B);
M('john-weaver-1690','alice-berry-1690','15 Mar 1710',NP,'Printed Newport County records.',[s.ar]);
M('thomas-weaver-1713','sarah-davis-1713','1 May 1735',NP,'Printed Newport County records.',[s.ar]);
M('nathaniel-cutter-1663','mary-fillebrown','8 Oct 1688','','The Cutter genealogy.',[s.cg],B);
// Changes to people already in the tree
const U=(id,x)=>o.people.push({id,...x}),bd=(date,place,sources)=>({date,place,sources});
U('ruth-cobb-1781',{birth:bd('5 Feb 1781',TO,[s.tc,WA]),story:'Ruth was born at Tolland and moved with her parents to Springfield, Vermont. She married the widower Isaac Hubbard there in December 1805. Three months later her father died on his way home. Her youngest child was the Rev. Isaac George Hubbard. She died less than three weeks after her husband.',notes:'Tolland had other Ruth Cobbs. One was her aunt, who married Ephraim West; another married Gurdon Manning in 1816.'});
U('samuel-cobb-1746',{birth:bd('2 Aug 1746',TO,[s.t4]),death:bd('15 Mar 1806',SP,[s.dc]),occupation:'Physician',story:'Samuel lost his mother when he was four months old. He became a doctor like his father, married twice at Tolland, and moved to Springfield, Vermont. He died in March 1806 at the house of the Rev. R. Smiley, on his way home from the center of town.',notes:'His age at death, 59 years, 7 months and 13 days, gives exactly his recorded birthday.'});
U('ann-slate-cobb',{notes:'The register copy can be read Slat, Stal or Steel; Waldo prints Slate. Ann Slate, born at Mansfield in 1756 to Ezekiel, is not her: she married William Martin.'});
U('mary-hinckley-cobb',{birth:bd('26 Sep 1718',BA,[s.cb]),death:bd('9 Dec 1746',TO,[s.t4]),story:'Mary married Dr. Samuel Cobb in August 1743. She died at 28, four months after her son Samuel was born.',notes:'The Goodspeed history puts her birth in 1719.'});
U('thankful-hinckley-hatch',{birth:bd('2 Dec 1723',BA,[s.cb,s.ot]),story:'Thankful married Jonathan Hatch at Tolland in September 1740, when she was sixteen, and was widowed within three years. Her elder daughter Rebecca died in 1749. The Hinckley genealogy says she later married George Nye.'});
U('ichabod-hinckley-of-tolland',{birth:bd('28 Aug 1680',BA,[s.ot,s.cb]),death:bd('10 May 1768',TO,[s.cb,WA]),story:'Ichabod moved from Barnstable to Tolland about 1732 and lived to 87. Jonathan Hatch chose him to carry out his will.',notes:'Ichabod probably stands in the tree twice. Isaac Hubbard descended from his daughter Thankful, and Isaac’s wife Ruth Cobb from his daughter Mary.'});
U('isaac-george-hubbard-1818',{notes:'His death record gives his age as 60 years, 11 months and 17 days, and heart disease as the cause.'});
U('hannah-davis-boston',{name:'Hannah Call',notes:'Her surname comes from a Boston marriage of 1799 and her daughter’s middle name. It is probable, not proven. Another Hannah Call, daughter of Nathaniel and Elizabeth, married Jacob Stearns and is a different person.'});
U('recompense-stimpson',{birth:bd('21 Feb 1728','',[s.fg]),death:bd('17 Mar 1790',BO,[s.fg]),notes:'The dates come from a cemetery index only. No gravestone picture has been seen.'});
U('isaac-hall-1740',{notes:'Born in January 1739 by the old calendar, 1740 by the new. His death is in conflict. The Hall genealogy says 24 November 1789, a cemetery index 29 November 1789, and a family Bible copied in the Cutter genealogy 24 November 1805, aged 66. A deed recorded in 1789 names him; the date it was signed has not been read.'});
U('ebenezer-cutter',{birth:bd('11 Nov 1698',CH,[s.cg]),death:bd('29 Jun 1750',ME,[s.cg]),story:'Ebenezer married his first cousin Sarah Cutter in 1722 and later moved to Medford. The family history says he gave fuel to his pastor at Cambridge.'});
U('sarah-cutter-cutter',{death:bd('4 Feb 1788',ME,[s.cg]),notes:'Baptised 18 October 1702.'});
U('david-goodrich-1667',{notes:'The Goodrich genealogy gives his birth as 4 May 1667; the printed town records have 10 June 1666.'});
U('william-goodrich-of-wethersfield',{death:bd('1676',WE,[s.w7,GO])});
U('benjamin-churchill-of-wethersfield',{birth:bd('16 May 1652',WE,[s.w6])});
U('joseph-hatch-1654',{death:bd('16 Feb 1735',FA,[s.ot]),notes:'Otis took his age, 83, from the gravestone. The birth date in the Hatch genealogy makes him 80.'});
U('philip-delano',{death:bd('between Aug 1681 and 4 Mar 1682','Duxbury, Massachusetts',[S('delano-estate','Settlement of Philip Delano’s estate','5 Jul 1682','Internet Archive','Plymouth Colony Wills 4:2:120, printed in The Mayflower Descendant, vol. 11',IA+'mayflowerdescendv1112mass','“his house and land is Given to his 3 eldest”; it names Philip, Thomas, John, Samuel, Jane and Rebecca',PUB,'probate')]),notes:'The settlement of his estate names several children but not Jonathan.'});
U('samuel-cobb-1716',{notes:'Two printed books say he was born in Wales. Someone has written “No” and “Barnstable” beside that sentence in a scanned copy, so the birthplace is left open. He is not the Samuel born on 26 October 1716 in Otis’s book, who belonged to the Isum family.'});
// New ancestors
const p=(id,name,x={})=>P(id,name,x.f?'F':'M',x.b,x.d,x.x);
p('mary-bassett-hinckley','Mary Bassett',{f:1});
p('mary-goodspeed-hinckley','Mary Goodspeed',{f:1,b:['10 Jan 1678',BA,[s.ot,s.cb]],d:['1 Oct 1719',BA,[s.gs,s.cb]],x:{notes:'Her father spoke his last wishes in September 1677, so she was probably born four months after he died.'}});
p('john-hinckley-1644','Ensign John Hinckley',{b:['24 May 1644',BA,[s.cb]],d:['7 Dec 1709',BA,[s.ot,s.cb]],x:{story:'John was a large landholder at Barnstable and a brother of Governor Thomas Hinckley. Four of his sons settled in Connecticut.'}});
p('bethia-lothrop','Bethia Lothrop',{f:1,b:['23 Jul 1649',BA,[s.cb]],d:['10 Jul 1697',BA,[s.ot,s.cb]],x:{story:'Bethia was baptised by her grandfather, the Rev. John Lothrop.'}});
p('samuel-hinckley','Samuel Hinckley',{x:{story:'Samuel came from Tenterden in Kent on the ship Hercules in 1635, with his wife Sarah, and settled at Barnstable. In 1651 he and Jonathan Hatch, another ancestor of this family, were prosecuted for hiring land from the Indians.'}});
p('sarah-unknown-hinckley','Sarah (surname unknown) Hinckley',{f:1});
p('thomas-lothrop-barnstable','Thomas Lothrop',{b:['about 1621','England',[s.cb]]});
p('sarah-learned','Sarah Learned',{f:1,x:{notes:'She was the widow of Thomas Ewer.'}});p('william-learned','William Learned');
p('john-lothrop-minister','Rev. John Lothrop',{d:['8 Nov 1653',BA,[s.cb]],x:{occupation:'Minister',story:'John Lothrop led an independent church in London. Otis says he was held in prison for two years, until the spring of 1634, and that his wife died about then. He then came to New England, and led his church to Barnstable about 1639.'}});
p('benjamin-goodspeed','Benjamin Goodspeed',{x:{story:'Benjamin was dying of a wound in 1677 when he left everything to “his Loving wife” by word of mouth.'}});
p('roger-goodspeed','Roger Goodspeed');p('alice-goodspeed','Alice (surname unknown) Goodspeed',{f:1});
p('mary-davis-1654','Mary Davis',{f:1,b:['3 Jan 1654',BA,[s.ot]],x:{story:'Mary was first the wife of Benjamin Goodspeed. Twenty years after his death she married Ensign John Hinckley, whose son Ichabod later married her daughter Mary.'}});
p('john-davis-barnstable','John Davis',{d:['1703',BA,[s.ot]]});p('hannah-linnell','Hannah Linnell',{f:1});p('dolar-davis','Dolar Davis');p('robert-linnell','Robert Linnell');
p('nathaniel-cutter-1663','Nathaniel Cutter',{b:['11 Dec 1663',CA,[s.cg]]});p('mary-fillebrown','Mary Fillebrown',{f:1,b:['5 May 1662','',[s.cg]]});p('thomas-fillebrown','Thomas Fillebrown');p('anne-fillebrown','Anne (surname unknown) Fillebrown',{f:1});
p('william-cutter-1650','William Cutter',{b:['22 Feb 1650',CA,[s.cg]]});p('rebecca-rolfe','Rebecca Rolfe',{f:1});p('john-rolfe-of-cambridge','John Rolfe',{d:['1 Oct 1681',CA,[s.cg]],x:{notes:'He came from Newbury by way of Nantucket. He is not the John Rolfe of Virginia.'}});
p('richard-cutter','Richard Cutter',{x:{occupation:'Cooper',story:'Richard became a freeman in June 1641. He told his church that he had come over by sea and had a hard voyage. Two of his sons, William and Nathaniel, are both ancestors of this family.'}});
p('frances-cutter','Frances (surname unknown) Cutter',{f:1});
p('elizabeth-cutter-immigrant','Elizabeth (surname unknown) Cutter',{f:1,b:['about 1575','England',[s.cg]],d:['10 Jan 1664',CA,[s.cg]],x:{story:'Elizabeth was a widow of about 65 when she crossed the Atlantic around 1640. She died at Cambridge at about 89. The family history says the Cutters came from Newcastle upon Tyne.',notes:'She would have been about 45 when her son Richard was born, which is late but possible. Her age at death may be overstated.'}});
p('sarah-marvin','Sarah Marvin',{f:1,d:['1702','',[GO]]});p('matthew-marvin','Matthew Marvin');p('elizabeth-unknown-marvin','Elizabeth (surname unknown) Marvin',{f:1});
p('josiah-churchill','Josiah Churchill');p('elizabeth-unknown-churchill','Elizabeth (surname unknown) Churchill',{f:1,b:['about 1616','',[s.w6]],d:['8 Sep 1700',WE,[s.w6]]});
p('susanna-blodget','Susanna Blodget',{f:1});p('hester-dewsbury','Hester Dewsbury',{f:1});p('sarah-rowley','Sarah Rowley',{f:1});p('henry-rowley','Henry Rowley');
// Record images
const A=(slug,file,title,date,src,summary,facts,people,place)=>{const x=o.sources.find(x=>x.id===src);o.artifacts.push({id:'art-r5-'+slug,file:'hubbard-'+file+'.jpg',title,date,reference:x.reference,imageNumber:x.url.split('/').pop().replace(/^3:1:/,''),summary,facts,transcription:x.quote,translation:null,people,place,source:src,related:[]})};
A('bc','cobb-bride-card-1805','Ruth Cobb marries at Springfield','17 Dec 1805',s.bc,'The bride’s card puts Ruth at Springfield, Vermont, not Tolland. That led to her father.',['Ruth lived at Springfield','The minister was R. Smiley'],['ruth-cobb-1781','isaac-hubbard-1770'],SP);
A('gc','hubbard-groom-card-1805','Isaac Hubbard of Claremont, groom','17 Dec 1805',s.gc,'The matching card for Isaac gives his home as Claremont, New Hampshire.',['Married 17 December 1805'],['isaac-hubbard-1770','ruth-cobb-1781'],SP);
A('dc','samuel-cobb-death-1806','Dr. Samuel Cobb dies on his way home','15 Mar 1806',s.dc,'He died at the house of the minister who had married his daughter three months before.',['His age gives a birth on 2 August 1746','His wife was Ann','Buried at Summer Hill'],['samuel-cobb-1746','ann-slate-cobb','ruth-cobb-1781'],SP);
A('ig','isaac-george-death-1879','The Rev. Isaac George Hubbard’s death record','30 Mar 1879',s.ig,'It names his parents and says both were born at Tolland, Connecticut.',['Aged 60 years, 11 months and 17 days','Cause: heart disease'],['isaac-george-hubbard-1818','isaac-hubbard-1770','ruth-cobb-1781'],CL);
A('tc','cobb-family-tolland-register','Ruth Cobb in the Tolland register','1769–1781',s.tc,'The family of Samuel Cobb Jr. by his two wives. Ruth is the last child listed.',['A later copy of the town book','Ruth was born on 5 February 1781'],['samuel-cobb-1746','ann-slate-cobb','ruth-cobb-1781'],TO);
A('t4','cobb-hinckley-1743','A marriage, two births and a death','1743–1746',s.t4,'The old Tolland book tells Mary Hinckley’s short married life on one faded page.',['Married 25 August 1743','Samuel born 2 August 1746','Mary died 9 December 1746'],['samuel-cobb-1716','mary-hinckley-cobb','samuel-cobb-1746'],TO);
A('th','hatch-hinckley-tolland-1740','Jonathan Hatch and Thankful Hinckley','1740–1749',s.th,'Their marriage, their two daughters and Jonathan’s early death.',['Thankful was born on 24 October 1742','Jonathan died on 5 February 1743'],['jonathan-hatch-1718','thankful-hinckley-hatch','thankful-hatch-1742'],TO);
A('de','cutter-heirs-deed-1789','The heirs of Ebenezer and Sarah Cutter','recorded 1789',s.de,'More than a dozen heirs give one man power to settle the estates. Isaac Hall and his wife Abigail are among them, which proves her parents.',['Isaac Hall is called “Gentleman”','The attorney was James Wyman of Medford'],['isaac-hall-1740','abigail-cutter-1742','ebenezer-cutter','sarah-cutter-cutter'],ME);
A('dv','davies-call-1799','Charles Davies and Hannah Call','16 May 1799',s.dv,'Probably the parents of Elizabeth Call Davis. If so, her middle name was her mother’s surname.',['Married by the Rev. Peter Thacher','A typed copy made by the city'],['charles-davis-boston','hannah-davis-boston','elizabeth-call-stimpson'],BO);
A('hu','hubert-birth-card-1655','John “Hubert” is born at Wethersfield','12 Apr 1655',s.hu,'An index card made from the first Wethersfield land book. The date matches the one historians give for John Hubbard of Glastonbury.',['Parents: John and Marie','The card copies the old spelling'],['john-hubbard-1655','john-hubbard-of-hadley','mary-unknown-hubbard-of-hadley'],WE);
const E=(slug,type,date,year,place,people,title,text,sources,art)=>o.events.push({id:'ev-r5-'+slug,type,date,year,place,people,title,text,sources,artifact:art&&'art-r5-'+art,story:true});
E('cobb-death','death','15 Mar 1806',1806,SP,['samuel-cobb-1746','ruth-cobb-1781'],'A country doctor does not reach home','Dr. Samuel Cobb died at the Rev. Mr. Smiley’s house, three months after the minister had married his daughter Ruth to Isaac Hubbard.',[s.dc,s.bc],'dc');
E('hercules','migration','1635',1635,'Tenterden, England',['samuel-hinckley','sarah-unknown-hinckley'],'The Hinckleys sail on the Hercules','Samuel and Sarah Hinckley left Kent for New England.',[s.ot]);
E('lothrop','migration','1634',1634,'London, England',['john-lothrop-minister'],'A minister leaves prison','John Lothrop was freed after two years in a London prison and came to New England.',[s.ot,s.cb]);
E('cutter-deed','court','recorded 1789',1789,ME,['isaac-hall-1740','abigail-cutter-1742'],'The Cutter heirs join together','Isaac and Abigail Hall and the other heirs named an attorney to settle her parents’ estates.',[s.de],'de');
[[SP,43.30,-72.48],[CH,42.38,-71.06],['Duxbury, Massachusetts',42.04,-70.67],['Tenterden, England',51.07,0.69],['London, England',51.51,-0.13]].forEach(([name,lat,lon])=>o.places.push({name,lat,lon}));
const slot=(person,missing,nextRecord)=>o.openSlots.push({person,missing,nextRecord}),log=(question,checked,result,detail)=>o.searchLog.push({question,checked,result,detail});
slot('isaac-hall-1740','death','Medford deaths for November 1789, and the Middlesex probate file.');
slot('hannah-davis-boston','father and mother','Boston or Charlestown baptisms of a Hannah Call, about 1775–1780.');
slot('charles-davis-boston','father and mother','Boston directories and probate for Charles Davis or Davies after 1799.');
slot('susanna-blodget','father and mother','The Blodgett genealogy, and Boston or Woburn births about 1735.');
slot('samuel-cobb-1716','father and mother','A printed register of Harvard graduates of the 1730s, to test the pencilled note, and his Tolland gravestone.');
slot('mary-hinckley-cobb','proof of the line','Ichabod Hinckley’s will, about 1768, which should name his Cobb grandchildren.');
slot('mary-bassett-hinckley','father and mother','Sandwich births about 1690–1700, and Bassett wills.');
slot('john-hubbard-1655','proof of the line','The estate of John Hubbard of Hadley and Hatfield, Hampshire County probate, about 1705.');
slot('benjamin-churchill-of-wethersfield','proof of the line','Josiah Churchill’s will, Hartford probate.');
log('Is Ichabod Hinckley’s will in FamilySearch’s full-text search?','One full-text search: “Ichabod Hinckley”, will and “Mary Cobb”, Connecticut, 1755–1775.','Not found','The search may miss a badly read page. The Tolland probate books have not been read page by page.');
log('Does a Hampshire County record name John of Glastonbury as son of John Hubbard of Hadley?','One full-text search: “John Hubbard”, Hatfield and Glastonbury, Hampshire County, 1695–1735.','Not found','The probate volume itself has not been read.');
log('Is Charles Stimpson’s birth in 1766 recorded?','FamilySearch index, Charles Stimpson, Boston, 1766; first page of results.','Not found','His marriage and later records came up, but no birth or baptism.');
log('Which Charles and Hannah Davis were Elizabeth’s parents?','FamilySearch index, Charles Davis with wife Hannah, Boston, 1790–1803; Boston Marriages 1752–1809.','One fit','Charles Davies and Hannah Call, 1799. A Charles Davis married Hannah Gardner at Nantucket in February 1801; nothing links them to the name Call.');
log('Who were Ann Slate’s parents?','FamilySearch index, Ann Slate, Connecticut, 1740–1757; first page of results.','Not settled','One Ann was born at Litchfield in 1740 to Samuel and Mary, another at Mansfield in 1756 to Ezekiel. The Mansfield one married William Martin.');
fs.writeFileSync('research/findings/00-0-round5.json',JSON.stringify(o,null,1));
// Retire slots this round has answered or replaced
const h='research/findings/hubbard.json',j=JSON.parse(fs.readFileSync(h,'utf8')),n0=j.openSlots.length;
j.openSlots=j.openSlots.filter(x=>!(x.person==='ruth-cobb-1781'&&x.missing==='birth')&&x.person!=='samuel-cobb-1716');if(j.openSlots.length!==n0)fs.writeFileSync(h,JSON.stringify(j,null,1));
// Narrative
let n=fs.readFileSync('research/narrative.md','utf8').replace(/\r/g,'');
if(!n.includes('src-r5-')){const r=(a,b)=>{if(!n.includes(a))throw Error('missing: '+a);n=n.replace(a,()=>b)};
r('after four rounds of research','after five rounds of research');
r('That single line is what ties her to the Hatch family.\n',`That single line is what ties her to the Hatch family.

## The doctor who did not reach home

Isaac Hubbard’s second wife, the mother of the Rev. Isaac, was [Ruth Cobb](@ruth-cobb-1781). They married on 17 December 1805. The record is not at Claremont or Tolland but at Springfield, Vermont, where Ruth was living.[^src-r5-cobb-bride-card] The minister was the Rev. R. Smiley.

Three months later, on 15 March 1806, a Dr. Samuel Cobb died at Springfield. The town clerk noted that he “departed this life at the house of Rev. R. Smiley on his way from the center of the town to his own house.”[^src-r5-cobb-death-card]

![Dr. Samuel Cobb’s death, 1806.](art-r5-dc)

The record gives his age to the day: 59 years, 7 months and 13 days. Counting back gives 2 August 1746. The old book at Tolland has the birth of [Samuel](@samuel-cobb-1746), son of Dr. Samuel Cobb, on exactly that day.[^src-r5-tolland-cobb-1743] So he was Ruth’s father. Four months after his birth, the same page records the death of his mother, [Mary Hinckley](@mary-hinckley-cobb).

![Mary Hinckley’s marriage, children and death on one page.](art-r5-t4)

Mary was probably a daughter of [Ichabod Hinckley](@ichabod-hinckley-of-tolland), who moved from Barnstable to Tolland about 1732.[^src-r5-hinckley-cbr] Ichabod was also the grandfather of Thankful Hatch, Isaac’s mother. If so, Isaac and Ruth were distant cousins and Ichabod is in this tree twice.

Behind Ichabod stand some of the first families of Barnstable. His grandfather [Samuel Hinckley](@samuel-hinckley) came from Kent on the ship Hercules in 1635. His mother was a granddaughter of the [Rev. John Lothrop](@john-lothrop-minister), who had spent two years in a London prison for his preaching.[^src-r5-otis] These steps come from published genealogies and are probable, not proven.
`);
r('Eleanor was ten.\n',`Eleanor was ten.

Eleanor’s mother was [Abigail Cutter](@abigail-cutter-1742). A deed recorded in 1789 names Isaac and Abigail Hall among the heirs of [Ebenezer Cutter](@ebenezer-cutter) of Medford and his widow Sarah.[^src-r5-cutter-deed] That proves her parents, who were cousins as well as husband and wife. The family history takes both of them back to [Elizabeth Cutter](@elizabeth-cutter-immigrant), a widow of about 65 when she crossed the Atlantic around 1640.[^src-r5-cutter-gen]

![The Cutter heirs, recorded in 1789.](art-r5-de)
`);
fs.writeFileSync('research/narrative.md',n)}
