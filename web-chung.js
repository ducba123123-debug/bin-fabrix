try{(function(){function t(){document.documentElement.classList.toggle("no-fab",/^#(quote|visit)/.test(location.hash))}addEventListener("hashchange",t);t()})()}catch(e){console.error(e)}
try{(function(){var C={"days": [1, 2, 3, 4, 5, 6], "start": "08:30", "end": "17:30"};
function vnNow(){var n=new Date();return new Date(n.getTime()+n.getTimezoneOffset()*6e4+7*36e5)}
function inHours(){var d=vnNow(),m=d.getHours()*60+d.getMinutes();function p(s){var a=s.split(':');return a[0]*60+ +a[1]}return C.days.indexOf(d.getDay())>=0&&m>=p(C.start)&&m<p(C.end)}
function ring(){var w=document.getElementById('cw');if(w)w.classList.toggle('ring',inHours())}
function setMin(v){var w=document.getElementById('cw');if(!w)return;w.classList.toggle('min',v);try{localStorage.setItem('cwmin',v?'1':'0')}catch(e){}}
var done=false;function init(){var w=document.getElementById('cw');if(!w||done)return;done=true;var s=null;try{s=localStorage.getItem('cwmin')}catch(e){}w.classList.toggle('min',s?s=='1':innerWidth<=560);ring()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-cw-toggle]');if(t){setMin(!document.getElementById('cw').classList.contains('min'))}});
addEventListener('DOMContentLoaded',function(){setTimeout(init,0)});addEventListener('load',init);addEventListener('hashchange',function(){done=false;setTimeout(function(){init();ring()},0)});setInterval(ring,6e4);
})()}catch(e){console.error(e)}
try{(function(){
function toast(t){var o=document.querySelector('.kp-toast');if(!o){o=document.createElement('div');o.className='kp-toast';o.setAttribute('role','status');document.body.append(o)}o.textContent=t;o.hidden=false;clearTimeout(o._t);o._t=setTimeout(function(){o.hidden=true},6000)}
addEventListener('hashchange',function(){var o=document.querySelector('.kp-toast');if(o)o.hidden=true});
function copy(m){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(m);return new Promise(function(ok,no){var t=document.createElement('textarea');t.value=m;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();var r=false;try{r=document.execCommand('copy')}catch(e){}t.remove();r?ok():no()})}
document.addEventListener('click',function(e){var a=e.target.closest('a.kp-zl[data-msg]');if(!a)return;var m=a.getAttribute('data-msg');
copy(m).then(function(){toast('Đã chép sẵn tin nhắn. Trong Zalo, anh/chị nhấn giữ ô chat → Dán → Gửi.')},function(){toast('Trong Zalo, anh/chị nhắn: '+m)})});
})()}catch(e){console.error(e)}
try{(function(){var L=[],i=0,b=null,tx=0;
function sh(){var im=L[i];b.querySelector('img').src=im.src;b.querySelector('img').alt=im.alt;b.querySelector('span').textContent=(i+1)+' / '+L.length;}
function op(el){L=[].slice.call(document.querySelectorAll('img[data-z]'));i=Math.max(0,L.indexOf(el));
b=document.createElement('div');b.id='lb';b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');
b.innerHTML='<img alt=""><button class="x" aria-label="Đóng">×</button><button class="p" aria-label="Ảnh trước">‹</button><button class="n" aria-label="Ảnh sau">›</button><span></span>';
document.body.appendChild(b);document.body.style.overflow='hidden';sh();
b.addEventListener('click',function(e){var t=e.target;if(t.classList.contains('p'))mv(-1);else if(t.classList.contains('n'))mv(1);else if(t.tagName!=='IMG')cl();});
b.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
b.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)mv(d<0?1:-1);},{passive:true});}
function mv(d){i=(i+d+L.length)%L.length;sh();}
function cl(){if(b){b.remove();b=null;document.body.style.overflow='';}}
document.addEventListener('click',function(e){var t=e.target;if(t.matches&&t.matches('img[data-z]')&&!b)op(t);
if(t.matches&&t.matches('[data-pst]')){var s=t.closest('.pst');var o=s.classList.toggle('open');t.textContent=o?'Thu gọn':'Xem thêm';}});
document.addEventListener('keydown',function(e){if(b){if(e.key==='Escape')cl();else if(e.key==='ArrowLeft')mv(-1);else if(e.key==='ArrowRight')mv(1);}
else if(e.key==='Enter'&&document.activeElement&&document.activeElement.matches('img[data-z]'))op(document.activeElement);});
window.addEventListener('hashchange',cl);})();}catch(e){console.error(e)}
try{document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-nm]');if(!b)return;
var s=b.closest('.nm'),g=b.getAttribute('data-nm');s.querySelectorAll('[data-nm]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
s.querySelectorAll('.nm-g figure').forEach(function(f){f.hidden=g!=='all'&&f.getAttribute('data-g')!==g})});}catch(e){console.error(e)}
try{(function(){
var nho=function(){return matchMedia('(hover:none),(max-width:900px)').matches};
function dat(m,o){var t=document.querySelector('.mg-t');if(!m)return;m.classList.toggle('on',o);if(t)t.setAttribute('aria-expanded',o?'true':'false')}
function m(){return document.querySelector('.mega')}
document.addEventListener('click',function(e){var c=e.target.closest?e.target:e.target.parentElement;if(!c)return;
 if(location.protocol==='file:'){var f=c.closest('a[href]');if(f){var u=f.href;if(u.indexOf('file:')===0)f.href=u.replace(/\/(#.*)?$/,'/index.html$1')}}
 var t=c.closest('.mg-t');
 if(t&&nho()){e.preventDefault();dat(m(),!m().classList.contains('on'));return}
 var q=c.closest('a[data-sp]');if(q){try{sessionStorage.setItem('bf-sp',q.getAttribute('data-sp'))}catch(_){}}
 if(m()&&m().classList.contains('on')&&!c.closest('.mega'))dat(m(),false)});
document.addEventListener('keydown',function(e){var t=document.activeElement;
 if(e.key==='Escape'&&m()){if(m().classList.contains('on')){dat(m(),false);document.querySelector('.mg-t').focus()}m().classList.add('off')}
 if(e.key==='ArrowDown'&&t&&t.classList.contains('mg-t')){e.preventDefault();dat(m(),true);m().querySelector('a').focus()}});
document.addEventListener('mouseover',function(e){if(m()&&e.target.closest&&!e.target.closest('.mg-t,.mega'))m().classList.remove('off')});
function dien(){if(location.hash!=='#quote')return;setTimeout(function(){var i=document.querySelector('[data-material]'),v='';try{v=sessionStorage.getItem('bf-sp')||'';sessionStorage.removeItem('bf-sp')}catch(_){}if(i&&v)i.value=v},0)}
addEventListener('hashchange',dien);addEventListener('load',dien)})()}catch(e){console.error(e)}