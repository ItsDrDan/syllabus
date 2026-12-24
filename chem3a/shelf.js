/* Games and Handouts page (shelf.html?show=games or ?show=handouts). Two Canvas pages show this one file.
   ARC = arcade games in shelf order: slug -> [short line, picture is art/arcade/slug.webp]. Names come from hubgames.js (Study Hub).
   Only games that are on the Study Hub belong here. FEAT = featured arcade game by class week: [slug, why this one now].
   WEEK = practice games by class week, matching the lecture plan in weeks.js. */
var ARC={beakersbeasts:'Explore a dungeon. Every hit needs a right answer.',molekyway:'Fly planet to planet, one for each chapter.',trailmixture:'Lead a lab cart down the trail, one stop per chapter.',lablostfound:'Find the right lab equipment in a busy room.',periodicpursuit:'Chase a thief across the periodic table.',saltmine:'Link tiles into compounds, then name them.',shapeshifter:'Build a Lewis structure and watch it snap into shape.',buffertower:'Build towers that keep the pH in range.'};
var FEAT={
 1:['lablostfound','Lab starts this week. Learn what everything is called before you need it.'],
 2:['lablostfound','You measure with real glassware soon. Get to know it here first.'],
 3:['periodicpursuit','We are on atoms and the periodic table, and that is how you catch this thief.'],
 4:['saltmine','Naming starts now. Get a head start on ions and formulas.'],
 5:['molekyway','Exam #1 is this week. Fly through the planets for Chapters 1 to 4.'],
 6:['saltmine','It is naming week. Play a few rounds before the workshop.'],
 7:['shapeshifter','Lewis structures and shapes take practice. This makes it fun.'],
 8:['shapeshifter','You build models in lab this week. Practice the shapes first.'],
 9:['shapeshifter','Skill Check #6 is on Lewis structures, shapes and polarity.'],
 10:['trailmixture','Two chapters at once this week. Mix up your practice on the trail.'],
 11:['beakersbeasts','Exam #2 is coming up. Pick Chapters 5, 6, 7 and 10 and start a run.'],
 12:['molekyway','Exam #2 is this week. Visit the planets for Chapters 5, 6, 7 and 10.'],
 13:['trailmixture','A good week to go back over the chapters you have finished.'],
 14:['buffertower','We are on acids and bases, and this one is all about pH.'],
 15:['buffertower','pH lab this week. Keep your towers in range.'],
 16:['lablostfound','The Lab Practical is this week. Make sure you know your equipment.'],
 17:['beakersbeasts','The final covers everything, and so does this dungeon.'],
 18:['molekyway','Last lap! Fly through all 14 chapters before the final.']};
var WEEK={1:['sigfig','elements','algebratrainer'],2:['dosage','metric','sigfig'],3:['dosage','elements','quantumchemistry'],4:['quantumchemistry','ionicformula','polyatomic'],5:['moles','ionicformula','quantumchemistry'],6:['ionicformula','polyatomic','lewisstructures'],7:['moles','lewisstructures','IMF'],8:['reactions','lewisstructures','IMF'],9:['reactions','redox','lewisstructures'],10:['gaslaws','thermochemistry','IMF'],11:['gaslaws','reactions','thermochemistry'],12:['stoichiometry','reactions','thermochemistry'],13:['stoichiometry','reactions','redox'],14:['acidbase','stoichiometry','gaslaws'],15:['equilibrium','acidbase','kinetics'],16:['nuclear','equilibrium','labpractical'],17:['finalexam','nuclear','equilibrium'],18:['finalexam','nuclear','equilibrium']};
/* color, edge, name, file number, what is on it, when to use it */
var SHEETS=[
 ['#ffe98a','#d1a800','Yellow Sheet',39551986,'Periodic table and unit conversions','Every chapter, starting in Week 1'],
 ['#bfe8b8','#4f9a48','Green Sheet',39551985,'Naming ions and solubility rules','Chapter 4 for naming, Chapter 10 for solids'],
 ['#b9dcf7','#3d86bd','Blue Sheet',39551982,'Naming flow chart','Chapter 4, when you are not sure which rules to use'],
 ['#d5d9dd','#7f8a93','Gray Sheet',39551981,'VSEPR shapes and electronegativity','Chapter 6 for shapes and polarity'],
 ['#ffffff','#9aa8b3','White Sheet',39551984,'Helpful general chemistry tables','Any time you need to look something up']];
