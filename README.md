# Dr. Dan's interactive syllabi

Live: https://itsdrdan.github.io/syllabus/

- `chem3a/`: CHEM 3A Introductory General Chemistry, Spring 2027 (Fresno City College).

Each syllabus is an `index.html` plus an `art/` folder (cartoon Dr. Dan and lab-coat cat pictures made in ChatGPT; full-size originals and `cut.py` are in `Study Games/Syllabus art source`). `chem3a/schedule.html` is **My Lab Schedule**: one section's labs, Skill Checks and exams by week, made for a Canvas page (`?section=33361` picks a section). It and the syllabus both read the week plan in `chem3a/weeks.js` (`WEEKS`, `SECTS`, `MOVED`, `MONLAB`). After editing `weeks.js`, raise its `?v=` number in both pages.

To make a new term or course, copy the folder and edit `weeks.js` and the data arrays at the top of the script (`KEY_DATES`, `CATS`, `SCEN`, `SORT`, `GEAR`) and every yellow `<span class="tbd">` box. Add `?final` to the address to hide the draft note.

Not a study game: `meta.json` has `"display": false`, so this repo stays off the Study Hub and the FCC-Chem/tools game catalog.
