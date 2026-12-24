/* CHEM 3A Spring 2027 Canvas map: ONE copy, used by home.html, chapter.html and orientation.html.
   New term? Change CANVAS (course number), then the module numbers (m) from the address of each Canvas module. w = weeks in weeks.js.
   o = the week the module opens, when that is before the first week in w. Publish the module in Canvas by that Sunday: the home page links to it from then on.
   p = the picture in art/btn/ (Dr. Dan's own Canva buttons; the words under each picture come from n and s). */
var CANVAS='https://scccd.instructure.com/courses/149606/';
var UNITS=[
 {t:'Start here',c:'#2f8fd0',b:'#eef7fd',l:[{m:1418444,p:'week0',n:'Week 0: Orientation',s:'Do this before class starts',w:[]}]},
 {t:'Unit 1 · builds to Exam #1',c:'#e0675a',b:'#fff1ee',l:[
  {m:1418446,p:'measure',n:'Measurement',s:'Chapter 1',w:[1]},
  {m:1418447,p:'convert',n:'Unit conversions and atoms',s:'Chapters 1–2',w:[2]},
  {m:1418448,p:'atoms',n:'Atoms, light and electrons',s:'Chapters 2–3',w:[3]},
  {m:1418449,p:'config',n:'Electron configurations',s:'Chapters 3–4',w:[4]},
  {m:1418450,p:'naming',n:'Compounds and naming',s:'Chapter 4',w:[4,6]},
  {m:1418451,p:'exam1',n:'Exam #1 study module',s:'Chapters 1–4',w:[5],o:4,g:1}]},
 {t:'Unit 2 · builds to Exam #2',c:'#d99a1e',b:'#fff8e6',l:[
  {m:1418452,p:'mole',n:'The mole',s:'Chapter 5',w:[5]},
  {m:1418453,p:'lewis',n:'Lewis structures and shapes',s:'Chapter 6',w:[6,7]},
  {m:1418454,p:'forces',n:'Forces and first reactions',s:'Chapters 7 and 10',w:[7,8]},
  {m:1418456,p:'reactions',n:'Chemical reactions',s:'Chapter 10',w:[8,9]},
  {m:1418455,p:'heat',n:'Heat and phase changes',s:'Chapter 7',w:[10],o:8},
  {m:1418457,p:'exam2',n:'Exam #2 study module',s:'Chapters 5, 6, 7 and 10',w:[11,12],g:1}]},
 {t:'Unit 3 · builds to the final',c:'#43a89b',b:'#edf9f6',l:[
  {m:1418459,p:'gases',n:'Gases',s:'Chapter 8',w:[10]},
  {m:1418460,p:'solutions',n:'Solutions',s:'Chapter 9',w:[11]},
  {m:1418461,p:'stoich',n:'Stoichiometry',s:'Chapter 11',w:[12,13]},
  {m:1418462,p:'acids',n:'Acids and bases',s:'Chapter 12',w:[14]},
  {m:1418463,p:'equil',n:'Equilibrium',s:'Chapter 13',w:[15,16]},
  {m:1418464,p:'nuclear',n:'Nuclear chemistry',s:'Chapter 14',w:[16,17]}]},
 {t:'Finish strong',c:'#8f7ad8',b:'#f5f1ff',l:[
  {m:1418465,p:'practical',n:'Lab Practical',s:'Hands-on lab exam',w:[16],o:15,g:1},
  {m:1418466,p:'retake',n:'Exam retakes',s:'Exam #1 or #2',w:[17],o:13},
  {m:1418467,p:'final',n:'Final exam study module',s:'Everything, all in one place',w:[17,18],g:1},
  {m:1418445,p:'handouts',n:'Handouts and study aids',s:'Useful all semester',w:[]}]}];
