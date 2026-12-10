(function(){
  if(window.__mui)return; window.__mui=1;
  var mq=window.matchMedia('(max-width:760px)');
  var links=[].slice.call(document.querySelectorAll('.nav__links a')).filter(function(a){return a.getAttribute('href')});
  var tools=[].slice.call(document.querySelectorAll('.nav__tool'));
  var bar=document.createElement('nav'); bar.className='mbar';
  var ind=document.createElement('div'); ind.className='mbar__ind'; bar.appendChild(ind);
  var icons=['<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/>','<circle cx="12" cy="8" r="3.4"/><path d="M5 20c1.6-3.6 4-5.2 7-5.2s5.4 1.6 7 5.2"/>','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'];
  var cur=0;
  function setActive(i){cur=i;ind.style.transform='translateX('+(document.dir==='rtl'?-1:1)*i*100+'%)';[].forEach.call(bar.querySelectorAll('button'),function(b){b.classList.toggle('on',+b.dataset.i===i);});}
  function seg(u){u=(u||'').split('#')[0].split('?')[0];u=u.replace(/^.*\//,'').replace(/\.html$/,'');return u;}
  function routeIdx(){
    var here=seg(location.pathname);
    for(var i=0;i<Math.min(3,links.length);i++){
      var href=links[i].getAttribute('href')||'';
      if(href.charAt(0)==='#'){
        if(location.hash===href) return i;
        if(href==='#top'&&!location.hash&&!here) return i;
      } else {
        var t=seg(href);
        if(t===here) return i;
        if(!here&&(t==='index'||t==='')) return i;
      }
    }
    return 0;
  }

  links.slice(0,3).forEach(function(a,i){
    var b=document.createElement('button'); b.dataset.i=i;
    b.innerHTML='<svg viewBox="0 0 24 24">'+icons[i]+'</svg><span>'+a.textContent.trim()+'</span>';
    b.addEventListener('click',function(){var href=a.getAttribute('href'); if(href.charAt(0)==='#'){var t=document.querySelector(href); if(t)t.scrollIntoView({behavior:'smooth'}); try{history.replaceState(null,'',href);}catch(e){} setActive(i);}else{location.href=href;}});
    bar.appendChild(b);
  });
  var mb=document.createElement('button'); mb.dataset.i=3;
  mb.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Menu</span>';
  bar.appendChild(mb);
  var sheet=document.createElement('div'); sheet.className='msheet';
  links.forEach(function(a){var x=document.createElement('a');x.setAttribute('href',a.getAttribute('href'));x.innerHTML='<span>'+a.textContent.trim()+'</span><span>&#8594;</span>';sheet.appendChild(x);});
  tools.forEach(function(t){var x=document.createElement('button');x.type='button';x.innerHTML='<span>'+(t.textContent.trim()||'Theme')+'</span><span>&#8635;</span>';x.addEventListener('click',function(){t.click();});sheet.appendChild(x);});
  function ensureTools(){
    if(sheet.querySelector('[data-tool]')) return;
    var rtl=(document.documentElement.dir==='rtl'||getComputedStyle(document.documentElement).direction==='rtl');
    var ids=rtl?[['themeBtn','السمة'],['langBtn','اللغة']]:[['themeBtn','Theme'],['langBtn','Language']];
    for(var k=0;k<ids.length;k++){(function(id,label){
      var t=document.getElementById(id); if(!t) return;
      var x=document.createElement('button'); x.type='button'; x.setAttribute('data-tool',id);
      x.innerHTML='<span>'+label+'</span><span>&#8635;</span>';
      x.addEventListener('click',function(){ t.click(); });
      sheet.appendChild(x);
    })(ids[k][0],ids[k][1]);}
  }
  ensureTools();
  if(!document.getElementById('lg-refract')){var s=document.createElement('div');s.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lg-refract" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';document.body.appendChild(s.firstChild);}
  document.body.appendChild(bar); document.body.appendChild(sheet);
  mb.addEventListener('click',function(){var open=sheet.classList.toggle('open');if(open)ensureTools();setActive(open?3:routeIdx());});
  setActive(routeIdx());
  window.addEventListener('hashchange',function(){setActive(routeIdx());});
  window.addEventListener('popstate',function(){setActive(routeIdx());});
  window.addEventListener('pageshow',function(){setActive(routeIdx());});
  if(!mq.matches){bar.style.display='none';sheet.style.display='none';}
  var t=null,sx=0,sy=0,target=null,opts=[],hot=0,open=false,back=null,wrap=null;
  function close(){if(!open)return;open=false;document.body.classList.remove('ctx-on');
    if(back)back.classList.remove('on'); if(wrap)wrap.classList.remove('on');
    var b=back,w=wrap; back=wrap=null; setTimeout(function(){if(b&&b.parentNode)b.parentNode.removeChild(b);if(w&&w.parentNode)w.parentNode.removeChild(w);},260);}
  function show(card){
    open=true; document.body.classList.add('ctx-on');
    var r=card.getBoundingClientRect();
    back=document.createElement('div'); back.className='ctx-back'; back.addEventListener('click',close); document.body.appendChild(back);
    requestAnimationFrame(function(){back.classList.add('on');});
    wrap=document.createElement('div'); wrap.className='ctx-wrap';
    var img=card.querySelector('img');
    var cc=document.createElement('div'); cc.className='ctx-card';
    if(img){var im=document.createElement('img'); im.src=img.currentSrc||img.src; cc.appendChild(im);}
    wrap.appendChild(cc);
    var box=document.createElement('div'); box.className='ctx-opts'; opts=[];
    function add(label,note,fn,on){
      var b=document.createElement('button'); b.className='ctx-opt'; b.type='button';
      b.innerHTML='<span>'+label+'</span><small>'+note+'</small>';
      if(!on){b.disabled=true;} else {b.addEventListener('click',function(e){e.stopPropagation();fn();});}
      box.appendChild(b); opts.push(b);
    }
    var live=card.querySelector('a[href]');
    add('Live','&#8599;',function(){close(); if(live) window.open(live.href,'_blank');},!!live);
    add('Code','',function(){close();},false);
    add('Details','',function(){close();},false);
    wrap.appendChild(box);
    wrap.style.left='14px'; wrap.style.right='14px';
    wrap.style.top=Math.max(16,Math.min(r.top,innerHeight-360))+'px';
    document.body.appendChild(wrap);
    requestAnimationFrame(function(){wrap.classList.add('on');});
    hot=0; opts[0].classList.add('hot');
  }
  function hit(y){for(var i=0;i<opts.length;i++){var r=opts[i].getBoundingClientRect(); if(y>=r.top&&y<=r.bottom)return i;} return -1;}
  document.addEventListener('contextmenu',function(e){ if(e.target.closest&&e.target.closest('article.project')) e.preventDefault(); },true);
  document.addEventListener('pointerdown',function(e){
    var card=e.target.closest&&e.target.closest('article.project');
    if(!card||open)return; target=card; sx=e.clientX; sy=e.clientY;
    t=setTimeout(function(){ if(target) show(target); },420);
  },true);
  document.addEventListener('pointermove',function(e){
    if(open){var i=hit(e.clientY); if(i>-1){hot=i; opts.forEach(function(o,j){o.classList.toggle('hot',j===i);});} return;}
    if(!t)return;
    if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10){clearTimeout(t);t=null;target=null;}
  },true);
  document.addEventListener('pointerup',function(e){
    if(t){clearTimeout(t);t=null;target=null;return;}
    if(open){var i=hit(e.clientY); if(i>-1&&!opts[i].disabled){opts[i].click();return;} close();}
  },true);
  document.addEventListener('pointercancel',function(){ if(t){clearTimeout(t);t=null;} close(); },true);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ if(t){clearTimeout(t);t=null;} close(); } });
  window.addEventListener('scroll',function(){ if(t){clearTimeout(t);t=null;} },{passive:true});
})();

