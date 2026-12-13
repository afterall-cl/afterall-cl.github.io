document.querySelectorAll('.nav-toggle').forEach(b=>b.addEventListener('click',()=>{const nav=b.closest('.site-nav');const open=nav.classList.toggle('menu-open');b.setAttribute('aria-expanded',String(open));}));document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{const nav=a.closest('.site-nav');nav.classList.remove('menu-open');nav.querySelector('.nav-toggle').setAttribute('aria-expanded','false');}));document.querySelectorAll('.hero-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const email=f.querySelector('input').value;location.href='mailto:ai@lowsignal.cl?subject='+encodeURIComponent('Demo Afterall')+'&body='+encodeURIComponent('Hola, quiero agendar una demo de Afterall. Mi correo de trabajo es '+email+'.');}));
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
