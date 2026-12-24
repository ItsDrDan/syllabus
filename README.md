# Dr. Dan's interactive syllabi

Live: https://itsdrdan.github.io/syllabus/

- `chem3a/`: CHEM 3A Introductory General Chemistry, Spring 2027 (Fresno City College).

Each syllabus is an `index.html` plus an `art/` folder (cartoon Dr. Dan and lab-coat cat pictures made in ChatGPT; full-size originals and `cut.py` are in `Study Games/Syllabus art source`). `chem3a/schedule.html` is **My Lab Schedule**: one section's labs, Skill Checks and exams by week, made for a Canvas page (`?section=33361` picks a section). It and the syllabus both read the week plan in `chem3a/weeks.js` (`WEEKS`, `SECTS`, `MOVED`, `MONLAB`). After editing `weeks.js`, raise its `?v=` number in every page that loads it (`index.html`, `schedule.html`, `home.html`, `chapter.html`, `orientation.html`, `shelf.html`). A test goes in lecture only when both sections that share that lecture take it together.

`chem3a/home.html` is the **Canvas home page** and `chem3a/chapter.html?ch=1` is the **chapter guide**. Both use `hub.css` and `course.js` (Canvas course number, module numbers, and which pre-lab quizzes are published). Chapter content is in `chapters.js`. `chem3a/orientation.html?p=1` to `6` are the **orientation pages** (text in `orientation.js`); they and the chapter guide share `guide.js`. The first-week checklist is `TODO` in `course.js`, shared with the home page. If a policy changes in the syllabus, change it in `orientation.js` too. After editing `hub.css`, `course.js`, `guide.js`, `orientation.js` or `chapters.js`, raise their `?v=` numbers too.

To make a new term or course, copy the folder and edit `weeks.js` and the data arrays at the top of the script (`KEY_DATES`, `CATS`, `SCEN`, `SORT`, `GEAR`) and every yellow `<span class="tbd">` box. Add `?final` to the address to hide the draft note.

Not a study game: `meta.json` has `"display": false`, so this repo stays off the Study Hub and the FCC-Chem/tools game catalog.