(function(){var st=document.createElement('style');st.id='mui-light';st.textContent='html[data-theme=light] .mbar button{color:#4a3b28!important}html[data-theme=light] .mbar button.on{color:#8a5a12!important;text-shadow:none!important}html[data-theme=light] .mbar__ind{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.6))!important;border-color:rgba(180,140,80,.45)!important}';document.head.appendChild(st);})();

(function(){var st=document.createElement('style');st.id='mui-nosel';st.textContent='html,body,*{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select,[contenteditable=true]{-webkit-user-select:text;user-select:text}';document.head.appendChild(st);})();

  document.addEventListener('selectstart',function(e){var t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||(t.closest&&t.closest('[contenteditable=true]'))))return;e.preventDefault();},true);
  document.addEventListener('contextmenu',function(e){var t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;e.preventDefault();},true);


(function(){
  var strip=document.querySelector('.work__grid'); if(!strip) return;
  var down=false,sx=0,sl=0,moved=0,vel=0,lastX=0,lastT=0,raf=0;
  function glide(){ if(Math.abs(vel)<0.4){raf=0;return} strip.scrollLeft-=vel; vel*=0.94; raf=requestAnimationFrame(glide); }
  function stop(){ if(raf){cancelAnimationFrame(raf);raf=0} }
  strip.addEventListener('pointerdown',function(e){ if(e.pointerType==='touch')return;
    down=true;moved=0;sx=e.clientX;sl=strip.scrollLeft;lastX=e.clientX;lastT=Date.now();vel=0;stop();
    strip.classList.add('is-dragging'); try{strip.setPointerCapture(e.pointerId)}catch(_){} });
  strip.addEventListener('pointermove',function(e){ if(!down)return;
    var dx=e.clientX-sx; if(Math.abs(dx)>moved)moved=Math.abs(dx); strip.scrollLeft=sl-dx;
    var now=Date.now(); if(now-lastT>16){ vel=(e.clientX-lastX)/(now-lastT)*16; lastX=e.clientX; lastT=now; } });
  function up(){ if(!down)return; down=false; strip.classList.remove('is-dragging'); if(Math.abs(vel)>0.6) glide(); setTimeout(function(){moved=0},60); }
  strip.addEventListener('pointerup',up); strip.addEventListener('pointercancel',up); strip.addEventListener('pointerleave',up);
  strip.addEventListener('click',function(e){ if(moved>6){ e.preventDefault(); e.stopPropagation(); } },true);
})();

