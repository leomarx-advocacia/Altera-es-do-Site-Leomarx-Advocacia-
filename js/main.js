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
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.2});
els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add('on')})}
document.getElementById('ano').textContent=new Date().getFullYear();
})();

(function(){
var fino=window.matchMedia('(hover:hover) and (pointer:fine)').matches,calmo=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var prog=document.getElementById('prog'),mono=document.querySelector('.mono'),tk=false;
function frame(){var d=document.documentElement,max=d.scrollHeight-innerHeight;prog.style.transform='scaleX('+(max>0?scrollY/max:0)+')';if(mono&&!calmo&&scrollY<innerHeight)mono.style.setProperty('--py',(scrollY*.12)+'px');tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});frame();
function luz(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})}
if(fino&&!calmo){luz(document.querySelector('.hero'));document.querySelectorAll('.lista>div').forEach(luz);
document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})})}
var q=document.querySelector('blockquote');
if(q){var t=q.textContent.trim().split(/\s+/);q.setAttribute('aria-label',t.join(' '));q.innerHTML=t.map(function(w,i){return '<span class="w" aria-hidden="true" style="--i:'+i+'">'+w+'</span>'}).join(' ')}
})();

(function(){
var B=document.body,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,fino=matchMedia('(hover:hover) and (pointer:fine)').matches;
var pre=document.getElementById('pre'),cur=document.getElementById('cur'),hero=document.querySelector('.hero');
function go(){B.classList.add('go');if(pre){pre.classList.add('out');setTimeout(function(){pre.remove()},1400)}}
setTimeout(go,calmo?0:1900);
/* cursor */
var tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty;
if(fino&&!calmo){B.classList.add('cc');addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});document.addEventListener('mouseover',function(e){cur.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button')))})}else if(cur){cur.remove();cur=null}
/* palavras que acendem */
var st=document.querySelector('.sobre-txt'),words=[];
document.querySelectorAll('.sobre-txt p').forEach(function(p){p.innerHTML=p.textContent.trim().split(' ').map(function(w){return '<span class="rv'+(calmo?' lit':'')+'">'+w+'</span>'}).join(' ')});
words=[].slice.call(document.querySelectorAll('.rv'));var lastN=-1;
/* letreiro */
var mts=[].slice.call(document.querySelectorAll('.mt')),mw=[];
function medir(){mw=mts.map(function(m){return m.firstElementChild.offsetWidth})}
medir();addEventListener('resize',medir);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(medir);
/* shader */
var cv=document.getElementById('gl'),gl=null,U={},mx=.7,my=.5,vis=true,sc=.6;
try{gl=(!calmo&&cv)?cv.getContext('webgl',{antialias:false,alpha:false}):null}catch(e){gl=null}
if(gl){
var fs=['#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif','uniform vec2 r,m;uniform float t;',
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}',
'void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec2 mm=(m-.5*r)/r.y;float d=length(p-mm);',
'vec2 q=vec2(fbm(p*1.5+t*.06),fbm(p*1.5+vec2(5.2,1.3)-t*.05));',
'vec2 w=p+1.2*q+(p-mm)*.35*exp(-d*2.5);float f=fbm(w*1.7+vec2(0.,t*.04));',
'float ridge=pow(1.-abs(f*2.-1.),6.);float body=smoothstep(.3,.8,f);',
'vec3 base=vec3(.086,.094,.137);vec3 gold=vec3(.79,.63,.43);',
'float mask=.25+.75*smoothstep(.1,.95,gl_FragCoord.x/r.x);',
'vec3 col=base+vec3(.05,.055,.09)*body+gold*(ridge*.5+body*.06)*mask+gold*.22*exp(-d*3.)*mask;',
'float vg=length(gl_FragCoord.xy/r-.5);col*=1.-.55*smoothstep(.35,.85,vg);gl_FragColor=vec4(col,1.);}'].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){gl=null;cv.style.display='none'}else{
gl.useProgram(pg);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
var al=gl.getAttribLocation(pg,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
['r','m','t'].forEach(function(k){U[k]=gl.getUniformLocation(pg,k)});
function rs(){cv.width=Math.max(2,Math.round(cv.clientWidth*sc));cv.height=Math.max(2,Math.round(cv.clientHeight*sc));gl.viewport(0,0,cv.width,cv.height)}
rs();addEventListener('resize',rs);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
if(fino)hero.addEventListener('mousemove',function(e){var r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=1-(e.clientY-r.top)/r.height});
}}else if(cv){cv.style.display='none'}
/* tilt 3D no retrato */
var ret=document.querySelector('.retrato');
if(ret&&fino&&!calmo){var gr=document.createElement('div');gr.className='glare';ret.appendChild(gr);
ret.addEventListener('mousemove',function(e){var r=ret.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
ret.style.transform='perspective(900px) rotateY('+((x-.5)*12)+'deg) rotateX('+((.5-y)*10)+'deg) scale(1.02)';gr.style.setProperty('--gx',x*100+'%');gr.style.setProperty('--gy',y*100+'%')});
ret.addEventListener('mouseleave',function(){ret.style.transform=''})}
/* loop */
var smx=mx,smy=my;
function loop(ts){requestAnimationFrame(loop);var t=ts/1000;
if(cur){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.transform='translate3d('+cx+'px,'+cy+'px,0)'}
if(!calmo){var off=scrollY*.5+t*28;mts.forEach(function(m,i){var w=mw[i]||1,o=off%w;m.style.transform='translate3d('+(i%2?(o-w):-o)+'px,0,0)'})}
if(st&&!calmo){var r=st.getBoundingClientRect(),pr=(innerHeight*.82-r.top)/(r.height+innerHeight*.1),n=Math.round(Math.max(0,Math.min(1,pr))*words.length*1.1);if(n!==lastN){lastN=n;words.forEach(function(w,i){w.classList.toggle('lit',i<n)})}}
if(gl&&vis&&B.classList.contains('go')){if(!fino){mx=.65+.25*Math.sin(t*.35);my=.5+.25*Math.cos(t*.27)}smx+=(mx-smx)*.06;smy+=(my-smy)*.06;
gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.m,smx*cv.width,smy*cv.height);gl.uniform1f(U.t,t);gl.drawArrays(gl.TRIANGLES,0,3)}}
requestAnimationFrame(loop);
})();