/* small drawing on each sheet, same order (drawn here: the real sheets hold other people's pictures, so they stay in Canvas) */
var DRAW=['<path d="M12 36v44h68V36H68v12H24V36zM12 48h68M12 64h68M24 48v32M35 48v32M46 48v32M57 48v32M68 48v32M24 94h45"/>','<g stroke="none" fill="#2f6e2a" font-family="Nunito,sans-serif" font-weight="800" text-anchor="middle"><text x="44" y="46" font-size="22">Na⁺</text><text x="44" y="72" font-size="22">Cl⁻</text><text x="44" y="98" font-size="22">O²⁻</text></g>','<rect x="29" y="20" width="34" height="18" rx="4"/><path d="M46 38v12M24 62V50h44v12"/><rect x="9" y="62" width="30" height="18" rx="4"/><rect x="53" y="62" width="30" height="18" rx="4"/><path d="M24 80v16M68 80v16"/>','<path d="M46 48 24 76M46 48l22 28"/><circle cx="46" cy="46" r="13" fill="#fff"/><circle cx="23" cy="78" r="9" fill="#fff"/><circle cx="69" cy="78" r="9" fill="#fff"/><path d="M39 25h.1M53 25h.1" stroke-width="6"/>','<path d="M14 26h64v66H14zM14 42h64M14 58h64M14 75h64M36 26v66"/>'];
(function(){
 var $=function(i){return document.getElementById(i)},q=new URLSearchParams(location.search);
 var i=weekNow(),W=WEEKS[i<0?WEEKS.length-1:i];
 /* before class starts and over spring break, look ahead to the next class week */
 while(W.brk&&WEEKS[i+1])W=WEEKS[++i];
 var w=W.w,f=FEAT[w];
 $('feat').innerHTML='<img src="art/arcade/'+f[0]+'.webp" alt="" width="960" height="504"><div><span class="ap">⭐ Featured for Week '+w+'</span><h2>'+esc(HUBGAMES[f[0]][0])+'</h2><p>'+f[1]+'</p><a class="btn" target="_blank" rel="noopener" href="'+GAME(f[0])+'">Play now</a></div>';
 $('arcade').innerHTML=Object.keys(ARC).filter(function(k){return HUBGAMES[k]}).map(function(k){return '<a class="ag" target="_blank" rel="noopener" href="'+GAME(k)+'"><img src="art/arcade/'+k+'.webp" alt="" width="960" height="504" loading="lazy"><span><b>'+esc(HUBGAMES[k][0])+'</b><small>'+ARC[k]+'</small></span></a>'}).join('')+'<a class="ag all" target="_blank" rel="noopener" href="https://itsdrdan.github.io/games/?course=3A&class=drdan#/course/3A"><img src="https://itsdrdan.github.io/games/assets/logo-180.png" alt="" width="180" height="180" loading="lazy"><span><b>All CHEM 3A games</b><small>Sorted by chapter in the Study Hub</small></span></a>';
 $('wkh').textContent='Practice for Week '+w;
 $('week').innerHTML=gameTiles(WEEK[w].map(function(k){return ['🎮',k,GAME(k)]}));
 $('big').innerHTML=gameTiles([['🧪','Station Rotation!',GAME('labpractical')],['💪','Exam Retake Prep',GAME('retakeprepCHEM3A')],['👑','Final Boss!',GAME('finalexam')],['🔎','ACS Gap Finder!',GAME('acsgapfinder')]]);
 $('sheets').innerHTML=SHEETS.map(function(s,n){return '<section class="sheet"><span class="paper" style="--p:'+s[0]+';--e:'+s[1]+'" aria-hidden="true"><svg viewBox="0 0 92 119" fill="none" stroke="'+s[1]+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+DRAW[n]+'</svg></span><div><h3>'+s[2]+'</h3><p>'+s[4]+'</p><p class="use"><b>Use it:</b> '+s[5]+'</p>'+gFile(s[3],'Open the '+s[2],n?'btn alt':'btn')+'</div></section>'}).join('');
 function t(h,e,b,s,top){return '<a class="tile" target="'+(top?'_top':'_blank" rel="noopener')+'" href="'+h+'"><span class="e" aria-hidden="true">'+e+'</span><span><b>'+b+'</b><small>'+s+'</small></span></a>'}
 $('more').innerHTML='<div class="tiles">'+t('https://itsdrdan.github.io/games/roadmap.html?course=3A&class=drdan','🗺️','Study Roadmap','What to do, in order')+t('https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry_Atoms_First_for_FCC','📖','Free textbook','Read it online')+t(CANVAS+'pages/everything-you-need-to-ace-chemistry-in-one-big-fat-book-pdf','📚','Extra support book','When the textbook is too much',1)+'</div>';
 function show(v){document.querySelectorAll('.swap button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v)});
  $('games').hidden=v!=='games';$('handouts').hidden=v!=='handouts';
  $('art').hidden=v==='games';$('ttl').textContent=v==='games'?'Games and Arcade':'Handouts';$('sub').textContent=v==='games'?'Pick one and play. Ten minutes a day adds up.':'Everything worth printing, in one place.';document.title=$('ttl').textContent+' · CHEM 3A · Dr. Dan'}
 document.querySelector('.swap').onclick=function(e){var b=e.target.closest('button');if(b)show(b.dataset.v)};
 show(q.get('show')==='handouts'?'handouts':'games');
})();