(function(){
  var g=document.querySelector('#work .work__grid'); if(!g) return;
  var cards=[].slice.call(g.querySelectorAll('article.project'));
  cards.forEach(function(c){
    var a=c.querySelector('.project__link'), m=c.querySelector('.project__media');
    if(!a||!m||m.querySelector('.pchrome')) return;
    var host=''; try{host=new URL(a.href,location.href).host.replace(/^www\./,'');}catch(e){host=a.href;}
    var bar=document.createElement('span'); bar.className='pchrome';
    bar.innerHTML='<i></i><i></i><i></i><b></b>';
    bar.querySelector('b').textContent=host;
    m.insertBefore(bar,m.firstChild);
  });
  function upd(){
    var cr=g.getBoundingClientRect(); if(!cr.width) return;
    var mid=cr.left+cr.width/2;
    cards.forEach(function(c){
      var a=c.querySelector('.project__link'); if(!a) return;
      var r=c.getBoundingClientRect(); if(!r.width){return;}
      var d=(r.left+r.width/2-mid)/(cr.width/2); d=Math.max(-1,Math.min(1,d));
      a.style.transform='perspective(1500px) rotateY('+(-d*20).toFixed(2)+'deg) translateZ('+(-Math.abs(d)*70).toFixed(1)+'px)';
      a.style.filter=Math.abs(d)<0.02?'none':'blur('+(Math.abs(d)*2.2).toFixed(2)+'px)';
    });
  }
  g.addEventListener('scroll',upd,{passive:true});
  window.addEventListener('resize',upd);
  setTimeout(upd,300); upd();
})();

