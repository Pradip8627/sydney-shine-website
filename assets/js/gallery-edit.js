(function(){
var S=window.SSGal;if(!S)return;
var g=document.getElementById('gal'),root=g.getAttribute('data-root')||'',cat=g.getAttribute('data-cat')||'';
var panel=null,n=0,files={};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function msg(t){var m=panel&&panel.querySelector('.gmsg');if(m)m.textContent=t}
function slug(s){return (s||'job').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'job'}
function shrink(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){var s=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');
  c.width=Math.round(im.naturalWidth*s);c.height=Math.round(im.naturalHeight*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  c.toBlob(function(b){URL.revokeObjectURL(u);b?res(b):rej(new Error('x'))},'image/jpeg',0.82)};
 im.onerror=function(){URL.revokeObjectURL(u);rej(new Error('That photo could not be read. Try a JPG or PNG.'))};im.src=u})}
function blobBytes(b){return new Promise(function(res){var r=new FileReader();r.onload=function(){res(new Uint8Array(r.result))};r.readAsArrayBuffer(b)})}
var T=(function(){var t=[],i,k,c;for(i=0;i<256;i++){c=i;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})();
function crc(b){var c=0xFFFFFFFF;for(var i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zip(list){var enc=new TextEncoder(),parts=[],cen=[],off=0,d=new Date(),
 tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
 list.forEach(function(f){var nm=enc.encode(f.name),cr=crc(f.data),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,tm,true);h.setUint16(12,dt,true);
  h.setUint32(14,cr,true);h.setUint32(18,f.data.length,true);h.setUint32(22,f.data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(h.buffer,nm,f.data);
  var c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);
  c.setUint16(12,tm,true);c.setUint16(14,dt,true);c.setUint32(16,cr,true);c.setUint32(20,f.data.length,true);c.setUint32(24,f.data.length,true);c.setUint16(28,nm.length,true);
  c.setUint32(42,off,true);cen.push(c.buffer,nm);off+=30+nm.length+f.data.length});
 var cs=0;cen.forEach(function(p){cs+=p.byteLength||p.length});
 var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,list.length,true);e.setUint16(10,list.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob(parts.concat(cen,[e.buffer]),{type:'application/zip'})}
function save(blob,name){
 function a(){try{var u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();msg('Saved '+name+'. Unzip it and upload the assets folder to GitHub (steps below).')}catch(e){msg('Download was blocked here. Open the live website to save the file.')}}
 if(window.claude&&claude.use){claude.use('downloads').then(function(d){if(!d){a();return}return d.save({filename:name,data:blob}).then(function(){msg('Saved '+name+'. Unzip it and upload the assets folder to GitHub (steps below).')},function(){a()})},a);return}
 a()}
function build(){var pend=Object.keys(files).filter(function(id){return S.data.jobs.some(function(j){return j.id===id})});var removed=S.removedCount||0;
 if(!pend.length&&!removed){msg('Nothing to save yet. Add a job first.');return}
 var jobs=S.data.jobs.map(function(j){return {id:j.id,cat:j.cat,catName:j.catName||undefined,title:j.title,suburb:j.suburb||'',note:j.note||'',before:j.before,after:j.after}});
 var list=[{name:'assets/gallery/gallery.json',data:new TextEncoder().encode(JSON.stringify({jobs:jobs},null,1))}];
 var ps=[];pend.forEach(function(id){['before','after'].forEach(function(k){ps.push(blobBytes(files[id][k]).then(function(b){list.push({name:'assets/gallery/'+id+'-'+k+'.jpg',data:b})}))})});
 Promise.all(ps).then(function(){save(zip(list),'gallery-update.zip')})}
function add(){
 var f=panel.querySelector.bind(panel),b=f('#gb').files[0],a=f('#ga').files[0],t=f('#gt').value.trim();
 if(!t){msg('Add a short title, for example "Deck restoration, Marrickville".');return}
 if(!b||!a){msg('Choose both a Before photo and an After photo.');return}
 msg('Preparing photos...');f('#gadd').disabled=true;
 Promise.all([shrink(b),shrink(a)]).then(function(r){
  var id=slug(t)+'-'+Date.now().toString(36)+(n++);
  var cv=f('#gc').value,cn='';if(cv==='__new'){cn=f('#gcn').value.trim();if(!cn){msg('Type the name of the new type of work, for example Garden beds.');f('#gadd').disabled=false;return}var low=cn.toLowerCase(),hit=Object.keys(S.names).filter(function(k){return S.names[k].toLowerCase()===low})[0];if(hit){cv=hit;cn=S.names[hit]===cn?'':cn;cn=''}else{cv=slug(cn);S.names[cv]=cn}}else if(!S.builtin[cv]){cn=S.names[cv]}
  var job={id:id,cat:cv,catName:cn||undefined,title:t,suburb:f('#gs').value.trim(),note:f('#gn').value.trim(),before:'assets/gallery/'+id+'-before.jpg',after:'assets/gallery/'+id+'-after.jpg'};
  files[id]={before:r[0],after:r[1]};S.pending[id]={before:URL.createObjectURL(r[0]),after:URL.createObjectURL(r[1])};
  S.data.jobs.unshift(job);var sel=f('#gc');if(!sel.querySelector('option[value="'+cv+'"]')){var op=document.createElement('option');op.value=cv;op.textContent=S.names[cv];sel.insertBefore(op,sel.lastChild)}sel.value=cv;f('#gcn').style.display='none';f('#gcn').value='';S.render();
  ['#gb','#ga','#gt','#gs','#gn'].forEach(function(s){f(s).value=''});
  msg('Added. Add more, or press Save gallery files when finished.');f('#gadd').disabled=false;
 }).catch(function(e){msg(e.message||'Something went wrong with the photos.');f('#gadd').disabled=false})}
function start(){S.editing=true;S.removedCount=0;
 S.builtin=S.builtin||{decking:1,'blinds-and-curtains':1,doors:1,'painting-and-wall-repairs':1,'pressure-washing':1,'gates-and-fences':1,'garden-beds':1,other:1};
 var cats=Object.keys(S.names).map(function(k){return '<option value="'+k+'"'+(k===cat?' selected':'')+'>'+S.names[k]+'</option>'}).join('')+'<option value="__new">+ New type of work...</option>';
 panel=el('div','edui gpanel');
 panel.innerHTML='<h3>Add a before and after job</h3><div class="gr"><label>Type of work<select id="gc">'+cats+'</select><input id="gcn" placeholder="Name of the new type, e.g. Retaining walls" style="display:none;margin-top:6px"></label><label>Short title<input id="gt" placeholder="Deck restoration, Marrickville"></label></div>'+
 '<div class="gr"><label>Suburb (optional)<input id="gs"></label><label>One line about the job (optional)<input id="gn"></label></div>'+
 '<div class="gr"><label>Before photo<input id="gb" type="file" accept="image/*"></label><label>After photo<input id="ga" type="file" accept="image/*"></label></div>'+
 '<div class="gb"><button type="button" id="gadd">Add to gallery</button><button type="button" id="gsv" class="s">Save gallery files</button></div><p class="gmsg" role="status">Photos are made web-sized automatically. Remove a job with its Remove button.</p>'+
 '<ol class="gh"><li>Press Save gallery files. It downloads gallery-update.zip.</li><li>Unzip it. You get a folder called assets.</li><li>On GitHub, open your website repo, press Add file, then Upload files, and drag the assets folder in. Press Commit changes.</li><li>The gallery updates on every gallery page in about a minute.</li></ol>';
 g.parentNode.insertBefore(panel,g);
 panel.querySelector('#gc').onchange=function(){panel.querySelector('#gcn').style.display=this.value==='__new'?'block':'none'};panel.querySelector('#gadd').onclick=add;panel.querySelector('#gsv').onclick=build;S.render()}
function stop(){S.editing=false;if(panel){panel.remove();panel=null}S.render()}
window.SSGalEdit={start:start,stop:stop,changed:function(){S.removedCount=(S.removedCount||0)+1}};
})();
