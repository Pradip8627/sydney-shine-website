(function(){
var SEL='main h1,main h2,main h3,main p,main li,main dt,main dd,main summary,.foot p,.foot li a,.crumbs span';
var CARDS='[data-dup]';
function ok(e){return !e.closest('form,.rv,.edbar,.edtool,.trust svg,.crumbs a,#gal,.gpanel')}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function h(t){var a=3735928559,b=1103547991,i,c;for(i=0;i<t.length;i++){c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return String(4294967296*(2097151&b)+(a>>>0))}
function bar(html){var o=document.querySelector('.edbar');if(o)o.remove();var d=document.createElement('div');d.className='edbar edui';d.innerHTML=html;document.body.appendChild(d);return d}
function msg(t){var m=document.querySelector('.edbar .m');if(m)m.textContent=t}
function tbar(html){var t=document.createElement('em');t.className='edtool edui';t.contentEditable='false';t.innerHTML=html;return t}
function open(){var has=!!ls('ssw_ph');
 var d=bar('<span class="m"></span><b>'+(has?'Owner edit':'Choose a passcode (4 or more characters)')+'</b><input type="password" id="edp" autocomplete="off" placeholder="Passcode"><button id="edgo">'+(has?'Unlock':'Set passcode')+'</button><button class="g" id="edx">Cancel</button>');
 d.querySelector('#edx').onclick=function(){d.remove()};
 d.querySelector('#edgo').onclick=function(){var v=d.querySelector('#edp').value;if(v.length<4){msg('Use at least 4 characters.');return}
  if(has){if(h(v)!==ls('ssw_ph')){msg('That passcode is not right.');return}}else{ls('ssw_ph',h(v))}start()};
 d.querySelector('#edp').focus()}
function start(){document.body.classList.add('editing');
 document.querySelectorAll(SEL).forEach(function(e){if(!ok(e))return;e.setAttribute('contenteditable','true');e.setAttribute('data-ed','1')});
 document.querySelectorAll(CARDS).forEach(function(c){c.insertBefore(tbar('<button type="button" data-a="dup">Duplicate</button><button type="button" data-a="del">Remove</button>'),c.firstChild)});
 document.querySelectorAll('main ul.tick,main ul.chips').forEach(function(l){l.parentNode.insertBefore(tbar('<button type="button" data-a="add">Add item</button><button type="button" data-a="rem">Remove last</button>'),l)});
 document.addEventListener('click',tool,true);gal(true);
 var d=bar('<span class="m">Tap any text to change it. Reviews are left as written on Google. On gallery pages you can add photos above the gallery.</span><button id="edsv">Save and download this page</button><button class="g" id="edcp">Copy page code</button><button class="g" id="edq">Exit editing</button>');
 d.querySelector('#edsv').onclick=dl;d.querySelector('#edcp').onclick=cp;d.querySelector('#edq').onclick=function(){document.removeEventListener('click',tool,true);stop()}}
function gal(on){var g=document.getElementById('gal');if(!g)return;
 if(!on){if(window.SSGalEdit)window.SSGalEdit.stop();return}
 if(window.SSGalEdit){window.SSGalEdit.start();return}
 var s=document.createElement('script');s.src=(g.getAttribute('data-root')||'')+'assets/js/gallery-edit.js';s.onload=function(){if(window.SSGalEdit)window.SSGalEdit.start()};document.head.appendChild(s)}
function stop(){gal(false);document.body.classList.remove('editing');document.querySelectorAll('[data-ed]').forEach(function(e){e.removeAttribute('contenteditable');e.removeAttribute('data-ed')});document.querySelectorAll('.edui').forEach(function(e){e.remove()})}
function tool(ev){if(!document.body.classList.contains('editing'))return;var b=ev.target.closest&&ev.target.closest('.edtool button');
 if(!b){var l=ev.target.closest&&ev.target.closest('a');if(l&&!l.closest('.edbar')&&!l.hasAttribute('download'))ev.preventDefault();return}
 ev.preventDefault();ev.stopPropagation();var bar0=b.parentNode,act=b.dataset.a;
 if(act==='dup'||act==='del'){var c=bar0.parentNode;
  if(act==='del'){if(c.parentNode.querySelectorAll(':scope>[data-dup]').length<2){msg('Keep at least one.');return}c.remove()}
  else{var k=c.cloneNode(true);k.querySelectorAll('.edui').forEach(function(e){e.remove()});k.insertBefore(tbar(bar0.innerHTML),k.firstChild);c.parentNode.insertBefore(k,c.nextSibling)}return}
 var list=bar0.nextElementSibling;if(!list)return;var items=Array.prototype.filter.call(list.children,function(e){return !e.classList.contains('edui')});
 if(act==='rem'){if(items.length<2){msg('Keep at least one.');return}items[items.length-1].remove()}
 else if(items.length){var n=items[items.length-1].cloneNode(true);n.removeAttribute('data-ed');list.appendChild(n);n.setAttribute('contenteditable','true');n.setAttribute('data-ed','1');n.textContent='New item'}}
function out(){var root=document.documentElement.cloneNode(true);
 root.querySelectorAll('.edui').forEach(function(e){e.remove()});
 root.querySelectorAll('.chatw').forEach(function(e){e.remove()});
 var gg=root.querySelector('#gal');if(gg)gg.textContent='';
 root.querySelectorAll('script[src*="gallery-edit"]').forEach(function(e){e.remove()});
 root.querySelectorAll('[data-ed]').forEach(function(e){e.removeAttribute('contenteditable');e.removeAttribute('data-ed')});
 var b=root.querySelector('body');b.classList.remove('editing');if(!b.className)b.removeAttribute('class');
 return '<!DOCTYPE html>\n'+root.outerHTML}
function where(){var p=location.pathname.replace(/index\.html$/,'').replace(/^\/|\/$/g,'');return p?'the folder "'+p+'"':'the main folder'}
function dl(){var html=out(),m='Saved index.html. Upload it to '+where()+' of your website to publish.';
 if(window.claude&&claude.use){claude.use('downloads').then(function(d){if(!d){dl2(html,m);return}return d.save({filename:'index.html',data:html}).then(function(){msg(m)},function(){msg('Save was cancelled or blocked.')})},function(){dl2(html,m)});return}
 dl2(html,m)}
function dl2(html,m){try{var b=new Blob([html],{type:'text/html'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='index.html';document.body.appendChild(a);a.click();a.remove();msg(m)}catch(e){msg('Download was blocked here. Use Copy page code instead.')}}
function cp(){try{navigator.clipboard.writeText(out()).then(function(){msg('Page code copied. Paste it into a file called index.html.')},function(){msg('Copy was blocked here.')})}catch(e){msg('Copy was blocked here.')}}
window.SSEdit={open:open};
})();
