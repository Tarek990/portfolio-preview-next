(function(){
  if(window.__teMotion) return {already:true};
  window.__teMotion=1;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css=[
    '.te-reveal{opacity:0;transform:translate3d(0,18px,0);transition:opacity .62s cubic-bezier(.16,.84,.34,1),transform .62s cubic-bezier(.16,.84,.34,1)}',
    '.te-reveal.te-in{opacity:1;transform:none}',
    '#hero .te-glow{position:absolute;inset:0;pointer-events:none;z-index:0;opacity:0;transition:opacity .6s ease;background:radial-gradient(520px circle at var(--gx,50%) var(--gy,50%),rgba(244,184,96,.16),rgba(244,184,96,.05) 42%,rgba(244,184,96,0) 66%)}',
    '#hero .te-glow.on{opacity:1}',
    '@media (prefers-reduced-motion:reduce){.te-reveal{opacity:1!important;transform:none!important;transition:none!important}#hero .te-glow{display:none}}'
  ].join('');
  var st=document.createElement('style'); st.id='te-motion-style'; st.textContent=css; document.head.appendChild(st);

  var sel='#about .section__title,#about .about__lead,#about .about__cols p,#about .about__stats,#stack .section__title,#stack .course,#experience .section__title,#experience .timeline__item,#contact .contact__title,#contact .contact__lede,#contact .contact__actions';
  var els=[].slice.call(document.querySelectorAll(sel));
  var vh=window.innerHeight, queued=0;
  if(!reduce){
    els.forEach(function(e){
      if(e.getBoundingClientRect().top < vh*0.9) return;
      e.classList.add('te-reveal'); queued++;
    });
    var counts=new Map();
    els.forEach(function(e){
      if(!e.classList.contains('te-reveal')) return;
      var p=e.parentNode, n=counts.get(p)||0; counts.set(p,n+1);
      e.style.transitionDelay=(Math.min(n,4)*60)+'ms';
    });
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('te-in'); io.unobserve(x.target); } });
    },{threshold:0.18,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){ if(e.classList.contains('te-reveal')) io.observe(e); });
  }

  var hero=document.getElementById('hero'), glow=null;
  if(hero && !reduce){
    if(getComputedStyle(hero).position==='static') hero.style.position='relative';
    glow=document.createElement('div'); glow.className='te-glow'; hero.appendChild(glow);
    hero.addEventListener('pointermove',function(ev){
      var r=hero.getBoundingClientRect();
      glow.style.setProperty('--gx',(ev.clientX-r.left)+'px');
      glow.style.setProperty('--gy',(ev.clientY-r.top)+'px');
      glow.classList.add('on');
    },{passive:true});
    hero.addEventListener('pointerleave',function(){ glow.classList.remove('on'); });
  }
  return {queued:queued, reduced:reduce, glow:!!glow};
})()
