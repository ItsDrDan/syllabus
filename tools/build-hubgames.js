// Writes chem3a/hubgames.js: game names and pictures copied from the Study Hub list (games/data/hub.js),
// so the game buttons in the Canvas guides always match the hub. Rerun after a hub game changes.
// node tools/build-hubgames.js   (needs the games repo next to this one)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),G=path.join(R,'..','games');
global.window={};require(path.join(G,'data/hub.js'));const H=window.HUB_DATA,hide=new Set(H.hide),out={};
const add=g=>{const m=g.title.match(/^(.*?)(?: \((.*)\))?$/),slug=g.url.match(/github\.io\/([^/]+)\//)[1];out[slug]=[m[1],m[2]||'',g.logo,g.arcade?1:0]};
H.games.filter(g=>(g.courses||[]).includes('3A')&&!hide.has(g.id)&&g.logo).forEach(add);H.merged.filter(g=>g.id==='metric').forEach(add);
out.finalexam[0]='Final Boss!';out.finalexam[1]='Final Exam Review';
for(const k in out)if(!fs.existsSync(path.join(G,out[k][2])))throw Error('missing picture '+out[k][2]);
fs.writeFileSync(path.join(R,'chem3a/hubgames.js'),'/* Made by tools/build-hubgames.js from the Study Hub list. Do not edit by hand. slug:[name, topic, picture, arcade] */\nvar HUBGAMES='+JSON.stringify(out).replace(/\],/g,'],\n')+';\n');
console.log(Object.keys(out).length,'games');
