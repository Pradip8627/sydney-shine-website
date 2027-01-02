(function(){
var $=function(i){return document.getElementById(i)};
var APP='https://app.sspsapp.com/',EM='info@sydneyshine.com.au',WA='61423219328',W3='8965fc0f-0c67-4c04-b75c-b7e3a92e0c40';
var y=$('yr');if(y)y.textContent=new Date().getFullYear();
document.addEventListener('click',function(e){var m=document.querySelector('.mn[open]');if(m&&!m.contains(e.target))m.removeAttribute('open')});
var el=$('edlink');if(el)el.addEventListener('click',function(e){e.preventDefault();if(window.SSEdit){window.SSEdit.open();return}
 var s=document.createElement('script');s.src=el.getAttribute('data-src');s.onload=function(){window.SSEdit&&window.SSEdit.open()};document.head.appendChild(s)});
if(el&&/(^|[?&#])owner($|[&=])/.test(location.search+location.hash)){el.click()}
var f=$('qf');if(!f)return;
var AREA_RANGES=[[2000,2234],[2555,2574],[2745,2770]];
function inSyd(p){p=+p;return AREA_RANGES.some(function(r){return p>=r[0]&&p<=r[1]})}
var AREA_MSG='Sorry, we only service Greater Sydney at the moment, so we cannot help with that postcode. Thank you for thinking of us.',PCE='Please enter your 4-digit postcode.';
function j(i){return($(i).value||'').trim()}
function jsub(){return(j('qs')+' '+j('qpc')).trim()}
function vp(v){var d=String(v||'').replace(/[\s\-().]/g,'');if(!/^\+?\d+$/.test(d))return false;d=d.replace(/^\+/,'');if(d.indexOf('61')===0)d='0'+d.slice(2);return /^04\d{8}$/.test(d)||/^0[2378]\d{8}$/.test(d)}
function ve(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||'').trim())}
var PE='Please enter a valid Australian phone number, for example 0412 345 678 or (02) 9123 4567.',EE='Please enter a valid email address, for example name@example.com.';
function msg(){return 'Hi Sydney Shine, I would like a free quote.\n\nName: '+j('qn')+'\nMobile: '+j('qp')+(j('qe')?'\nEmail: '+j('qe'):'')+'\nSuburb: '+jsub()+'\nJob type: '+$('qt').value+'\n\nWhat needs doing:\n'+j('qd')+'\n\n(Sent from: '+document.title+')'}
function ok(){var e='';if(!j('qn'))e='Please enter your name.';else if(!vp($('qp').value))e=PE;else if(j('qe')&&!ve($('qe').value))e=EE;else if(!j('qs'))e='Please enter your suburb.';else if(!/^\d{4}$/.test(j('qpc')))e=PCE;else if(!inSyd(j('qpc')))e=AREA_MSG;else if(!j('qd'))e='Please tell us what needs doing.';$('qerr').textContent=e;return!e}
function flag(id,bad,m){var x=$(id);if(bad){$('qerr').textContent=m;x.setAttribute('aria-invalid','true')}else{x.removeAttribute('aria-invalid');if($('qerr').textContent===m)$('qerr').textContent=''}}
$('qpc').addEventListener('input',function(){var v=this.value.trim();if(/^\d{4}$/.test(v)&&!inSyd(v)){$('qerr').textContent=AREA_MSG}else if(/^\d{4}$/.test(v)&&($('qerr').textContent===AREA_MSG||$('qerr').textContent===PCE)){$('qerr').textContent=''}});
$('qp').addEventListener('blur',function(){flag('qp',this.value.trim()&&!vp(this.value),PE)});
$('qp').addEventListener('input',function(){if(vp(this.value))flag('qp',false,PE)});
$('qe').addEventListener('blur',function(){var v=this.value.trim().toLowerCase();if(v!==this.value)this.value=v;flag('qe',v&&!ve(v),EE)});
$('qe').addEventListener('input',function(){if(ve(this.value))flag('qe',false,EE)});
$('qw').addEventListener('click',function(ev){if(!ok()){ev.preventDefault();return}this.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg());this.target='_blank';this.rel='noopener'});
$('qm').addEventListener('click',function(ev){if(!ok()){ev.preventDefault();return}this.href='mailto:'+EM+'?subject='+encodeURIComponent('Quote enquiry from '+j('qn'))+'&body='+encodeURIComponent(msg())});
$('qc').addEventListener('click',function(){if(!ok())return;var b=this;try{navigator.clipboard.writeText(msg()).then(function(){b.textContent='Copied. Paste it into a message.'},function(){b.textContent='Could not copy'})}catch(e){b.textContent='Could not copy'}});
var ph=[];var pi=$('qph'),pm=$('qpm');
function shrink(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var s=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*s);c.height=Math.round(im.naturalHeight*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){URL.revokeObjectURL(u);b?res(b):rej()},'image/jpeg',0.78)};im.onerror=function(){URL.revokeObjectURL(u);rej()};im.src=u})}
var PH0='Up to 5 photos. They are made smaller automatically before sending.';
(function(){var st=document.createElement('style');st.textContent='.thm{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;margin:2px 0 6px}.thm:empty{display:none}.thm div{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;border:1px solid #cfd8e3;background:#eef2f7}.thm img{width:100%;height:100%;object-fit:cover;display:block}.thm button{position:absolute;top:3px;right:3px;width:28px;height:28px;border-radius:50%;border:0;background:rgba(0,0,0,.72);color:#fff;font-size:16px;line-height:1;cursor:pointer;padding:0}.vrm{display:none;margin:2px 0 6px}.vrm button{border:1px solid #cfd8e3;background:#fff;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer}';document.head.appendChild(st)})();
var thm=null;if(pi&&pm){thm=document.createElement('div');thm.className='thm';thm.id='qth';pm.parentNode.insertBefore(thm,pm.nextSibling)}
function thumbs(){if(!thm)return;thm.innerHTML='';ph.forEach(function(bl,i){var d=document.createElement('div'),im=document.createElement('img'),b=document.createElement('button');im.alt='Photo '+(i+1);im.src=URL.createObjectURL(bl);b.type='button';b.setAttribute('aria-label','Remove photo '+(i+1));b.textContent='\u2715';b.onclick=function(){ph.splice(i,1);thumbs();pm.textContent=ph.length?ph.length+' photo'+(ph.length>1?'s':'')+' ready to send.':PH0};d.appendChild(im);d.appendChild(b);thm.appendChild(d)})}
if(pi)pi.addEventListener('change',function(){var fl=[].slice.call(pi.files||[]);pi.value='';if(!fl.length)return;
 var room=5-ph.length,note='';if(room<=0){pm.textContent='You already have 5 photos. Remove one to add another.';return}if(fl.length>room){note=' Only '+room+' more could be added.';fl=fl.slice(0,room)}
 pm.textContent='Preparing photos\u2026';
 Promise.all(fl.map(function(x){return shrink(x).catch(function(){return null})})).then(function(bl){var good=bl.filter(Boolean),bad=bl.length-good.length;
  var t=ph.concat(good).reduce(function(a,b){return a+b.size},0);
  if(t>6*1024*1024){pm.textContent='Those photos are too large together. Remove some, or send them on WhatsApp.';return}
  ph=ph.concat(good);thumbs();
  pm.textContent=(ph.length?ph.length+' photo'+(ph.length>1?'s':'')+' ready to send. Tap \u2715 to remove one.':PH0)+note+(bad?' '+bad+' could not be read. Please try JPG or PNG, or send on WhatsApp.':'')})});
