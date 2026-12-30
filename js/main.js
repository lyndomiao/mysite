const $=s=>document.querySelector(s), nav=$('nav'), menu=$('#menu'),theme=$('#theme'),view=$('#view');
function toggle(open){nav.classList.toggle('open',open);menu.textContent=open?'×':'☰';menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'收起导航':'展开导航')}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
onkeydown=e=>{if(e.key==='Escape')toggle(false)};
function track(){
 $('header').classList.toggle('solid',scrollY>40);
 let index=[...document.querySelectorAll('section')].filter(s=>s.getBoundingClientRect().top<innerHeight*.35).length;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)index=nav.children.length-1;
 [...nav.children].forEach((a,i)=>a.classList.toggle('active',i===index))
}
onscroll=track;track();
let dark=false;
theme.onclick=()=>{dark=document.body.classList.toggle('dark');theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-label',dark?'切换日景':'切换夜景');draw()};
function mountain(c){
 const g=c.getContext('2d');
 for(let i=0;i<24;i++){
 let a=Math.abs(i-8),b=Math.abs(i-16),y=Math.min(a+3,b+7);
 g.fillStyle='#153750';g.fillRect(i,y,1,17-y);
 if(a<=3){g.fillStyle='white';g.fillRect(i,y+1,1,4-a)}
 if(b<=2){g.fillStyle='#83d7d5';g.fillRect(i,y+1,1,3-b)}
 }}
mountain($('.logo canvas'));
document.querySelectorAll('aside').forEach(a=>{let c=document.createElement('canvas');c.width=24;c.height=18;mountain(c);a.prepend(c)});
function draw(){
let W=view.width=Math.round(Math.min(680,Math.max(180,view.clientWidth/2.8))),H=view.height=Math.round(W*view.clientHeight/view.clientWidth),g=view.getContext('2d'),m=W/H<1.1,seed=143;
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),C=(a,b)=>dark?b:a;
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
if(view.getBoundingClientRect){
 const rise=Math.max(0,Math.ceil(($('h1').getBoundingClientRect().bottom-view.getBoundingClientRect().top+14)*H/view.clientHeight-H*.39))
 if(rise>0){
 const offset=Math.min(Math.ceil(rise/.61),Math.floor(.65*H))
 g.fillStyle=C('#73c9f6','#112446');g.fillRect(0,0,W,offset);g.translate(0,offset);H-=offset
 }
}
let grad=g.createLinearGradient(0,0,0,H*.68);
grad.addColorStop(0,C('#73c9f6','#112446'));grad.addColorStop(.68,C('#ceefff','#34477c'));grad.addColorStop(1,C('#fff8db','#ec9985'));box(0,0,W,H,grad);
function oval(x,y,w,h,c){h=Math.max(1,h);for(let j=-h;j<=h;j++){let d=Math.round(w*Math.sqrt(1-j*j/h/h));box(x-d,y+j,d*2+1,1,c)}}
if(dark){for(let i=0;i<140;i++)box(r()*W,r()*H*.58,1,1,'#fffb');oval(.79*W,H*.18,12,12,'#fff4cd')}
function cloud(x,y,s){
 for(let j=0;j<2;j++)for(let i=0;i<13;i++){
 let z=(i-6)/6,h=Math.floor((1-Math.abs(z)*.84)*(10+r()*11)*s);
 oval(x+z*s*38,y-h*.42-j*2,Math.round(12*s),h,C(j?'#fffefa':'#def5ff',j?'#526397':'#485683'))}
 box(x-54*s,y+6*s,106*s,2,C('#ffffffbb','#6471a5'))
}
cloud(W*.96,H*.34,m?.55:1.32);cloud(W*.65,H*.42,m?.32:.66);cloud(0,H*.54,.66);cloud(W*.52,H*.115,.38);
for(let [x,y] of [[.64,.26],[.68,.235],[.705,.265],[.61,.29]]){
 if(m)y+=.16;for(let j=-3;j<=3;j++)box(W*x+j,H*y-Math.min(2,Math.abs(j)),1,1,C('#284865','#e9e5dd'))}
const coast=Math.floor(H*.71);
function ridge(pts,shade,lit,snow){
 let k=0,n=0;
 for(let i=0;i<W;i++){
 let u=i/W;while(pts[k+1][0]<u)k++;
 let [x,y]=pts[k],[xx,yy]=pts[k+1];n=n*.86+r()*2-1;
 let top=Math.floor((y+(yy-y)*(u-x)/(xx-x))*H+n),sun=yy<y;
 box(i,top,1,coast-top+1,sun?lit:shade);
 let d=Math.floor(4+Math.abs(Math.sin(i*.16)+Math.sin(i*.39)*.5)*11+r()*4);
 if(snow&&top<H*.57){let h=Math.max(0,Math.floor((H*.575-top)*.48+d*.57-6));box(i,top,1,h,sun?C('#fffdf0','#dacee2'):C('#c6eaff','#8998c6'))}
 for(let j=0;j<d;j++)if(r()<.35)box(i,top+j,1,2,sun?lit:shade)
 }}
ridge([[0,.5],[.12,.59],[.24,.53],[.34,.61],[.48,.49],[.54,.54],[.59,.51],[.64,.465],[.68,.49],[.77,m?.46:.345],[.79,m?.48:.38],[.81,m?.47:.365],[.9,.51],[1,.43]],C('#719ecc','#485686'),C('#9cc8e6','#6d75a1'),true);
ridge([[0,.55],[.2,.64],[.34,.58],[.42,.66],[.62,.555],[.69,.59],[.84,.5],[.89,.53],[1,.455]],C('#4485af','#2e416d'),C('#659fc3','#475988'));
box(0,coast,W,H*.29,C('#64c7de','#45588a'));
for(let i=0;i<490;i++)box(r()*W,coast+r()*H*.21,r()*13+1,1,C('#dcfbff99','#edc7c080'));
function pine(x,y,h,c){box(x-1,y-h,2,h,c);for(let j=2;j<h*.92;j++){let b=Math.floor((.11+.1*((j%9)/9))*j+r()*2);box(x-b,y-h+j,b*2,1,c)}}
for(let l=0;l<3;l++)for(let i=0;i<W;i++){
 let a=i/W,side=Math.abs(a-.43),y=Math.floor(H*(.703+.042*l-side*(.29+.08*l)+Math.sin(a*23+l)*.014)),base=coast+l*H*.035;
 if(y>base)continue;
 let color=[C('#357e92','#293d63'),C('#226674','#203456'),C('#165361','#142744')][l];
 box(i,y,1,base-y+1,color);if(r()<.44)pine(i,y+2,4+r()*(4+l*4),color)
}

let ground=i=>Math.floor(H*(.846+.048*Math.cos(i/W*5-1.4)+.012*Math.sin(i/W*12)));
for(let i=0;i<W;i++){
 let y=ground(i),c=C('#438348','#243f49');
 box(i,y,1,H-y,c);box(i,y-r()*3,1,7+r()*5,C('#b5d751','#687664'));
 box(i,y+7+r()*4,1,7+r()*8,C('#7db747','#3f5d57'))
}
for(let i=0;i<Math.floor(W*3);i++){
 let x=r()*W,y=ground(x)+r()*H*.22;
 box(x,y,1+r()*5,1+r(),r()<.55?'#073d3e42':'#f1ec6d50');
 if(r()<.11){box(x,y-3,1,4,'#23583a');box(x-1,y-4,2,2,['#fff7cf','#ffb633','#ff7855'][i%3])}
}
for(let side of [0,1])for(let i=0;i<24;i++){
 let f=r()*.17,x=W*(side?1-f:f),h=(.19-f)*H*(.6+r()*1.35);
 pine(x,ground(x)+8,h,C(i<12?'#125154':'#103e41','#0b1a32'))
}
let x=Math.round(W*.705),y=ground(x),scale=Math.max(1,Math.round(Math.min(H/155,W/170)));
oval(x+3,y,11*scale,2*scale,'#24473888');
const man=[
'     kkkkkk','   kkkkkkkkk','   kkbbkkkkkk','  kkkkkkkkkkk','   kskkkkkkkk','   ssskskkkk','    sssskkk','    rrrrrrrr','   roobbbbbbr','  rooobffffbrr','  roorbtttttbr','  roorbtttttbr','  rrrrbfffffbr','  rrrkbbbbbbbr','  rrrkbtttttbr','  ssskbfffffbs','   skkbbbbbbks','    kkkkkkkk','    kddkkddk','    kddkkddk','    kddk kddk','   kddk  kddk','   kddk  kddk','   kkkk  kkkk','  kkkkk  kkkkk'];
let colors={k:'#132738',d:'#294661',b:'#512e29',s:'#f9ae69',t:'#a8542a',f:'#e89940',o:'#ff9134',r:'#d8401c'};
man.forEach((line,j)=>[...line].forEach((p,i)=>{if(colors[p])box(x+(i-8)*scale,y+(j-man.length)*scale,scale,scale,colors[p])}))
}
onresize=()=>{toggle(false);draw();track()};draw();
if(typeof ResizeObserver!=='undefined')new ResizeObserver(draw).observe($('.intro'));
