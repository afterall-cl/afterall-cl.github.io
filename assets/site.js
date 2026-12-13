document.querySelectorAll('.nav-toggle').forEach(b=>b.addEventListener('click',()=>{const nav=b.closest('.site-nav');const open=nav.classList.toggle('menu-open');b.setAttribute('aria-expanded',String(open));}));document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{if(a.classList.contains('solution-nav-overview')&&matchMedia('(max-width:700px)').matches)return;const nav=a.closest('.site-nav');nav.classList.remove('menu-open');nav.querySelector('.nav-toggle')?.setAttribute('aria-expanded','false');}));document.querySelectorAll('.hero-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const email=f.querySelector('input').value;location.href='mailto:ai@lowsignal.cl?subject='+encodeURIComponent('Demo Afterall')+'&body='+encodeURIComponent('Hola, quiero agendar una demo de Afterall. Mi correo de trabajo es '+email+'.');}));
/* Preserve old bookmarks while using English anchors. */
(()=>{const aliases={"contacto":"contact","nosotros":"about","soluciones":"solutions","canales":"channels","educacion":"education","equipo":"team","como":"how-it-works"};const old=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(aliases,old)){const next=aliases[old];if(document.getElementById(next)){history.replaceState(null,'',location.pathname+location.search+'#'+next);document.getElementById(next).scrollIntoView();}}})();


/* Activate the glass surface only once the navigation reaches its sticky position. */
(()=>{
  const navs=[...document.querySelectorAll('.site-nav')];
  if(!navs.length)return;
  let scheduled=false;
  const update=()=>{
    scheduled=false;
    navs.forEach(nav=>{
      const stickyTop=parseFloat(getComputedStyle(nav).top)||0;
      nav.classList.toggle('is-glass',window.scrollY>0 && nav.getBoundingClientRect().top<=stickyTop+1);
    });
  };
  const schedule=()=>{
    if(!scheduled){scheduled=true;requestAnimationFrame(update);}
  };
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('pageshow',schedule);
  update();
})();

/* Shared interactions for the original, statically rendered Solutions dropdown. */
(()=>{
 const mobile=matchMedia('(max-width:700px)');
 document.querySelectorAll('.solution-nav-group').forEach(group=>{
  const trigger=group.querySelector('.solution-nav-trigger');
  const overview=group.querySelector('.solution-nav-overview');
  const nav=group.closest('.site-nav');
  const menu=group.querySelector('.solution-nav-menu');
  let hoverOpen=false;
  const fitMenu=()=>{
    const viewport=window.visualViewport?.height||window.innerHeight;
    nav.style.setProperty('--mobile-nav-space',Math.max(120,viewport-nav.getBoundingClientRect().top-80)+'px');
    if(!mobile.matches){
      menu.style.left='-20px';
      const rect=menu.getBoundingClientRect();
      const shift=Math.max(12-rect.left,Math.min(0,window.innerWidth-12-rect.right));
      menu.style.left=(-20+shift)+'px';
      menu.style.setProperty('--solution-menu-space',Math.max(80,viewport-rect.top-28)+'px');
    }else{menu.style.removeProperty('left');}
  };
  const setOpen=open=>{if(open)fitMenu();else hoverOpen=false;group.classList.toggle('is-open',open);trigger.setAttribute('aria-expanded',String(open));};
  const toggle=()=>setOpen(!group.classList.contains('is-open'));
  trigger.addEventListener('click',()=>{if(!mobile.matches&&hoverOpen){hoverOpen=false;setOpen(true);}else toggle();});
  overview.addEventListener('click',e=>{if(mobile.matches){e.preventDefault();toggle();}});
  group.addEventListener('pointerenter',e=>{if(!mobile.matches&&e.pointerType==='mouse'){hoverOpen=true;setOpen(true);}});
  group.addEventListener('pointerleave',e=>{if(!mobile.matches&&e.pointerType==='mouse'){hoverOpen=false;if(!group.contains(document.activeElement)||document.activeElement===trigger)setOpen(false);}});
  const refit=()=>{if(group.classList.contains('is-open')||nav.classList.contains('menu-open'))fitMenu();};
  window.addEventListener('resize',refit,{passive:true});
  window.addEventListener('scroll',refit,{passive:true});
  nav.querySelector('.nav-toggle')?.addEventListener('click',fitMenu);
  group.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();setOpen(false);trigger.focus();}else if(e.key==='ArrowDown'&&(e.target===trigger||e.target===overview)){e.preventDefault();setOpen(true);group.querySelector('.solution-nav-item')?.focus();}});
  group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))setOpen(false);});
  document.addEventListener('click',e=>{if(!group.contains(e.target))setOpen(false);});
  nav.querySelector('.nav-toggle')?.addEventListener('click',()=>{if(!nav.classList.contains('menu-open'))setOpen(false);});
  mobile.addEventListener('change',()=>setOpen(false));
 });
 const solutions=[['AI Agents','ai-agents'],['Automation','automation'],['Systems','systems']];
 document.querySelectorAll('a[href="/solutions"]').forEach(a=>{const match=solutions.find(([name])=>a.textContent.trim()===name);if(match)a.href='/solutions/'+match[1];});
})();