var vd=null,vi=$('qv'),vm=$('qvm'),VH='Optional. Up to 10 seconds. It is made smaller automatically before sending.';
var vrr=null;if(vi&&vm){vrr=document.createElement('div');vrr.className='vrm';vrr.innerHTML='<button type="button">\u2715 Remove video</button>';vm.parentNode.insertBefore(vrr,vm.nextSibling);vrr.firstChild.onclick=function(){vd=null;vi.value='';vm.textContent=VH;vrr.style.display='none'}}
function vrm(){if(vrr)vrr.style.display=vd?'block':'none'}
function shrinkVid(file){return new Promise(function(res,rej){
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){rej('nosupport');return}
 var mt=['video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm','video/mp4'].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0];if(!mt){rej('nosupport');return}
 var u=URL.createObjectURL(file),v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=u;
 var done=false;function fin(e,b){if(done)return;done=true;try{v.pause()}catch(x){}URL.revokeObjectURL(u);e?rej(e):res(b)}
 v.onerror=function(){fin('read')};
 v.onloadedmetadata=function(){
  if(!isFinite(v.duration)||v.duration>10.6){fin('long');return}
  var w=v.videoWidth,h=v.videoHeight,s=Math.min(1,640/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s)&~1;c.height=Math.round(h*s)&~1;var x=c.getContext('2d'),ch=[];
  var rc;try{rc=new MediaRecorder(c.captureStream(24),{mimeType:mt,videoBitsPerSecond:900000})}catch(e){fin('nosupport');return}
  rc.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
  rc.onstop=function(){clearInterval(tm);fin(0,new Blob(ch,{type:mt.split(';')[0]}))};
  var tm=setInterval(function(){x.drawImage(v,0,0,c.width,c.height)},1000/24);
  v.onended=function(){setTimeout(function(){if(rc.state!=='inactive')rc.stop()},150)};
  setTimeout(function(){if(rc.state!=='inactive'){try{rc.stop()}catch(e){}}},12500);
  x.drawImage(v,0,0,c.width,c.height);rc.start(500);
  var pr=v.play();if(pr&&pr.catch)pr.catch(function(){clearInterval(tm);try{rc.stop()}catch(e){}fin('read')})}})}
