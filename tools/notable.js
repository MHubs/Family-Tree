// Writes research/notable.json: famous cousins, ship arrivals and leaders for the Notable tab.
// line = people between the famous person and the shared ancestor (`via`), nearest first. steps = generations when no names are printed.
const fs=require('fs'),path=require('path');
const sources=[
 {id:'src-n-mayflowerhistory',title:'Famous Descendants',repository:'MayflowerHistory.com',url:'https://mayflowerhistory.com/famous-descendants',date:'read 1 January 2027',level:'web page',quote:'Prints each line of descent, name by name, from the famous person to the passenger.'},
 {id:'src-n-roberts-lathrop',title:'Notable Descendants of Rev. John Lathrop, by Gary Boyd Roberts',repository:'American Ancestors (New England Historic Genealogical Society)',url:'https://www.americanancestors.org/gary-boyd-roberts/barnstable',date:'read 1 January 2027',level:'web page',quote:'Prints each descent couple by couple, and cites the family genealogies behind it.'},
 {id:'src-n-lathrop-memoir',title:'Genealogical Memoir of the Lo-Lathrop Family, by E. B. Huntington',repository:'Internet Archive',url:'https://archive.org/details/genealogicalmemo00byuhunt',date:'1884',reference:'No. 316, Hope Lathrop',level:'machine-read text',quote:'“married, May 3, 1760, Hannah Hubbard, of Tolland.”'},
 {id:'src-n-obama-bush',title:'Obama related to Pitt, Clinton to Jolie',repository:'CBS News and Associated Press',url:'https://www.cbsnews.com/news/obama-related-to-pitt-clinton-to-jolie/',date:'March 2008',level:'web page',quote:'Reports the New England Historic Genealogical Society’s finding that the two men are tenth cousins once removed through Samuel Hinckley.'},
 {id:'src-n-capecod',title:'Kissin’ Cousins on Both Sides of the Aisle',repository:'Sand In My Shoes, a Cape Cod genealogy blog',url:'https://www.sandinmyshoescapecod.com/2015/03/kissin-cousins-on-both-sides-of-aisle.html',date:'11 March 2015',level:'web page',quote:'Summary: makes Samuel Hinckley the tenth great-grandfather of Barack Obama.'},
 {id:'src-n-perche',title:'Zacharie Cloutier and his well-known descendants',repository:'Perche-Québec',url:'https://www.perche-quebec.com/perche/individus/cloutier-zacharie-en.htm',date:'read 1 January 2027',level:'web page',quote:'Links a family chart for each person. The number of generations comes from those links.'},
 {id:'src-n-cloutier-cousins',title:'Cloutier Cousins: notable descendants of Zacharie and Xainte',repository:'cloutiercousins.wordpress.com',url:'https://cloutiercousins.wordpress.com/',date:'read 1 January 2027',level:'web page',quote:'Summary: lists the same people, and separately lists claims it considers unproven or disproven.'},
 {id:'src-n-inca-land',title:'Inca Land, by Hiram Bingham',repository:'Project Gutenberg',url:'https://www.gutenberg.org/files/10772/10772-h/10772-h.htm',date:'1922',level:'web search extract',quote:'Names “Professor Harry Ward Foote” among his companions in 1911.'}
];
const M=['src-n-mayflowerhistory'],R=['src-n-roberts-lathrop'],Q=['src-n-perche','src-n-cloutier-cousins'],L='john-lothrop-minister';
const c=(group,name,role,via,line,src,note)=>({group,name,role,via,...(Array.isArray(line)?{line}:{steps:line}),sources:src,note});
const cousins=[
 {group:'presidents',person:'ulysses-s-grant',role:'18th President; Union general'},
 {group:'presidents',person:'franklin-d-roosevelt',role:'32nd President'},
 c('presidents','John Adams','2nd President','john-alden-mayflower',['John Adams Sr.','Hannah Bass','Ruth Alden'],M),
 c('presidents','John Quincy Adams','6th President','john-alden-mayflower',['John Adams','John Adams Sr.','Hannah Bass','Ruth Alden'],M),
 c('presidents','George W. Bush','43rd President','samuel-hinckley',11,['src-n-obama-bush','src-n-capecod'],'The report gives the cousinship between the two presidents. The number of generations is worked out from it, so the degree could be off by one. His father, George H. W. Bush, would be one step nearer.'),
 c('presidents','Barack Obama','44th President','samuel-hinckley',12,['src-n-obama-bush','src-n-capecod'],'The generations between him and Samuel Hinckley are not printed in the sources read.'),
 c('culture','Julia Child','Chef and television personality','isaac-hubbard-1701',['John McWilliams Jr.','Clara Dana','William Granville Dana','Hannah Lathrop','Hannah Hubbard'],['src-n-roberts-lathrop','src-n-lathrop-memoir','src-r14-isaac-will'],'A Hubbard cousin. Captain Isaac Hubbard’s will names his daughter Hannah Lathrop, and the Lathrop genealogy gives her marriage to Hope Lathrop in 1760.'),
 c('culture','Laura Ingalls Wilder','Author of the Little House books','mercy-warren-1658',['Charles Ingalls','Lansford Ingalls','Margaret Delano','Jonathan Delano','Jabez Delano','Jonathan Delano Jr.'],M,'Some genealogies leave out Jabez, which would make the cousinship one step nearer.'),
 c('culture','Henry Wadsworth Longfellow','Poet, who wrote “The Courtship of Miles Standish” about John and Priscilla Alden','elizabeth-alden',['Zilpha Wadsworth','Peleg Wadsworth','Mercy Wiswall','Priscilla Pabodie'],M),
 c('culture','William Cullen Bryant','Poet and newspaper editor','john-alden-mayflower',['Sarah Snell','Ebenezer Snell','Zachariah Snell','Anna Alden','Jonathan Alden'],M),
 c('culture','Frederick Law Olmsted','Landscape architect of Central Park',L,['Charlotte Law Hull','Abigail Anne Doolittle','Amos Doolittle','Tamar Thompson','Joseph Thompson Jr.','Elizabeth Lathrop','Samuel Lathrop'],R),
 c('culture','Louis Comfort Tiffany','Artist in stained glass',L,['Harriet Olivia Avery Young','Anna Burnett','Sarah Avery','Anna Cushman','Susanna Shurtleff','Susanna Lathrop','Barnabas Lathrop'],R),
 c('culture','Jack Kerouac','Author of On the Road','zacharie-cloutier',10,Q),
 c('screen','Marilyn Monroe','Actor','elizabeth-alden',['Charles Stanley Gifford','Frederick Gifford','Charles Gifford','Lydia Tompkins','Uriah Tompkins','Micah Tompkins','Sarah Coe','Sarah Pabodie'],M,'This line runs through Charles Stanley Gifford as her father.'),
 c('screen','Orson Welles','Actor and film director','elizabeth-alden',['Richard Welles','Mary Head','Orson Head','Jonathan Head','Ruth Little','Fobes Little','Constant Fobes','Martha Pabodie'],M),
 c('screen','Dick Van Dyke','Actor and comedian','john-soule-duxbury',['Hazel McCord','Charles C. McCord','Susan Child','David Lorenzo Child','Susannah Tinkham','Isaiah Tinkham','Sarah Soule','Zachariah Soule','Benjamin Soule'],M),
 c('screen','Richard Gere','Actor','john-soule-duxbury',['Homer Gere','Albert Gere','George Gere','Sarah Tewksbury','Lucina Fuller','Consider Fuller','Archippus Fuller','Sarah Wright','Sarah Soule'],M),
 c('screen','Céline Dion','Singer','zacharie-cloutier',11,Q),
 c('screen','Madonna','Singer','zacharie-cloutier',10,Q),
 c('screen','Angelina Jolie','Actor','zacharie-cloutier',13,Q),
 c('screen','Ryan Gosling','Actor','zacharie-cloutier',13,Q),
 c('screen','Jim Carrey','Actor and comedian','zacharie-cloutier',11,Q),
 c('screen','Justin Bieber','Singer','zacharie-cloutier',13,Q),
 c('public','Alan Shepard','Astronaut, the first American in space','mercy-warren-1658',['Alan B. Shepard Sr.','Frederick Shepard','Rosina Johnson','Abner Johnson','Anna Delano','Silvanus Delano','Jonathan Delano Jr.'],M,'Another published chart differs in the middle generations.'),
 c('public','Amelia Earhart','Aviator','richard-warren-mayflower',['Amy Otis','Alfred Otis','Isaac Otis','Ephraim Otis','Ephraim Otis','Ephraim Otis','Mercy Little','Ephraim Little','Anna Warren'],M),
 c('public','J. P. Morgan Jr.','Banker','john-hinckley-1644',['Frances Louise Tracy','Charles Tracy','William Gedney Tracy','Jared Tracy','Anne Hinckley','Gershom Hinckley'],R,'Descends from John Hinckley and Bethia Lothrop, who are also in the direct line.'),
 c('public','Benedict Arnold','Revolutionary War general who changed sides',L,['Hannah Waterman','Elizabeth Lathrop','Samuel Lathrop Jr.','Samuel Lathrop'],R),
 c('public','Thomas E. Dewey','Governor of New York; candidate for President in 1944 and 1948',L,['George Martin Dewey Jr.','Emma Bingham','Lemuel Bingham','Hannah Lord','Mary Nevins','Mary Lathrop','Simon Lathrop','Samuel Lathrop Jr.','Samuel Lathrop'],R),
 c('public','John Foster Dulles and Allen Dulles','Brothers: Secretary of State, and director of the CIA',L,['Allen Macy Dulles','Harriet Lathrop Winslow','Harriet Wadsworth Lathrop','Charles Lathrop','Azariah Lathrop','Nathaniel Lathrop','Samuel Lathrop Jr.','Samuel Lathrop'],R),
 c('public','George F. Kennan','Diplomat',L,['Kossuth Kent Kennan','Thomas Lathrop Kennan','George Kennan','Sarah Lathrop','Denison Lathrop','Elisha Lathrop','Samuel Lathrop','Israel Lathrop','Samuel Lathrop'],R),
 c('public','Melville W. Fuller','Chief Justice of the United States',L,['Frederick Augustus Fuller','Henry Weld Fuller','Caleb Fuller','Young Fuller','Matthew Fuller','Samuel Fuller Jr.','Jane Lathrop'],R),
 c('public','C. W. Post','Breakfast cereal maker',L,['Caroline Cushman Lathrop','Erastus Lathrop','Azel Lathrop','John Lathrop','Israel Lathrop','Samuel Lathrop'],R),
 c('public','George Romney','Governor of Michigan',L,['Anne Amelia Pratt','Helaman Pratt','Parley Parker Pratt','Jared Pratt','Obadiah Pratt','Christopher Pratt','Hannah Hough','Anne Lathrop','Samuel Lathrop'],R),
 c('public','Sarah Palin','Governor of Alaska; candidate for Vice President in 2008','richard-warren-mayflower',['Sarah Sheeran','Helen Gower','James Gower','Arthur Gower','Cornelius Gower','Susan Norton','Lydia Claghorn','Susannah Gibbs','Abigail Smith','Abigail Skiffe','Lydia Snow','Abigail Warren'],M),
 c('public','Dan Quayle','44th Vice President','john-alden-mayflower',['James Quayle','Marie Cline','Delia Burras','Oscar Burras','Sally Standish','Peleg Standish','Zachariah Standish','Zachariah Standish','Ebenezer Standish','Sarah Alden'],M),
 c('public','Justin Trudeau','Prime Minister of Canada, 2015–2025','zacharie-cloutier',11,Q),
 c('public','Queen Camilla','Queen of the United Kingdom','zacharie-cloutier',12,Q)
];
const m=(person,text,...s)=>({person,text,sources:s});
const voyages=[
 {name:'Mayflower',year:'1620',to:'Plymouth',people:[m('richard-warren-mayflower','His wife and children followed later.','src-r4-bradford-list'),m('john-alden-mayflower','Hired as the ship’s cooper.','src-r20-bradford-mullins'),m('priscilla-mullins','The only one of her family on board to survive the first winter.','src-r20-bradford-mullins'),m('william-mullins-mayflower','Died in the first winter.','src-r20-bradford-mullins'),m('george-soule-mayflower','Came as a servant of Edward Winslow.','src-r20-bradford-soule')]},
 {name:'Handmaid',year:'1630',to:'Plymouth',people:[m('samuel-eddy-plymouth','Left London in August and landed in October.','src-r20-eddy-samuel')]},
 {name:'Lyon',year:'1632',to:'New England',people:[m('john-coggeshall-president','Came with his wife and three children.','src-r20-ne-genealogyofantho00anth0-68')]},
 {name:'Increase',year:'1635',to:'New England',people:[m('matthew-marvin','Came with his wife and five children.','src-r19-marvin-children'),m('thomas-josselyn-settler','An ancestor on the Bemis side. Matthew Marvin is on the Hubbard side.','src-r20-josselyn-thomas')]},
 {name:'Hercules',year:'1635',to:'Plymouth Colony',people:[m('samuel-hinckley','Came from Tenterden in Kent.','src-r5-otis'),m('sarah-unknown-hinckley','Came with her husband.','src-r5-otis')]},
 {name:'Susan and Ellen',year:'1635',to:'Massachusetts',people:[m('thomas-parker-deacon-reading','Settled at Lynn, then Reading.','src-r20-ne-genealogicalhist1639eato-137'),m('percival-green-cambridge','Settled at Cambridge.','src-r20-ne-historyofcambrid00paig-604')]},
 {name:'Yale Peruvian Expedition',year:'1911',to:'Machu Picchu',expedition:true,people:[m('harry-ward-foote-1875','Went as naturalist on the 1911 expedition on which Hiram Bingham reached Machu Picchu.','src-r7-foote','src-n-inca-land')]}
];
const leaders=[
 m('john-coggeshall-president','First president of the Rhode Island colony. He died in office.','src-r20-ne-genealogyofantho00anth0-68'),
 m('william-freeborn-of-portsmouth','Signed the Portsmouth Compact, which founded the first town on Aquidneck Island.','src-r13-compact'),
 m('john-lothrop-minister','Led an independent church in London, was jailed for it, and brought his people to found Barnstable.','src-r5-otis'),
 m('george-hubbard-of-guilford','Sat in the Connecticut General Court and was among the founders of Milford.','src-r13-stiles','src-r13-milford'),
 m('john-bishop-guilford','Signed the covenant that founded Guilford, Connecticut.','src-r14-guilford-covenant'),
 m('john-warham-rev','Minister of Windsor, Connecticut, in its early years.','src-r20-ne-historyofdescend21dwig-630'),
 m('matthew-marvin','A first settler of Norwalk, Connecticut.','src-r13-norwalk'),
 m('john-hubbard-of-hadley','One of four ancestors who agreed to found Hadley, Massachusetts.','src-r13-hadley'),
 m('stephen-steele-1696','First minister of Tolland, Connecticut.','src-hub-waldo'),
 m('edmund-bemis-captain','Marched as a lieutenant on the alarm of 19 April 1775.','src-r12-mass-soldiers'),
 m('isaac-hall-1740','Captain of the Medford minutemen, generally taken to be the man Paul Revere woke on his ride.','src-r3-revere','src-r3-cutter-gen'),
 m('george-hubbard-1739','Ensign in a battalion raised to reinforce Washington at New York in 1776.','src-hub-rosc'),
 m('jonathan-hatch-hubbard-1768','Judge and congressman for Vermont.','src-r8-day-jonathan'),
 m('ruth-weaver-hubbard-1897','Led Philadelphia’s visiting nurses for 25 years and was president of the national public health nurses’ association.','src-hub-freeman-1955'),
 m('mary-foote-painter','Portrait painter. Her papers are at Yale.','src-r18-mary-foote-papers')
];
fs.writeFileSync(path.join(__dirname,'../research/notable.json'),JSON.stringify({sources,cousins,voyages,leaders},null,1));
console.log(cousins.length,'cousins',voyages.length,'voyages',leaders.length,'leaders');
