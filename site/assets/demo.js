(() => {
  'use strict';
  const get = s => document.querySelector(s);
  const field=get('.field'), sprite=get('.sprite'), sample=get('#example');
  const modeButtons=[...document.querySelectorAll('[data-mode]')];
  const choices=[...document.querySelectorAll('[data-switch]')];
  let name='Sprout', x=0, y=0, vx=0, vy=0, request=0, pointer=null, last=0;
  const clamp = (v,m) => Math.max(-m, Math.min(m,v));
  const stopped=()=>document.documentElement.classList.contains('paused');
  function paint() {
    const mx=Math.max(0,(field.clientWidth-sprite.offsetWidth)/2-3);
    const my=Math.max(0,(field.clientHeight-sprite.offsetHeight)/2-3);
    if(Math.abs(x)>mx)vx*=-.72;
    if(Math.abs(y)>my)vy*=-.72;
    x=clamp(x,mx);y=clamp(y,my);
    sprite.style.transform='translate('+x+'px,'+y+'px)';
  }
  function stop() {
    cancelAnimationFrame(request);
    vx=vy=0;pointer=null;
  }
  function frame(t) {
    const dt=Math.min(32,Math.max(0,t-last));
    last=t;
    x+=vx*dt;y+=vy*dt;
    paint();
    const decay=Math.exp(-dt/350);
    vx*=decay;vy*=decay;
    if(Math.hypot(vx,vy)>.018)request=requestAnimationFrame(frame);
  }
  function chat(open) {
    stop();
    sample.hidden=!open;
    sprite.inert=open;
    sprite.disabled=open;
    sprite.setAttribute('aria-pressed',String(open));
    sprite.setAttribute('aria-label','Tap '+name+' to see a sample chat');
    if(open)get('#example button').focus({preventScroll:true});
  }
  function reset() {
    chat(false);x=y=0;paint();
  }
  function showPet(key,displayName) {
    choices.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.switch===key)));
    name=displayName;
    const guide=document.getElementById('pet-'+key);
    const still=guide.querySelector('source').getAttribute('srcset');
    const animated=guide.querySelector('picture img').dataset.original;
    get('#hint').textContent='Tap '+name+' or give it a flick';
    get('#example img').src=still;
    const image=get('.sprite img');
    get('.sprite source').srcset=still;
    image.dataset.original=animated;
    image.src=stopped()?still:animated;
    reset();
  }
  for(const b of choices) b.onclick=()=>showPet(b.dataset.switch,b.textContent.trim());
  for(const trial of document.querySelectorAll('.preview-pet')) {
    trial.hidden=false;
    trial.onclick=()=>{
      showPet(trial.dataset.key,trial.dataset.name);
      get('#demo').scrollIntoView({block:'center'});
      sprite.focus({preventScroll:true});
    };
  }
  for(const b of modeButtons) b.onclick=()=>{
    modeButtons.forEach(c=>c.setAttribute('aria-pressed',String(c===b)));
    field.dataset.layout=b.dataset.mode;reset();
  };
  get('#example button').onclick=()=>{chat(false);sprite.focus({preventScroll:true})};
  get('#demo').addEventListener('keydown',e=>{
    if(e.key==='Escape' && !sample.hidden)get('#example button').click()
  });
  sprite.disabled=false;
  const offsets={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
  sprite.onkeydown=e=>{
    if(!Object.hasOwn(offsets,e.key))return;
    e.preventDefault();stop();
    x+=offsets[e.key][0]*22;y+=offsets[e.key][1]*22;paint()
  };
  let suppress=false;
  sprite.onclick=e=>{
    if(suppress&&e.detail!==0){suppress=false;return}
    chat(sample.hidden);
  };
  sprite.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    stop();suppress=false;
    sprite.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,sx:e.clientX,sy:e.clientY,px:e.clientX,py:e.clientY,t:e.timeStamp,ox:x,oy:y};
  };
  sprite.onpointermove=e=>{
    if(!pointer||e.pointerId!==pointer.id)return;
    const dx=e.clientX-pointer.sx,dy=e.clientY-pointer.sy;
    if(!suppress && Math.hypot(dx,dy)<6)return;
    suppress=true;
    const dt=Math.max(e.timeStamp-pointer.t,8);
    vx=clamp((e.clientX-pointer.px)/dt,1.3);vy=clamp((e.clientY-pointer.py)/dt,1.3);
    pointer.px=e.clientX;pointer.py=e.clientY;pointer.t=e.timeStamp;
    x=pointer.ox+dx;y=pointer.oy+dy;paint();
  };
  sprite.onpointerup=e=>{
    if(!pointer||pointer.id!==e.pointerId)return;
    if(suppress && !stopped() && e.timeStamp-pointer.t<95) {
      last=performance.now();request=requestAnimationFrame(frame);
    }
    pointer=null;
  };
  sprite.onpointercancel=sprite.onlostpointercapture=e=>{if(e.pointerId===pointer?.id)stop()};
  document.addEventListener('motionchange',stop);
  document.addEventListener('visibilitychange',stop);
  new ResizeObserver(paint).observe(field);
  function selectGuide(){
    const refs=[...document.querySelectorAll('.picker a')];
    const target=refs.some(a=>a.hash===location.hash)?location.hash:'#pet-sprout';
    if (target===location.hash) {
      const trial=get(target+' .preview-pet');
      showPet(trial.dataset.key,trial.dataset.name);
    }
    refs.forEach(a=>a.hash===target?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  }
  selectGuide();
  window.addEventListener('hashchange',selectGuide);
})();
