/* CHEM 3A Spring 2027 week plan. ONE copy, used by index.html (syllabus), schedule.html (My Lab Schedule), home.html (Canvas home) and chapter.html.
   After any edit, raise the ?v= number on weeks.js in ALL FOUR pages so phones load the new plan. */
function D(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
var WEEKS=[
 {w:1,d:'2027-01-10',lec:'Ch 1–2: How scientists communicate, sig figs, rounding, scientific notation',lab:'EXP 0A · Lab Exploration',ev:[],note:'First week of class!'},
 {w:2,d:'2027-01-17',lec:'Ch 2: Dimensional analysis and atoms',lab:'EXP 1A · Making Measurements',ev:[['sc','Skill Check #1: Sig figs & measuring']],off:'No class Monday (MLK Day)',note:'Tue/Thu lecture (33361 and 33362): take Skill Check #1 together in Thursday lecture. Monday lab (33361): no lab, so Exp 1a moves to Week 3'},
 {w:3,d:'2027-01-24',lec:'Ch 3: Matter, energy, and atoms',lab:'EXP 3z · Found or Forgery: A Case Study',ev:[['sc','Skill Check #2: Conversions & density']],note:'Monday lab (33361): Exp 1a this week (Exp 3z next week)'},
 {w:4,d:'2027-01-31',lec:'Ch 4: Electrons, bonding, compounds, and molecules',lab:'EXP 4b · Rolling for Compound Initiative, then Exam #1 Study Hall',ev:[['sc','Skill Check #3: Atoms, isotopes & types of matter']],note:'Monday lab (33361): Exp 3z this week'},
 {w:5,d:'2027-02-07',lec:'Ch 5: Moles and matter (moles, as in the animal?)',lab:'Exam #1, then Team Assessment #1',ev:[['ex','Exam #1 (Ch 1–4) + Team Assessment #1']],off:'No class Friday (Lincoln Day)',note:'Monday lab (33361): Exam #1, then Exp 4b'},
 {w:6,d:'2027-02-14',lec:'Ch 6: Naming and molecular shape',lab:'Tue–Thu: Workshop · Naming & Formulas (Monday students welcome)',ev:[['sc','Skill Check #4: Electron configurations & ionic names']],off:'No class Monday (Washington Day)',note:'Tue/Thu lecture (33361 and 33362): take Skill Check #4 together in Thursday lecture. Monday lab (33361): no lab'},
 {w:7,d:'2027-02-21',lec:'Ch 6–7: Electronegativity, polarity, IMFs',lab:'EXP 5a · Empirical Formula',ev:[['sc','Skill Check #5: Moles & empirical formulas']]},
 {w:8,d:'2027-02-28',lec:'Ch 10: Balancing and predicting reactions',lab:'EXP 6a · Molecular Modeling',ev:[['ms','Mastery Skill Check #1 (replaces lowest of #1–5)']]},
 {w:9,d:'2027-03-07',lec:'Ch 10: Aqueous reactions and solubility',lab:'EXP 10a · Types of Reactions',ev:[['sc','Skill Check #6: Lewis structures, shape & polarity']]},
 {w:10,d:'2027-03-14',lec:'Ch 8: Gases',lab:'EXP 7a · Calorimetry, then a Reactions Workshop if time',ev:[['sc','Skill Check #7: Heat & intermolecular forces']]},
 {brk:true,d:'2027-03-21',txt:'🌴 Spring recess: no classes. Rest up!'},
 {w:11,d:'2027-03-28',lec:'Ch 9: Solutions and molarity',lab:'EXP 8a · Determine the Gas Constant R, then Exam #2 Study Hall',ev:[['sc','Skill Check #8: Balancing & predicting reactions']]},
 {w:12,d:'2027-04-04',lec:'Ch 11: Stoichiometry',lab:'Exam #2',ev:[['ex','Exam #2 (Ch 5, 6, 7 and 10)']]},
 {w:13,d:'2027-04-11',lec:'Ch 11: Stoichiometry and limiting reactants',lab:'EXP 9a · Solutions and Dilutions',ev:[['sc','Skill Check #9: Reaction types & net ionic equations']],note:'Exam retake sign-ups open'},
 {w:14,d:'2027-04-18',lec:'Ch 12: Acids and bases',lab:'EXP 12b · Determination of Citric Acid in Soda',ev:[['sc','Skill Check #10: Gases, molarity & stoichiometry']]},
 {w:15,d:'2027-04-25',lec:'Ch 13: Equilibrium',lab:'EXP 12a · pH of Household Items',ev:[]},
 {w:16,d:'2027-05-02',lec:'Ch 13–14: Equilibrium, nuclear chemistry',lab:'🧪 Lab Practical',ev:[['lab','Lab Practical (in your lab)']]},
 {w:17,d:'2027-05-09',lec:'Ch 14: Nuclear chemistry + Final Exam details',lab:'Mastery Skill Check #2, then Final Exam Study Hall (exam retakes in the room)',ev:[['ms','Mastery Skill Check #2 (replaces lowest of #6–10)'],['fin','Exam retakes']],note:'Last week for late work (see Canvas)'},
 {w:18,d:'2027-05-16',lec:'Finals week',lab:'—',ev:[['fin','🏁 ACS Final Exam (time TBA)']],note:'Exam retakes. Extra credit stamp page due (see Canvas).'}
];
/* countdown for each lab section. Skill Checks and exams happen in lab, so a test's day = its week + the section's lab day.
   Schedule changed? Edit the week in WEEKS. If only the Monday lab moves, edit MOVED (tests) and MONLAB (labs):
   w = week, day = 1 Mon to 4 Thu, at = where it happens.
   A test goes in lecture ONLY when both sections that share that lecture take it together (his rule, 2026-12-24). */
var SECTS={'33361':['Mon',1,'12:30–3:35 PM · NS 338','Tue & Thu 2:00–3:15 PM · FH 101'],'33389':['Tue',2,'9:00–11:50 AM · NS 338','Mon & Wed 9:00–10:15 AM · S 200'],'33362':['Wed',3,'12:30–3:20 PM · NS 338','Tue & Thu 2:00–3:15 PM · FH 101'],'33390':['Thu',4,'9:00–11:50 AM · NS 338','Mon & Wed 9:00–10:15 AM · S 200']};
/* What the Monday lab does in the weeks it differs. '' = no lab. */
var MONLAB={2:'',3:'EXP 1A · Making Measurements',4:'EXP 3z · Found or Forgery: A Case Study',5:'Exam #1, then EXP 4b · Rolling for Compound Initiative',6:''};
var TTH={'Skill Check #1':{w:2,day:4,at:'lecture'},'Skill Check #4':{w:6,day:4,at:'lecture'}},MOVED={'33361':TTH,'33362':TTH},DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function tests(sec){var out=[];WEEKS.forEach(function(w){if(w.brk)return;w.ev.forEach(function(e){
  if(!/^(sc|ms|ex|lab)$/.test(e[0]))return;
  var name=e[1].split(':')[0].split(' (')[0],mv=(MOVED[sec]||{})[name]||{},wk=mv.w||w.w,day=sec?mv.day||SECTS[sec][1]:6,W=WEEKS.filter(function(x){return x.w===wk})[0],d=D(W.d);
  d.setDate(d.getDate()+day);out.push({q:e[0]==='sc'||e[0]==='ms',n:name,full:e[1],w:wk,d:d,on:DAYS[day],at:mv.at||'lab'})})});
 return out.sort(function(a,b){return a.d-b.d})}
