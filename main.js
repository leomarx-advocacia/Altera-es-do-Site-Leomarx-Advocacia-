(function(){
var topo=document.getElementById('topo'),btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
function onScroll(){topo.classList.toggle('solido',window.scrollY>40)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
function fechar(){nav.classList.remove('aberto');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Abrir menu');document.body.style.overflow=''}
btn.addEventListener('click',function(){
var abrir=btn.getAttribute('aria-expanded')!=='true';
nav.classList.toggle('aberto',abrir);btn.setAttribute('aria-expanded',String(abrir));
btn.setAttribute('aria-label',abrir?'Fechar menu':'Abrir menu');document.body.style.overflow=abrir?'hidden':'';
});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',fechar)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')fechar()});
document.querySelectorAll('.lista>div,.areas h2,.lede,.contato h2,.contato p').forEach(function(el){el.classList.add('reveal');el.style.setProperty('--d',(Array.prototype.indexOf.call(el.parentNode.children,el)%6)*.1+'s')});
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.2});
els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add('on')})}
var ano=document.getElementById('ano');if(ano)ano.textContent=new Date().getFullYear();
var R=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,prog=document.querySelector('.prog'),tk=false;
function par(){tk=false;root.style.setProperty('--sy',Math.min(scrollY,innerHeight));if(prog)prog.style.setProperty('--p',Math.min(scrollY/Math.max(document.body.scrollHeight-innerHeight,1),1))}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(par)}},{passive:true});par();
var box=document.querySelector('.anos'),num=box&&box.querySelector('[data-count]'),alvo=num?+num.dataset.count:0;
function conta(){var ini=null;(function f(ts){ini=ini||ts;var p=Math.min((ts-ini)/2400,1);num.textContent=Math.round(alvo*p);if(p<1)requestAnimationFrame(f);else box.classList.add('fim')})(performance.now())}
if(!num){}else if(R||!('IntersectionObserver' in window)){num.textContent=alvo}else{new IntersectionObserver(function(es,o){if(es[0].isIntersecting){conta();o.disconnect()}},{threshold:.6}).observe(box)}
if(!R&&matchMedia('(hover:hover)').matches){
var hero=document.querySelector('.hero');if(hero)hero.addEventListener('mousemove',function(e){root.style.setProperty('--mx',(e.clientX/innerWidth-.5)*50);root.style.setProperty('--my',(e.clientY/innerHeight-.5)*50)});
var foto=document.querySelector('.foto'),sob=document.querySelector('.sobre');
if(foto&&sob){sob.addEventListener('mousemove',function(e){var r=sob.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;foto.style.transform='rotateY('+x*14+'deg) rotateX('+-y*10+'deg)'});
sob.addEventListener('mouseleave',function(){foto.style.transform=''})}
}
})();
