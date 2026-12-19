(function(){
/* EDIT HERE. Paste links inside the quotes. Resume and photo can be file paths, e.g. 'resume.pdf', 'me.jpg'.
   Anything left empty stays as a visible [ADD: ...] note or hides itself. */
var CONFIG={email:'',linkedin:'',github:'',resume:'',photo:''};

var N=5,STEP=72,U=0.8,root=document.documentElement; /* U = screens of scroll per section */
var $=function(id){return document.getElementById(id);};
var stage=$('stage'),table=$('table'),hub=$('hub'),hero=$('hero'),aside=$('aside'),hint=$('hint'),barsub=$('barsub'),brand=$('brand'),count=$('count'),plainBtn=$('plain'),live=$('live');
var tsh=table.querySelector('.tsh'),rim=table.querySelector('.rim');
var names=[['About','The Mind'],['Skills','The Mix'],['Work','The Making'],['Method','The Method'],['Contact','The Meet']];
var plates=[],panels=[],lastKey='',slugs=['about','skills','work','method','contact'];
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
var vw,vh,narrow,Dend,Dhero,sc0,hx,hy,ex,ey,A,R,cur=0,act=-2,last=0,mx=0,my=0,tx=0,ty=0,bxEnd=28;
function on(){return root.classList.contains('sm');}
function unit(){return vh*U;}
function go(k){scrollTo({top:clamp(k,0,N)*unit(),behavior:reduce?'auto':'smooth'});}

/* build plates */
for(var i=0;i<N;i++){(function(i){
  var b=document.createElement('button');
  b.type='button';b.className='plate';b.style.setProperty('--i',i);
  b.setAttribute('aria-label','Go to '+names[i][0]+', '+names[i][1]);b.setAttribute('aria-current','false');
  b.innerHTML='<span class="pn">0'+(i+1)+'</span><span class="pl">'+names[i][0]+'</span><span class="ps">'+names[i][1]+'</span>';
  b.addEventListener('click',function(e){e.stopPropagation();go(i+1);});
  table.appendChild(b);plates.push(b);panels.push($('s'+i));
})(i);}

/* layout numbers. hero = whole table in the centre. end = table docked to the corner as a semicircle. */
function lay(){
  vw=innerWidth;vh=innerHeight;narrow=vw<820;
  var hdr=56,Re;
  if(!narrow){
    Dend=Math.min(vh*1.08,vw*0.74);
    Dhero=Math.min(vh*0.72,vw*0.46);
    hx=vw/2;hy=vh*0.52;ex=0;ey=vh/2;A=0;
    bxEnd=Math.round(Dend/2+Math.max(30,vw*0.024));
    root.style.setProperty('--px',bxEnd+'px');
    root.style.setProperty('--py','0px');
  }else{
    Re=Math.min(vw*0.62,vh*0.3);
    Dend=Re*2;
    Dhero=Math.min(vw*0.84,vh*0.44);
    hx=vw/2;hy=vh*0.54;ex=vw/2;ey=hdr;A=90;
    bxEnd=16;
    root.style.setProperty('--px','5vw');
    root.style.setProperty('--py',Math.round(hdr+Re+16)+'px');
  }
  lastKey='';sc0=Dhero/Dend;
  table.style.width=table.style.height=Dend+'px';
  table.style.marginLeft=table.style.marginTop=(-Dend/2)+'px';
  table.style.fontSize=Dend+'px';
  var pw=Dend*(narrow?0.2:0.21);R=Dend*(narrow?0.32:0.335);
  plates.forEach(function(p){p.style.width=p.style.height=pw+'px';p.style.marginLeft=p.style.marginTop=(-pw/2)+'px';p.style.fontSize=pw+'px';});
  hub.style.fontSize=Dend*0.3+'px';
  root.style.setProperty('--hr',(Dhero/2)+'px');
  root.style.setProperty('--cy',hy+'px');
}

function announce(a2){
  live.textContent=a2<0?'':'Section '+(a2+1)+' of 5: '+names[a2][0];
}

function draw(t){
  requestAnimationFrame(draw);
  if(!on()||document.hidden)return;
  var dt=Math.min(0.05,(t-last)/1000||0.016);last=t;
  var tgt=scrollY/unit();
  cur=reduce?tgt:cur+(tgt-cur)*(1-Math.exp(-dt*9));
  if(Math.abs(tgt-cur)<0.0005)cur=tgt;
  if(reduce){mx=my=0;}else{var k=1-Math.exp(-dt*7);mx+=(tx-mx)*k;my+=(ty-my)*k;}

  var key=cur+'|'+mx.toFixed(3)+'|'+my.toFixed(3)+'|'+(cur<0.98&&!reduce?(t/33|0):0);
  if(key===lastKey)return;lastKey=key;
  var e=clamp(cur,0,1),ee=e*e*(3-2*e),f=clamp(cur-1,0,N-1);
  /* hero table leans gently toward the cursor */
  var x=hx+(ex-hx)*ee+mx*14*(1-ee),y=hy+(ey-hy)*ee+my*10*(1-ee),sc=sc0+(1-sc0)*ee;
  /* hero: first plate points up (pentagon). docked: active plate faces the content. */
  var r=(-90+(A+90)*ee)-f*STEP;
  table.style.transform='translate('+x+'px,'+y+'px) scale('+sc+') rotate('+r+'deg)';
  hub.style.transform='rotate('+(-r)+'deg) translate('+(mx*Dend*0.012)+'px,'+(my*Dend*0.012)+'px)';
  for(var i=0;i<N;i++){
    var a=i*STEP;
    plates[i].style.transform='rotate('+a+'deg) translateX('+R+'px) rotate('+(-a-r)+'deg)';
  }
  if(!reduce&&e<0.98)rim.style.transform='rotate('+((t/1000*1.6)%360)+'deg)';

  var a2=e>0.98?Math.round(f):-1;
  if(a2!==act){
    act=a2;
    document.title=(a2<0?'':names[a2][0]+' | ')+'Nidhi Nikam | What I bring to the table';
    for(var j=0;j<N;j++){
      var isOn=j===a2;
      panels[j].classList.toggle('on',isOn);panels[j].inert=!isOn;
      plates[j].setAttribute('aria-current',String(isOn));
    }
    count.textContent=(a2<0?'01':'0'+(a2+1))+' / 05';
    announce(a2);
    try{history.replaceState(null,'',a2<0?location.href.split('#')[0]:'#'+slugs[a2]);}catch(x){}
  }

  var fade=clamp(1-ee*2.4,0,1);
  hero.style.opacity=fade;hero.style.visibility=fade<=0?'hidden':'visible';
  aside.style.opacity=fade;aside.style.visibility=fade<=0?'hidden':'visible';
  hint.style.opacity=clamp(1-ee*5,0,1);hint.style.visibility=ee>0.25?'hidden':'visible';
  barsub.style.opacity=fade;
  /* centre hub fades as the table docks, so no half-cut monogram on the screen edge */
  var hf=clamp(1-ee*1.8,0,1);hub.style.opacity=hf;hub.style.visibility=hf<=0?'hidden':'visible';
  tsh.style.opacity=1-ee*0.7;
  count.style.opacity=clamp((ee-0.6)*2.5,0,1);
  brand.style.opacity=narrow?1:clamp(Math.abs(ee-0.5)*3.2,0,1);
  root.style.setProperty('--bx',narrow?'16px':(28+(bxEnd-28)*ee)+'px');
}

/* links, photo, email */
function setLink(el,u){
  var sm=el.querySelector('small'),isTile=el.classList.contains('tile');
  if(u){
    el.href=u;el.target='_blank';el.classList.remove('off');el.removeAttribute('aria-disabled');
    if(sm)sm.textContent=u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
  }else if(isTile){
    el.removeAttribute('href');el.classList.add('off');el.setAttribute('aria-disabled','true');
    if(sm)sm.textContent='[ADD: link]';
  }else{el.hidden=true;el.style.display='none';}
}
document.querySelectorAll('[data-link]').forEach(function(el){setLink(el,CONFIG[el.getAttribute('data-link')]);});
if(CONFIG.photo){hub.innerHTML='';var im=document.createElement('img');im.src=CONFIG.photo;im.alt='Nidhi Nikam';hub.appendChild(im);}
var em=$('em'),cp=$('cp');
if(CONFIG.email){
  var ma=document.createElement('a');ma.href='mailto:'+CONFIG.email;ma.textContent=CONFIG.email;em.innerHTML='';em.appendChild(ma);cp.hidden=false;
  cp.addEventListener('click',function(){
    var done=function(m){cp.textContent=m;setTimeout(function(){cp.textContent='Copy email';},1800);};
    function fallback(){var ta=document.createElement('textarea');ta.value=CONFIG.email;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(x){}document.body.removeChild(ta);done(ok?'Copied':'Select the email');}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(CONFIG.email).then(function(){done('Copied');},fallback);}else fallback();
  });
}

/* project cards: screenshot + buttons only when provided */
document.querySelectorAll('.work').forEach(function(c){
  var t=c.querySelector('h3').textContent,img=c.getAttribute('data-img'),th=c.querySelector('.thumb'),body=c.querySelector('.wb');
  if(img){th.innerHTML='';var i2=document.createElement('img');i2.src=img;i2.alt=t+' screenshot';i2.loading='lazy';th.appendChild(i2);}
  var gh=c.getAttribute('data-gh'),dm=c.getAttribute('data-demo');
  if(gh||dm){
    var d=document.createElement('div');d.className='lks';
    [['GitHub',gh],['Live demo',dm]].forEach(function(p){if(!p[1])return;var a=document.createElement('a');a.className='btn';a.href=p[1];a.target='_blank';a.rel='noopener';a.textContent=p[0];d.appendChild(a);});
    body.appendChild(d);
  }
});

/* plain view toggle */
function setPlain(p){
  root.classList.toggle('sm',!p);
  plainBtn.setAttribute('aria-pressed',String(p));
  plainBtn.textContent=p?'Table view':'Simple view';
  panels.forEach(function(el){el.inert=false;if(p){el.classList.remove('on');}});
  document.title='Nidhi Nikam | What I bring to the table';
  if(p){[hero,aside,hint,barsub,count,brand,hub,tsh].forEach(function(el){el.style.opacity='';el.style.visibility='';});}
  else{act=-2;panels.forEach(function(el){el.inert=true;});}
  scrollTo({top:0,behavior:'auto'});
  cur=0;lastKey='';
}
plainBtn.addEventListener('click',function(){setPlain(on());});

/* input */
document.querySelectorAll('[data-go]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();go(+el.getAttribute('data-go'));});});
addEventListener('pointermove',function(e){tx=e.clientX/vw*2-1;ty=e.clientY/vh*2-1;});
addEventListener('keydown',function(e){
  if(!on()||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
  var k=Math.round(scrollY/unit());e.preventDefault();go(e.key==='ArrowRight'?k+1:k-1);
});
/* ignore small height changes (mobile address bar) so the scene does not jump */
addEventListener('resize',function(){if(innerWidth===vw&&Math.abs(innerHeight-vh)<150)return;lay();});
panels.forEach(function(p){p.inert=true;});
lay();
var hi=slugs.indexOf((location.hash||'').slice(1));
if(hi>=0&&on()){scrollTo({top:(hi+1)*unit(),behavior:'auto'});cur=scrollY/unit();}
addEventListener('hashchange',function(){var k=slugs.indexOf(location.hash.slice(1));if(on()&&k>=0&&Math.round(scrollY/unit())!==k+1)go(k+1);});
requestAnimationFrame(draw);
})();
