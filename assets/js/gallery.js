(function(){
var g=document.getElementById('gal');if(!g)return;
var cat=g.getAttribute('data-cat')||'',root=g.getAttribute('data-root')||'',src=root+'assets/gallery/gallery.json';
var NAMES={decking:'Decking','blinds-and-curtains':'Blinds and curtains',doors:'Doors','painting-and-wall-repairs':'Painting and wall repairs','pressure-washing':'Pressure washing','gates-and-fences':'Gates and fences','garden-beds':'Garden beds',other:'Other repairs'};
var GALK=['decking','blinds-and-curtains','doors','painting-and-wall-repairs','pressure-washing','gates-and-fences','garden-beds','other'];
var S={data:{jobs:[]},pending:{},editing:false,f:''};
function names(){S.data.jobs.forEach(function(j){if(j.catName&&!NAMES[j.cat])NAMES[j.cat]=j.catName})}
function chips(){var nav=document.querySelector('.gchips');if(!nav||cat)return;[].slice.call(nav.querySelectorAll('.cx')).forEach(function(x){x.remove()});
 var st={};GALK.forEach(function(k){st[k]=1});var seen={};S.data.jobs.forEach(function(j){if(j.catName&&!st[j.cat]&&!seen[j.cat]){seen[j.cat]=1;var b=el('a','cx',j.catName);b.href='#';b.setAttribute('role','button');if(S.f===j.cat)b.setAttribute('aria-current','true');b.addEventListener('click',function(e){e.preventDefault();S.f=(S.f===j.cat?'':j.cat);render()});nav.appendChild(b)}})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function ba(job){
 var w=el('div','ba');w.style.setProperty('--p','50%');
 var a=el('img');a.alt='After: '+job.title;a.loading='lazy';a.decoding='async';
 var b=el('img','bf');b.alt='Before: '+job.title;b.loading='lazy';b.decoding='async';
 var pb=S.pending[job.id];
 a.src=pb?pb.after:root+job.after;b.src=pb?pb.before:root+job.before;
 var r=el('input');r.type='range';r.min=0;r.max=100;r.value=50;r.setAttribute('aria-label','Slide to compare before and after');
 r.addEventListener('input',function(){w.style.setProperty('--p',r.value+'%')});
 var hd=el('span','hd');hd.setAttribute('aria-hidden','true');
 w.appendChild(a);w.appendChild(b);w.appendChild(hd);
 w.appendChild(el('span','tg tb','Before'));w.appendChild(el('span','tg ta','After'));w.appendChild(r);return w}
function card(job){
 var c=el('article','gcard');c.appendChild(ba(job));
 var m=el('div','gm');m.appendChild(el('h3',null,job.title));
 var meta=[];if(!cat&&job.cat)meta.push(NAMES[job.cat]||job.cat);if(job.suburb)meta.push(job.suburb);
 if(meta.length)m.appendChild(el('p','gs',meta.join(' · ')));
 if(job.note)m.appendChild(el('p',null,job.note));
 c.appendChild(m);
 if(S.editing){var d=el('button','edui gdel','Remove this job');d.type='button';d.addEventListener('click',function(){
   S.data.jobs=S.data.jobs.filter(function(j){return j.id!==job.id});delete S.pending[job.id];if(window.SSGalEdit)window.SSGalEdit.changed();render()});c.appendChild(d)}
 return c}
function render(){
 g.textContent='';
 names();chips();var jobs=S.data.jobs.filter(function(j){return cat?j.cat===cat:(!S.f||j.cat===S.f)});
 if(!jobs.length){var e=el('div','gempty');e.appendChild(el('b',null,'Photos coming soon'));
  e.appendChild(el('span',null,'We are adding before and after photos for this work. Call us on 0423 219 328 and we can show you recent examples.'));g.appendChild(e);return}
 var grid=el('div','ggrid');jobs.forEach(function(j){grid.appendChild(card(j))});g.appendChild(grid)}
S.render=render;S.names=NAMES;window.SSGal=S;
fetch(src,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){if(d&&d.jobs)S.data=d;render()}).catch(function(){render()});
})();