if(vi)vi.addEventListener('change',function(){var f=vi.files&&vi.files[0];vd=null;vrm();if(!f){vm.textContent=VH;return}
 vm.textContent='Preparing video… please wait a few seconds.';
 shrinkVid(f).then(function(b){if(b.size>3.5*1024*1024||b.size<2000){vi.value='';vm.textContent='That video is too large. Please keep it to 10 seconds, or send it on WhatsApp.';return}
  vd=b;vm.textContent='Video ready to send ('+Math.round(b.size/1024)+' KB).';vrm()},function(e){vi.value='';
  vm.textContent=e==='long'?'That video is longer than 10 seconds. Please choose a shorter clip, or send it on WhatsApp.':'We could not prepare that video here. Please send it on WhatsApp instead.'})});
function viaFS(fd){var c=new AbortController(),t=setTimeout(function(){c.abort()},25000);return fetch('https://formsubmit.co/ajax/'+EM,{method:'POST',body:fd,headers:{Accept:'application/json'},signal:c.signal}).then(function(r){clearTimeout(t);return r.json().catch(function(){return{}}).then(function(x){if(r.ok&&(x.success===true||x.success==='true'))return x;throw new Error('fs')})},function(e){clearTimeout(t);throw e})}
function viaW3(o){var c=new AbortController(),t=setTimeout(function(){c.abort()},20000);return fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o),signal:c.signal}).then(function(r){clearTimeout(t);return r.json().catch(function(){return{}}).then(function(x){if(r.ok&&x.success)return x;throw new Error('w3')})},function(e){clearTimeout(t);throw e})}
var WORKER='https://wandering-dawn-8894.sydneyshine27.workers.dev/';
function postWorker(fd,ms,onp){return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open('POST',WORKER);x.timeout=ms||60000;if(x.upload&&onp)x.upload.onprogress=function(e){if(e.lengthComputable&&e.total)onp(e.loaded/e.total)};x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}if(x.status>=200&&x.status<300&&j.ok)res(j);else{var e2=new Error(j.error||('Server said '+x.status));e2.code=j.error;rej(e2)}};x.onerror=function(){rej(new Error('network'))};x.ontimeout=function(){rej(new Error('timeout'))};x.send(fd)})}
function pgOpen(){if(document.getElementById('pgov'))return;var o=document.createElement('div');o.id='pgov';o.setAttribute('role','status');o.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(15,25,40,.6);display:flex;align-items:center;justify-content:center;z-index:99999;padding:20px';o.innerHTML='<div style="background:#fff;border-radius:16px;padding:24px 22px;max-width:360px;width:100%;text-align:center;color:#10222e;font-family:inherit;box-shadow:0 10px 40px rgba(0,0,0,.3)"><div style="font-size:34px;line-height:1">\uD83D\uDCE4</div><div id="pgl" style="font-weight:700;font-size:18px;margin:8px 0 14px">Sending your enquiry\u2026</div><div style="height:14px;background:#e3e9f0;border-radius:99px;overflow:hidden"><i id="pgf" style="display:block;height:100%;width:3%;background:#0a4d8c;border-radius:99px;transition:width .25s ease"></i></div><div id="pgp" style="font-size:15px;font-weight:600;margin-top:10px">Starting\u2026</div><div style="font-size:13px;margin-top:6px;color:#5d7080">Please keep this page open</div></div>';document.body.appendChild(o)}
function pgSet(p,t){pgOpen();p=Math.max(3,Math.min(100,Math.round(p)));document.getElementById('pgf').style.width=p+'%';document.getElementById('pgp').textContent=p>=100?'Done':p+'%';if(t)document.getElementById('pgl').textContent=t}
function pgClose(){var o=document.getElementById('pgov');if(o)o.remove()}
function pgUp(r){pgSet(Math.min(95,r*95))}
var sending=false;
function viaFetch(d,subj,link,files){return new Promise(function(res,rej){var fd=new FormData();for(var k in d)fd.append(k,d[k]);fd.append('_subject',subj);fd.append('_template','table');fd.append('_captcha','false');fd.append('Create_quote_in_app',link);
 try{files.forEach(function(x){fd.append(x.field,x.blob,x.name)})}catch(e){rej('nofiles2');return}
 var c=new AbortController(),t=setTimeout(function(){c.abort()},60000);
 fetch('https://formsubmit.co/'+EM,{method:'POST',body:fd,mode:'no-cors',signal:c.signal}).then(function(){clearTimeout(t);res()},function(e){clearTimeout(t);rej(e&&e.name==='AbortError'?'timeout':'net')})})}
function viaForm(d,subj,link,files){return new Promise(function(res,rej){var dts=[];try{files.forEach(function(x){var dt=new DataTransfer();dt.items.add(new File([x.blob],x.name,{type:x.blob.type||'application/octet-stream'}));dts.push(dt.files)})}catch(e){rej('nofiles');return}
 var nm='fsf'+Date.now(),ifr=document.createElement('iframe'),fm=document.createElement('form'),fin=false,started=false;ifr.name=nm;ifr.style.display='none';ifr.setAttribute('aria-hidden','true');fm.method='POST';fm.action='https://formsubmit.co/'+EM;fm.enctype='multipart/form-data';fm.target=nm;fm.style.display='none';
 function add(k,v){var i=document.createElement('input');i.type='hidden';i.name=k;i.value=v;fm.appendChild(i)}
 for(var k in d)add(k,d[k]);add('_subject',subj);add('_template','table');add('_captcha','false');add('Create_quote_in_app',link);add('_next',location.origin+'/enquiry-sent/');
 files.forEach(function(x,i){var inp=document.createElement('input');inp.type='file';inp.name=x.field;inp.files=dts[i];fm.appendChild(inp)});
 var t=setTimeout(function(){end('timeout')},75000);function end(r){if(fin)return;fin=true;clearTimeout(t);setTimeout(function(){ifr.remove();fm.remove()},800);if(r==='ok')res();else rej(r)}
 ifr.addEventListener('load',function(){if(!started)return;var href='';try{href=ifr.contentWindow.location.href}catch(e){end('rejected');return}if(href==='about:blank')return;end(/\/enquiry-sent\/?(\?|$)/.test(href)?'ok':'rejected')});
 document.body.appendChild(ifr);document.body.appendChild(fm);started=true;fm.submit()})}
$('qs2').addEventListener('click',function(){if(sending||$('hp').value)return;if(!ok())return;var b=this,old=b.innerHTML;b.disabled=true;b.textContent='Sending…';$('qok').style.display='none';
 var q=encodeURIComponent,job=$('qt').value,det=j('qd'),
 link=APP+'#newquote?n='+q(j('qn'))+'&p='+q(j('qp').replace(/[^\d+]/g,''))+'&e='+q(j('qe'))+'&s='+q(jsub())+'&u='+q('Website enquiry')+'&b=&d='+q((job+': '+det).slice(0,300)),
 subj='New website enquiry – '+j('qn'),
 d={name:j('qn'),mobile:j('qp'),email:j('qe'),suburb:jsub(),job_type:job,details:det,source:'Website',page:document.title,enquiry_ref:Math.random().toString(36).slice(2,8).toUpperCase()};
 var files=[];if(vd){d.video_attached='1 short video';files.push({field:'video',blob:vd,name:'video.'+(vd.type==='video/mp4'?'mp4':'webm')})}if(ph.length){d.photos_attached=String(ph.length);ph.forEach(function(bl,i){files.push({field:'photo_'+(i+1),blob:bl,name:'photo-'+(i+1)+'.jpg'})})}
 function thanks(note){f.innerHTML='<div class="thanks"><svg class="i" aria-hidden="true"><use href="#i-circle-check"/></svg><h3>Thank you</h3><p>We have received your enquiry and will be in touch shortly.</p>'+(note||'')+'</div>'}
 function unsure(){b.disabled=false;b.innerHTML=old;sending=false;var s=$('qok');s.style.display='block';s.innerHTML='<p class="err" style="margin:10px 0 0">We could not confirm that your enquiry was sent. It may still have arrived, so please do not send it again. If you do not hear from us today, message us on <a href="https://wa.me/'+WA+'" rel="noopener">WhatsApp</a>.</p>';$('qerr').textContent=''}
 function failed(){b.disabled=false;b.innerHTML=old;sending=false;var s=$('qok');s.style.display='block';s.innerHTML='<p class="err" style="margin:10px 0 0">We could not send it automatically. Please use Send on WhatsApp or Send by email below.</p>';$('qerr').textContent=''}
 function textOnly(note){var fx=new FormData();for(var kk in d){if(note&&/_attached$/.test(kk))continue;fx.append(kk,d[kk])}fx.append('_subject',subj);fx.append('_template','table');fx.append('_captcha','false');fx.append('Create_quote_in_app',link);if(note)fx.append('Photos_note',note);
  var o2={};for(var k3 in d){if(note&&/_attached$/.test(k3))continue;o2[k3]=d[k3]}o2.access_key=W3;o2.subject=subj;o2.from_name='Sydney Shine website';o2.Create_quote_in_app=link;if(note)o2.Photos_note=note;
  return viaFS(fx).catch(function(e){if(e&&e.name==='AbortError')throw e;return viaW3(o2)})}
 var NOTE='Customer tried to attach photos or a video but they did not send. Ask them to send on WhatsApp.';
 sending=true;
 function legacy(){if(!files.length){textOnly().then(function(){thanks()},function(e){if(e&&e.name==='AbortError')unsure();else failed()});return}
 viaForm(d,subj,link,files).then(function(){thanks()},function(r){
  if(r==='nofiles'){viaFetch(d,subj,link,files).then(function(){thanks()},function(r2){if(r2==='timeout'){unsure();return}textOnly(NOTE).then(function(){thanks('<p>Your photos or video did not attach. Please send them on <a href="https://wa.me/'+WA+'" rel="noopener">WhatsApp</a>.</p>')},function(e){if(e&&e.name==='AbortError')unsure();else failed()});});return}
  if(r==='timeout')unsure();else failed()})}
 if(!WORKER){legacy();return}
 var f3=new FormData();for(var kw in d)f3.append(kw,d[kw]);f3.append('_subject',subj);f3.append('Create_quote_in_app',link);f3.append('brand','sydney');f3.append('hp',$('hp').value);files.forEach(function(x){f3.append(x.field,x.blob,x.name)});
 pgSet(3,files.length?'Sending your enquiry and photos\u2026':'Sending your enquiry\u2026');
 postWorker(f3,120000,pgUp).then(function(){pgSet(100,'Sent');setTimeout(function(){pgClose();thanks()},350)},function(e){pgClose();if(e&&e.code==='area'){b.disabled=false;b.innerHTML=old;sending=false;$('qerr').textContent=AREA_MSG;return}$('qerr').textContent='';legacy()})});
})();

