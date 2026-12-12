(function(){
var $=function(i){return document.getElementById(i)};
var APP='https://app.sspsapp.com/',EM='info@sydneyshine.com.au',WA='61423219328',W3='8965fc0f-0c67-4c04-b75c-b7e3a92e0c40';
var y=$('yr');if(y)y.textContent=new Date().getFullYear();
document.addEventListener('click',function(e){var m=document.querySelector('.mn[open]');if(m&&!m.contains(e.target))m.removeAttribute('open')});
var el=$('edlink');if(el)el.addEventListener('click',function(e){e.preventDefault();if(window.SSEdit){window.SSEdit.open();return}
 var s=document.createElement('script');s.src=el.getAttribute('data-src');s.onload=function(){window.SSEdit&&window.SSEdit.open()};document.head.appendChild(s)});
var f=$('qf');if(!f)return;
function j(i){return($(i).value||'').trim()}
function vp(v){var d=String(v||'').replace(/[\s\-().]/g,'');if(!/^\+?\d+$/.test(d))return false;d=d.replace(/^\+/,'');if(d.indexOf('61')===0)d='0'+d.slice(2);return /^04\d{8}$/.test(d)||/^0[2378]\d{8}$/.test(d)}
function ve(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||'').trim())}
var PE='Please enter a valid Australian phone number, for example 0412 345 678 or (02) 9123 4567.',EE='Please enter a valid email address, for example name@example.com.';
function msg(){return 'Hi Sydney Shine, I would like a free quote.\n\nName: '+j('qn')+'\nMobile: '+j('qp')+(j('qe')?'\nEmail: '+j('qe'):'')+'\nSuburb: '+j('qs')+'\nJob type: '+$('qt').value+'\n\nWhat needs doing:\n'+j('qd')+'\n\n(Sent from: '+document.title+')'}
function ok(){var e='';if(!j('qn'))e='Please enter your name.';else if(!vp($('qp').value))e=PE;else if(j('qe')&&!ve($('qe').value))e=EE;else if(!j('qs'))e='Please enter your suburb.';else if(!j('qd'))e='Please tell us what needs doing.';$('qerr').textContent=e;return!e}
function flag(id,bad,m){var x=$(id);if(bad){$('qerr').textContent=m;x.setAttribute('aria-invalid','true')}else{x.removeAttribute('aria-invalid');if($('qerr').textContent===m)$('qerr').textContent=''}}
$('qp').addEventListener('blur',function(){flag('qp',this.value.trim()&&!vp(this.value),PE)});
$('qp').addEventListener('input',function(){if(vp(this.value))flag('qp',false,PE)});
$('qe').addEventListener('blur',function(){var v=this.value.trim().toLowerCase();if(v!==this.value)this.value=v;flag('qe',v&&!ve(v),EE)});
$('qe').addEventListener('input',function(){if(ve(this.value))flag('qe',false,EE)});
$('qw').addEventListener('click',function(ev){if(!ok()){ev.preventDefault();return}this.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg());this.target='_blank';this.rel='noopener'});
$('qm').addEventListener('click',function(ev){if(!ok()){ev.preventDefault();return}this.href='mailto:'+EM+'?subject='+encodeURIComponent('Quote enquiry from '+j('qn'))+'&body='+encodeURIComponent(msg())});
$('qc').addEventListener('click',function(){if(!ok())return;var b=this;try{navigator.clipboard.writeText(msg()).then(function(){b.textContent='Copied. Paste it into a message.'},function(){b.textContent='Could not copy'})}catch(e){b.textContent='Could not copy'}});
function viaFS(fd){var c=new AbortController(),t=setTimeout(function(){c.abort()},25000);return fetch('https://formsubmit.co/ajax/'+EM,{method:'POST',body:fd,headers:{Accept:'application/json'},signal:c.signal}).then(function(r){clearTimeout(t);return r.json().catch(function(){return{}}).then(function(x){if(r.ok&&(x.success===true||x.success==='true'))return x;throw new Error('fs')})},function(e){clearTimeout(t);throw e})}
function viaW3(o){var c=new AbortController(),t=setTimeout(function(){c.abort()},20000);return fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o),signal:c.signal}).then(function(r){clearTimeout(t);return r.json().catch(function(){return{}}).then(function(x){if(r.ok&&x.success)return x;throw new Error('w3')})},function(e){clearTimeout(t);throw e})}
$('qs2').addEventListener('click',function(){if($('hp').value)return;if(!ok())return;var b=this,old=b.innerHTML;b.disabled=true;b.textContent='Sending…';$('qok').style.display='none';
 var q=encodeURIComponent,job=$('qt').value,det=j('qd'),
 link=APP+'#newquote?n='+q(j('qn'))+'&p='+q(j('qp').replace(/[^\d+]/g,''))+'&e='+q(j('qe'))+'&s='+q(j('qs'))+'&u='+q('Website enquiry')+'&b=&d='+q((job+': '+det).slice(0,300)),
 subj='New website enquiry – '+j('qn'),
 d={name:j('qn'),mobile:j('qp'),email:j('qe'),suburb:j('qs'),job_type:job,details:det,source:'Website',page:document.title};
 var fd=new FormData();for(var k in d)fd.append(k,d[k]);fd.append('_subject',subj);fd.append('_template','table');fd.append('_captcha','false');fd.append('Create_quote_in_app',link);
 var o={access_key:W3,subject:subj,from_name:'Sydney Shine website'};for(var k2 in d)o[k2]=d[k2];o.Create_quote_in_app=link;
 viaFS(fd).catch(function(){return viaW3(o)}).then(function(){f.innerHTML='<div class="thanks"><svg class="i" aria-hidden="true"><use href="#i-circle-check"/></svg><h3>Thank you</h3><p>We have received your enquiry and will be in touch shortly.</p></div>'},function(){b.disabled=false;b.innerHTML=old;var s=$('qok');s.style.display='block';s.innerHTML='<p class="err" style="margin:10px 0 0">We could not send it automatically. Please use Send on WhatsApp or Send by email below.</p>';$('qerr').textContent=''})});
})();
