/* One part at a time with check-offs. ONE copy, used by chapter.html and orientation.html.
   runGuide({key, kick, title, parts:[[id,label,color,html,(after)]], end:{href,label,blank}}). Check-offs save under guide[key]. */
function gOut(h,t,c){return '<a class="'+(c||'')+'" href="'+h+'" target="_blank" rel="noopener">'+t+'</a>'}
function gTop(h,t,c){return '<a class="'+(c||'')+'" href="'+h+'" target="_top">'+t+'</a>'}
function gFile(n,t,c){return gTop(CANVAS+'files/'+n+'?wrap=1',t,c)}
function gVid(id,t){return '<div><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'" title="'+esc(t)+'" allowfullscreen loading="lazy"></iframe></div><p><small>'+esc(t)+'</small></p></div>'}
function runGuide(o){
 var $=function(i){return document.getElementById(i)},P=o.parts.filter(function(p){return p[3]}),id=o.key;
 $('kick').textContent=o.kick;$('ttl').textContent=o.title;document.title=o.title+' · CHEM 3A · Dr. Dan';
 document.querySelector('.hero p').textContent=['','One','Two','Three','Four','Five','Six'][P.length]+' short stops. Do them in any order.';
 var cur=Math.max(0,P.findIndex(function(p){return p[0]===location.hash.slice(1)}));
 function did(){return (load().guide||{})[id]||[]}
 function mark(k){var g=load().guide||{},l=(g[id]||[]).filter(function(x){return x!==k});l.push(k);g[id]=l;save('guide',g)}
 function top(){var d=did();$('steps').innerHTML=P.map(function(p,n){var y=d.indexOf(p[0])>=0;return '<button type="button" style="--c:'+p[2]+'" data-n="'+n+'" aria-pressed="'+(n===cur)+'" class="'+(y?'did':'')+'"'+(y?' aria-label="'+p[1]+', done"':'')+'>'+p[1]+'</button>'}).join('');
  $('bar').style.width=P.filter(function(p){return d.indexOf(p[0])>=0}).length/P.length*100+'%'}
 function draw(){var p=P[cur],last=cur===P.length-1;top();
  $('part').innerHTML=p[3]+'<div class="end">'+(cur?'<button type="button" class="btn alt" data-go="-1">← Back</button>':'<span></span>')+(last?'<a class="btn" data-end target="_top" href="'+o.end.href+'">✓ Done. '+o.end.label+'</a>':'<button type="button" class="btn" data-go="1">✓ Done. Next: '+P[cur+1][1].replace(/^\S+ /,'')+'</button>')+'</div>';
  if(p[4])p[4]($('part'))}
 function go(n){cur=n;draw();$('part').focus({preventScroll:true});var y=$('steps').getBoundingClientRect().top;
  if(window.parent!==window){try{parent.postMessage(JSON.stringify({subject:'lti.scrollToTop'}),'*')}catch(e){}}else if(y<0)scrollTo(0,scrollY+y-10)}
 $('steps').onclick=function(e){var b=e.target.closest('button');if(b)go(+b.dataset.n)};
 $('part').addEventListener('click',function(e){var b=e.target.closest('[data-go],[data-end]');if(!b)return;if(b.dataset.go!=='-1')mark(P[cur][0]);if(b.dataset.go)go(cur+ +b.dataset.go)});
 draw();
}