/* Cookie notice */
(function(){
 var K='ssps_cookie_choice';
 try{if(localStorage.getItem(K))return}catch(e){}
 var root=(document.querySelector('script[src*="site.js"]').getAttribute('src')||'').replace('assets/js/site.js','');
 var st=document.createElement('style');
 st.textContent='.ckb{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:640px;margin:0 auto;background:#003366;color:#fff;border:2px solid #f5a01a;border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.35);font:15px/1.45 "Public Sans",system-ui,sans-serif}.ckb p{margin:0 0 12px}.ckb a{color:#ffc266;text-decoration:underline}.ckb div{display:flex;gap:10px;flex-wrap:wrap}.ckb button{flex:1;min-width:120px;min-height:44px;border-radius:10px;border:2px solid #f5a01a;font:700 15px "Public Sans",system-ui,sans-serif;cursor:pointer}.ckb .ya{background:#f5a01a;color:#1a1a1a}.ckb .no{background:transparent;color:#fff}@media(max-width:759px){.ckb{bottom:76px}}';
 document.head.appendChild(st);
 var b=document.createElement('div');b.className='ckb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie notice');
 b.innerHTML='<p>This website may use cookies to work properly, understand how it is used and improve it. See our <a href="'+root+'privacy/">Privacy Policy</a>.</p><div><button type="button" class="ya">Accept</button><button type="button" class="no">Decline</button></div>';
 function done(v){try{localStorage.setItem(K,v)}catch(e){}b.remove()}
 b.querySelector('.ya').onclick=function(){done('accepted')};
 b.querySelector('.no').onclick=function(){done('declined')};
 document.body.appendChild(b);
})();