/* Labs with a PUBLISHED pre-lab quiz: experiment -> Canvas assignment number. Add a line when you publish another one. */
var PRELAB={'1a':5039109,'3z':5039111,'5a':5039112,'6a':5039113,'7a':5039114,'8a':5039116,'12b':5039108};
/* one picture button: p = art/btn name, b = title, s = small line */
function picBtn(h,p,b,s,x){return '<a class="pbtn '+(x||'')+'" href="'+h+'" target="'+(/instructure/.test(h)?'_top':'_blank" rel="noopener')+'"><img src="art/btn/'+p+'.webp" alt="" width="640" height="360" loading="lazy"><span><b>'+b+'</b><small>'+s+'</small></span></a>'}
function modUrl(m){return CANVAS+'modules/'+m}
/* the week a module opens, or 0 if it is open now (home page shows "Opens Week 5" and no link until that Sunday) */
function opensIn(m){var o=m.o||m.w[0]||0,W=WEEKS.filter(function(x){return x.w===o})[0];return !W||o<=1||new Date()>=D(W.d)?0:o}
function weekNow(){var t=new Date();t.setHours(0,0,0,0);return WEEKS.findIndex(function(w){var e=D(w.d);e.setDate(e.getDate()+6);return t<=e})}
function esc(s){return String(s).replace(/&(?!\w+;)/g,'&amp;').replace(/</g,'&lt;')}
/* section and check-offs share one saved record with the syllabus and My Lab Schedule: read fresh before every write */
var KEY='dd-syllabus-3A-SP27';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function save(k,v){try{var s=load();s[k]=v;localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
/* Canvas: size this frame to its content, and let framed games size themselves inside this page */
(function(){
 function send(){try{parent.postMessage(JSON.stringify({subject:'lti.frameResize',height:Math.ceil(document.querySelector('.wrap').getBoundingClientRect().height)+8}),'*')}catch(e){}}
 if(window.parent!==window)new ResizeObserver(send).observe(document.querySelector('.wrap'));
 addEventListener('message',function(e){var d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}
  if(!d||d.subject!=='lti.frameResize'||!(+d.height>0))return;
  document.querySelectorAll('iframe[data-grow]').forEach(function(f){if(f.contentWindow===e.source)f.style.height=Math.min(+d.height,6000)+'px'})});
})();
/* First-week checklist: home page and orientation share one list and one set of check-offs */
var TODO=[['Read the syllabus and get your quiz code','./?final'],['Introduce yourself, then reply to 2 classmates',CANVAS+'discussion_topics/2925144'],['Join the class Discord',CANVAS+'assignments/5039216'],['Join the YouTube channel',CANVAS+'assignments/5039120'],['Take the Syllabus and Welcome Check-In (required)',CANVAS+'quizzes/1217211'],['Sign the Lab Safety Contract',CANVAS+'assignments/5039280'],['Do the College Playbook and turn in your Syllabus Hunt code',CANVAS+'quizzes/1217266']];
function todoList(ul,bar,count){
 function list(){var d=load().first||[];ul.innerHTML=TODO.map(function(t,n){var on=d.indexOf(n)>=0;return '<li class="'+(on?'done':'')+'"><button type="button" data-n="'+n+'" aria-pressed="'+on+'" aria-label="Done: '+esc(t[0])+'">✓</button><a href="'+t[1]+'" target="'+(/instructure/.test(t[1])?'_top':'_blank')+'">'+esc(t[0])+'</a></li>'}).join('');
  bar.style.width=d.length/TODO.length*100+'%';count.textContent=d.length===TODO.length?'🎉 All done. You\'re ready for CHEM 3A!':d.length+' of '+TODO.length+' done'}
 list();ul.onclick=function(e){var b=e.target.closest('button');if(!b)return;var n=+b.dataset.n,d=load().first||[],p=d.indexOf(n);if(p<0)d.push(n);else d.splice(p,1);save('first',d);list();ul.querySelector('[data-n="'+n+'"]').focus({preventScroll:true})}}