(function(){
  var sec=document.querySelector('#work'); if(!sec) return;
  var grid=sec.querySelector('.work__grid'); if(!grid||grid.dataset.drive==='1') return;
  grid.dataset.drive='1';
  document.documentElement.style.setProperty('overflow','visible','important');
  document.body.style.setProperty('overflow','visible','important');
  document.documentElement.style.setProperty('overflow-x','clip','important');
  document.body.style.setProperty('overflow-x','clip','important');
  ['.pstage','.pin-stage','.planets-stage','.pstage__railwrap'].forEach(function(sel){
    [].slice.call(sec.querySelectorAll(sel)).forEach(function(e){ e.style.setProperty('display','none','important'); });
  });
  var wrap=document.createElement('div'); wrap.className='work__gridwrap';
  var stick=document.createElement('div'); stick.className='work__gridsticky';
  stick.style.setProperty('position','sticky','important');
  stick.style.setProperty('top','0','important');
  stick.style.setProperty('height','100vh','important');
  stick.style.setProperty('display','flex','important');
  stick.style.setProperty('align-items','center','important');
  stick.style.setProperty('overflow','hidden','important');
  stick.style.setProperty('width','100%','important');
  grid.parentNode.insertBefore(wrap,grid);
  wrap.appendChild(stick); stick.appendChild(grid);
  var cards=[].slice.call(grid.querySelectorAll('article.project'));
  var D=0,W=0,G=0,vw=0,ticking=false;
  function measure(){
    vw=document.documentElement.clientWidth||window.innerWidth;
    var cs=getComputedStyle(grid);
    G=parseFloat(cs.columnGap||cs.gap||'0')||0;
    W=cards.length?cards[0].getBoundingClientRect().width:0;
    grid.style.setProperty('width','max-content','important');
    grid.style.setProperty('overflow','visible','important');
    grid.style.setProperty('flex','0 0 auto','important');
    var pad=Math.max(0,(vw-W)/2);
    grid.style.setProperty('padding-left',pad+'px','important');
    grid.style.setProperty('padding-right',pad+'px','important');
    if(vw>760){
      var maxW=(vw-48-2*G)/3;
      if(W>maxW){ W=maxW; for(var ci=0;ci<cards.length;ci++){ cards[ci].style.setProperty('width',W+'px','important'); } }
    }
    D=Math.max(0,(cards.length-1)*(W+G));
    wrap.style.setProperty('height',(D+window.innerHeight)+'px','important');
    var Hc=grid.getBoundingClientRect().height;
    var tail=Math.max(0,(window.innerHeight-Hc)/2-24);
    wrap.style.setProperty('margin-bottom',(-tail)+'px','important');
  }
  var cur=-1, animUntil=0;
  function tilt(){
    var mid=vw/2;
    for(var i=0;i<cards.length;i++){
      var a=cards[i].querySelector('.project__link'); if(!a) continue;
      var r=cards[i].getBoundingClientRect();
      var d=(r.left+r.width/2-mid)/(vw/2);
      if(d<-1)d=-1; if(d>1)d=1;
      a.style.transform='perspective(1500px) rotateY('+(-d*20).toFixed(2)+'deg) translateZ('+(-Math.abs(d)*70).toFixed(1)+'px)';
      a.style.filter=Math.abs(d)<0.02?'none':'blur('+(Math.abs(d)*2.2).toFixed(2)+'px)';
    }
  }
  function frame(){
    var top=wrap.getBoundingClientRect().top;
    var p=D>0?(-top)/D:0; if(p<0)p=0; if(p>1)p=1;
    var n=cards.length-1;
    var k=Math.round(p*n);
    /* te-1to1: the strip tracks the scroll 1:1 and never pulls itself onto a card */
    grid.style.setProperty('transition','none','important');
    grid.style.setProperty('transform','translate3d('+(-(p*n*(W+G))).toFixed(2)+'px,0,0)','important');
    if(k!==cur){ cur=k; }
    tilt();
    if(performance.now()<animUntil){ requestAnimationFrame(function(){ tilt(); }); }
    ticking=false;
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){ measure(); onScroll(); });
  measure(); cur=-1; frame();
})();
