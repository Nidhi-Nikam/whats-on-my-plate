(function(){
/* Edit CONFIG. Links are URLs. Resume and photo can be file paths ('resume.pdf', 'me.jpg').
   Empty values show an [ADD: ...] note or hide the element. */
var CONFIG={email:'',linkedin:'',github:'',resume:'',photo:''};

var N=5;      /* sections */
var STEP=72;  /* degrees between plates */
var U=0.8;    /* screens of scroll per section */
var TITLE='Nidhi Nikam | What I bring to the table';
var NAMES=[['About','The Mind'],['Skills','The Mix'],['Work','The Making'],['Method','The Moves'],['Contact','The Meet']];
var SLUGS=['about','skills','work','method','contact'];

var root=document.documentElement;
var $=function(id){return document.getElementById(id);};
var table=$('table'),hub=$('hub'),hero=$('hero'),aside=$('aside'),hint=$('hint'),barsub=$('barsub'),brand=$('brand'),count=$('count');
var plainBtn=$('plain'),themeBtn=$('theme'),backTop=$('backTop'),live=$('live'),dialog=$('projectDialog');
var tableShadow=table.querySelector('.tsh'),rim=table.querySelector('.rim');
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var plates=[],panels=[];

/* layout, set by lay(). Hero table sits at (hx,hy). Docked table sits at (ex,ey). */
var vw,vh,narrow,Dend,Dhero,heroScale,hx,hy,ex,ey,endAngle,plateR,bxEnd=28;
/* animation state */
var cur=0,act=-2,lastT=0,lastKey='',mx=0,my=0,tx=0,ty=0;

function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function pad(n){return (n<10?'0':'')+n;}
function on(){return root.classList.contains('sm');}
function unit(){return vh*U;}
function go(k){scrollTo({top:clamp(k,0,N)*unit(),behavior:reduce?'auto':'smooth'});}
function setOpacity(el,o){el.style.opacity=o;el.style.visibility=o<=0?'hidden':'visible';}

/* scroll snap points, one per section */
for(var s=0;s<=N;s++){
  var snap=document.createElement('div');
  snap.className='snap';snap.style.top=(s*U*100)+'vh';
  $('scroll').appendChild(snap);
}

/* plates */
for(var i=0;i<N;i++){(function(i){
  var b=document.createElement('button');
  b.type='button';b.className='plate';b.style.setProperty('--i',i);
  b.setAttribute('aria-label','Go to '+NAMES[i][0]+', '+NAMES[i][1]);
  b.setAttribute('aria-current','false');
  b.innerHTML='<span class="pn">'+pad(i+1)+'</span><span class="pl">'+NAMES[i][0]+'</span><span class="ps">'+NAMES[i][1]+'</span>';
  b.addEventListener('click',function(e){e.stopPropagation();go(i+1);});
  table.appendChild(b);plates.push(b);panels.push($('s'+i));
})(i);}

function lay(){
  vw=innerWidth;vh=innerHeight;narrow=vw<820;
  var hdr=56,Re;
  if(!narrow){
    Dend=Math.min(vh*1.08,vw*0.74);
    Dhero=Math.min(vh*0.72,vw*0.46);
    hx=vw/2;hy=vh*0.52;ex=0;ey=vh/2;endAngle=0;
    bxEnd=Math.round(Dend/2+Math.max(30,vw*0.024));
    root.style.setProperty('--px',bxEnd+'px');
    root.style.setProperty('--py','0px');
  }else{
    Re=Math.min(vw*0.62,vh*0.3);
    Dend=Re*2;
    Dhero=Math.min(vw*0.84,vh*0.44);
    hx=vw/2;hy=vh*0.54;ex=vw/2;ey=hdr;endAngle=90;
    bxEnd=16;
    root.style.setProperty('--px','5vw');
    root.style.setProperty('--py',Math.round(hdr+Re+16)+'px');
  }
  lastKey='';heroScale=Dhero/Dend;
  table.style.width=table.style.height=Dend+'px';
  table.style.marginLeft=table.style.marginTop=(-Dend/2)+'px';
  table.style.fontSize=Dend+'px';
  var pw=Dend*(narrow?0.2:0.21);
  plateR=Dend*(narrow?0.32:0.335);
  plates.forEach(function(p){
    p.style.width=p.style.height=pw+'px';
    p.style.marginLeft=p.style.marginTop=(-pw/2)+'px';
    p.style.fontSize=pw+'px';
  });
  hub.style.fontSize=Dend*0.3+'px';
  root.style.setProperty('--hr',(Dhero/2)+'px');
  root.style.setProperty('--cy',hy+'px');
}

function draw(t){
  requestAnimationFrame(draw);
  if(!on()||document.hidden){lastT=t;return;}
  var dt=Math.min(0.05,(t-lastT)/1000||0.016);lastT=t;

  /* ease toward the scroll position */
  var target=scrollY/unit();
  cur=reduce?target:cur+(target-cur)*(1-Math.exp(-dt*9));
  if(Math.abs(target-cur)<0.0005)cur=target;
  if(reduce){mx=my=0;}
  else{var k=1-Math.exp(-dt*7);mx+=(tx-mx)*k;my+=(ty-my)*k;}

  /* nothing moved, skip the frame */
  var key=cur+'|'+mx.toFixed(3)+'|'+my.toFixed(3)+'|'+(cur<0.98&&!reduce?(t/33|0):0);
  if(key===lastKey)return;
  lastKey=key;

  var prog=clamp(cur,0,1);              /* 0 = hero, 1 = docked */
  var eased=prog*prog*(3-2*prog);
  var slot=clamp(cur-1,0,N-1);          /* which plate faces the content */
  var x=hx+(ex-hx)*eased+mx*14*(1-eased);
  var y=hy+(ey-hy)*eased+my*10*(1-eased);
  var scale=heroScale+(1-heroScale)*eased;
  /* hero: first plate points up. docked: active plate faces the content. */
  var rot=(-90+(endAngle+90)*eased)-slot*STEP;

  table.style.transform='translate('+x+'px,'+y+'px) scale('+scale+') rotate('+rot+'deg)';
  hub.style.transform='rotate('+(-rot)+'deg) translate('+(mx*Dend*0.012)+'px,'+(my*Dend*0.012)+'px)';
  for(var i=0;i<N;i++){
    var a=i*STEP;
    plates[i].style.transform='rotate('+a+'deg) translateX('+plateR+'px) rotate('+(-a-rot)+'deg)';
  }
  if(!reduce&&prog<0.98)rim.style.transform='rotate('+((t/1000*1.6)%360)+'deg)';

  var section=prog>0.98?Math.round(slot):-1;
  if(section!==act){
    act=section;
    document.title=(section<0?'':NAMES[section][0]+' | ')+TITLE;
    for(var j=0;j<N;j++){
      var isActive=j===section;
      panels[j].classList.toggle('on',isActive);
      panels[j].inert=!isActive;
      plates[j].setAttribute('aria-current',String(isActive));
    }
    count.textContent=pad(section<0?1:section+1)+' / '+pad(N);
    live.textContent=section<0?'':'Section '+(section+1)+' of '+N+': '+NAMES[section][0];
    try{history.replaceState(null,'',section<0?location.href.split('#')[0]:'#'+SLUGS[section]);}catch(err){}
  }

  var fade=clamp(1-eased*2.4,0,1);
  setOpacity(hero,fade);
  setOpacity(aside,fade);
  setOpacity(hint,clamp(1-eased*5,0,1));
  setOpacity(hub,clamp(1-eased*1.8,0,1)); /* hub fades before it gets cut by the screen edge */
  barsub.style.opacity=fade;
  tableShadow.style.opacity=1-eased*0.7;
  count.style.opacity=clamp((eased-0.6)*2.5,0,1);
  brand.style.opacity=narrow?1:clamp(Math.abs(eased-0.5)*3.2,0,1);
  root.style.setProperty('--bx',narrow?'16px':(28+(bxEnd-28)*eased)+'px');
}

/* links, photo, email */
function setLink(el,url){
  var small=el.querySelector('small');
  if(url){
    el.href=url;el.target='_blank';el.classList.remove('off');el.removeAttribute('aria-disabled');
    if(small)small.textContent=url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
  }else if(el.classList.contains('tile')){
    el.removeAttribute('href');el.classList.add('off');el.setAttribute('aria-disabled','true');
    if(small)small.textContent='[ADD: link]';
  }else{
    el.hidden=true;
  }
}
document.querySelectorAll('[data-link]').forEach(function(el){
  setLink(el,CONFIG[el.getAttribute('data-link')]);
});

if(CONFIG.photo){
  var photo=document.createElement('img');
  photo.src=CONFIG.photo;photo.alt='Nidhi Nikam';
  hub.innerHTML='';hub.appendChild(photo);
}

var emailEl=$('em'),copyBtn=$('cp');
if(CONFIG.email){
  var mailLink=document.createElement('a');
  mailLink.href='mailto:'+CONFIG.email;mailLink.textContent=CONFIG.email;
  emailEl.innerHTML='';emailEl.appendChild(mailLink);
  copyBtn.hidden=false;
  copyBtn.addEventListener('click',function(){
    function done(msg){copyBtn.textContent=msg;setTimeout(function(){copyBtn.textContent='Copy email';},1800);}
    function fallback(){
      var box=document.createElement('textarea');
      box.value=CONFIG.email;box.setAttribute('readonly','');
      box.style.position='fixed';box.style.opacity='0';
      document.body.appendChild(box);box.select();
      var ok=false;try{ok=document.execCommand('copy');}catch(err){}
      document.body.removeChild(box);
      done(ok?'Copied':'Select the email');
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(CONFIG.email).then(function(){done('Copied');},fallback);
    }else fallback();
  });
}

/* projects: add screenshot and buttons only when provided */
var works=document.querySelectorAll('.work');
works.forEach(function(card){
  var title=card.querySelector('h3').textContent;
  var thumb=card.querySelector('.thumb'),body=card.querySelector('.wb');
  var imgSrc=card.getAttribute('data-img');
  var repo=card.getAttribute('data-gh'),demo=card.getAttribute('data-demo');
  if(imgSrc){
    var shot=document.createElement('img');
    shot.src=imgSrc;shot.alt=title+' screenshot';shot.loading='lazy';
    thumb.innerHTML='';thumb.appendChild(shot);
  }
  if(repo||demo){
    var links=document.createElement('div');links.className='lks';
    [['GitHub',repo],['Live demo',demo]].forEach(function(l){
      if(!l[1])return;
      var a=document.createElement('a');
      a.className='btn';a.href=l[1];a.target='_blank';a.rel='noopener';a.textContent=l[0];
      links.appendChild(a);
    });
    body.appendChild(links);
  }
});

/* project filters */
var filters=document.querySelectorAll('[data-filter]');
filters.forEach(function(btn){
  btn.addEventListener('click',function(){
    var f=btn.getAttribute('data-filter');
    filters.forEach(function(b){
      b.classList.toggle('active',b===btn);
      b.setAttribute('aria-pressed',String(b===btn));
    });
    works.forEach(function(card){
      card.hidden=f!=='all'&&card.getAttribute('data-category')!==f;
    });
  });
});

/* project preview dialog */
var dialogTitle=$('dialogTitle'),dialogBody=$('dialogBody'),dialogLinks=$('dialogLinks');
works.forEach(function(card){
  card.querySelector('.thumb').addEventListener('click',function(){
    dialogTitle.textContent=card.querySelector('h3').textContent;
    dialogBody.innerHTML='';
    card.querySelectorAll('.wb p').forEach(function(p){
      var copy=document.createElement('p');copy.textContent=p.textContent;dialogBody.appendChild(copy);
    });
    dialogLinks.innerHTML='';
    card.querySelectorAll('.lks a').forEach(function(a){dialogLinks.appendChild(a.cloneNode(true));});
    if(dialog.showModal)dialog.showModal();
  });
});
$('dialogClose').addEventListener('click',function(){dialog.close();});
dialog.addEventListener('click',function(e){if(e.target===dialog)dialog.close();});

/* theme: follows the system until the button is used */
themeBtn.addEventListener('click',function(){
  var dark=root.getAttribute('data-theme')!=='dark';
  root.setAttribute('data-theme',dark?'dark':'light');
  themeBtn.textContent=dark?'Dark theme':'Light theme';
});

backTop.addEventListener('click',function(){go(0);});
addEventListener('scroll',function(){backTop.classList.toggle('visible',scrollY>innerHeight*0.7);},{passive:true});

/* simple (stacked) view */
function setPlain(plain){
  root.classList.toggle('sm',!plain);
  plainBtn.setAttribute('aria-pressed',String(plain));
  plainBtn.textContent=plain?'Table view':'Simple view';
  document.title=TITLE;
  panels.forEach(function(p){p.classList.remove('on');p.inert=!plain;});
  if(plain){
    [hero,aside,hint,barsub,count,brand,hub,tableShadow].forEach(function(el){
      el.style.opacity='';el.style.visibility='';
    });
  }
  act=-2;cur=0;lastKey='';
  scrollTo({top:0,behavior:'auto'});
}
plainBtn.addEventListener('click',function(){setPlain(on());});

/* input */
document.querySelectorAll('[data-go]').forEach(function(el){
  el.addEventListener('click',function(e){
    if(!on())return; /* simple view: let the #anchor work */
    e.preventDefault();e.stopPropagation();
    go(+el.getAttribute('data-go'));
  });
});
addEventListener('pointermove',function(e){tx=e.clientX/vw*2-1;ty=e.clientY/vh*2-1;});
addEventListener('keydown',function(e){
  if(!on()||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var tag=e.target&&e.target.tagName;
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
  e.preventDefault();
  go(Math.round(scrollY/unit())+(e.key==='ArrowRight'?1:-1));
});
/* ignore small height changes (mobile address bar) so the scene does not jump */
addEventListener('resize',function(){
  if(innerWidth===vw&&Math.abs(innerHeight-vh)<150)return;
  lay();
});

/* start */
panels.forEach(function(p){p.inert=true;});
lay();
var startAt=SLUGS.indexOf(location.hash.slice(1));
if(startAt>=0&&on()){
  scrollTo({top:(startAt+1)*unit(),behavior:'auto'});
  cur=scrollY/unit();
}
addEventListener('hashchange',function(){
  var k=SLUGS.indexOf(location.hash.slice(1));
  if(on()&&k>=0&&Math.round(scrollY/unit())!==k+1)go(k+1);
});
requestAnimationFrame(draw);
})();
