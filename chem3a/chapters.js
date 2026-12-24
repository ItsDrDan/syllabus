/* One entry per chapter guide (chapter.html?ch=1). file: = Canvas file number (students must be signed in to Canvas to open it).
   Parts with no data are left out, so a chapter can skip flash cards or videos. */
var BOOK='https://chem.libretexts.org/Courses/Fresno_City_College/Introductory_Chemistry%2C_Atoms_First_for_FCC/';
var CH={
 '1':{t:'Measurement',k:'Chapter 1 · Week 1',m:1418446,
  hook:'In September 1999, NASA lost the <b>Mars Climate Orbiter</b>. One team worked in English units (pound-force seconds). The navigation software expected SI units. Nobody converted, and a multimillion-dollar spacecraft was destroyed.',
  ask:'<b>Why it matters to you:</b> a nurse who mixes up milligrams and micrograms makes the same mistake. This chapter is how you avoid it.',
  more:['Read about the orbiter','https://en.wikipedia.org/wiki/Mars_Climate_Orbiter'],
  vids:[['9XwPn-Sb-Ro','Metric vs. Imperial: Three Measurement Mishaps (Wall Street Journal)'],['hQpQ0hxVNTg','Unit Conversion & Significant Figures (Crash Course Chemistry)']],
  goals:['Write very large and very small numbers in <b>scientific notation</b>.','Decide which digits are <b>significant</b>, and report a measurement to the right digit.','Round answers correctly after adding, subtracting, multiplying and dividing.','<b>Convert units</b> when you\'re given the conversion factors.','Know the <b>SI prefixes</b> (kilo, centi, milli and friends).','Calculate <b>density</b>, and use it to find a mass or a volume.','Convert between <b>°C, °F and K</b>. The formulas are on your Yellow Sheet.'],
  guide:39551714,
  read:[['Chapter 1, Sections 1 to 4',BOOK+'01%3A__Basics_of_Measurement']],
  slides:[['Lecture 1: Measurements and Sig Figs',39551876,39551875]],
  cards:[['260805219','Chapter 1 flash cards, set 1'],['260797481','Chapter 1 flash cards, set 2']],print:39551716,printNote:'The cards say "Chapter 4" because they use an older book\'s numbering. They\'re the right ones.',
  play:['Sig Fig Sleuth','https://itsdrdan.github.io/sigfig/?course=3A&class=drdan'],
  games:[['📐','Metric Prefixes','https://itsdrdan.github.io/metric/?course=3A&class=drdan'],['⚖️','Algebra for Chemistry','https://itsdrdan.github.io/algebratrainer/?course=3A&class=drdan'],['💉','Convert It!','https://itsdrdan.github.io/dosage/?course=3A&class=drdan']]},
 '2':{t:'Atoms',k:'Chapter 2 · Weeks 2–3',m:1418448,
  hook:'The iodine in table salt helps keep your thyroid healthy. Add just <b>four neutrons</b> to that atom and you get iodine-131, which is radioactive. Doctors use it to treat thyroid cancer. Both atoms are iodine, because both have 53 protons.',
  ask:'<b>Why it matters to you:</b> protons tell you the element, neutrons tell you the isotope, and electrons tell you the charge. This chapter is how you count all three.',
  more:['Read about radioactive iodine treatment','https://medlineplus.gov/ency/article/007702.htm'],
  vids:[['ipzFnGRfsfE','How Can You See an Atom? (Reactions)'],['xazQRcSCRaY','The 2,400-year search for the atom (TED-Ed)']],
  goals:['Tell an <b>observation, law, hypothesis and theory</b> apart.','Draw an atom. Protons and neutrons are in the tiny <b>nucleus</b>, and electrons are around it.','Find an element by its <b>group and period</b>, and tell if it\'s a metal, nonmetal or metalloid.','Read and write <b>nuclear symbols</b> with the mass number, atomic number and charge.','Count the <b>protons, neutrons and electrons</b> in an isotope or ion.','Tell a <b>cation</b> (lost electrons) from an <b>anion</b> (gained electrons).','Calculate an <b>average atomic mass</b> from the percent and mass of each isotope.','Sort matter into <b>elements, compounds and mixtures</b>. We do this in Lecture 5, but the book covers it in Sections 4.1 and 4.2.'],
  guide:39551714,
  read:[['Chapter 2, Sections 1 to 8',BOOK+'02%3A_Atomic_Structure']],
  slides:[['Lecture 5: Atomic Theory and the Anatomy of Atoms',39551884,39551883]],
  cards:[['256442275','Chapter 2 and 3 flash cards: Atoms and the Periodic Table']],print:39551882,printNote:'The cards say "Chapter 1" because they use an older book\'s numbering. They\'re the right ones.',
  play:['Symbol Safari','https://itsdrdan.github.io/elements/?course=3A&class=drdan'],
  games:[['🕵️','Periodic Pursuit!','https://itsdrdan.github.io/periodicpursuit/?course=3A&class=drdan']]}
};
