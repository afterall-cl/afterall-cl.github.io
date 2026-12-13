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

/* Shared Solutions submenu and direct footer links. */
(()=>{
 const solutions=[['AI Agents','ai-agents','Atención, ventas y soporte 24/7.'],['Automation','automation','Facturas, reportes e inventario sin trabajo manual.'],['Systems','systems','Software a medida y productos SaaS.']];
 const current=location.pathname.replace(/\.html$/,'').replace(/\/$/,'');
 document.querySelectorAll('.site-nav .nav-links').forEach(links=>{
  const overview=links.querySelector('a[href="/solutions"]');if(!overview)return;
  const group=document.createElement('div');group.className='solution-nav-group';
  overview.before(group);group.append(overview);
  const trigger=document.createElement('button');trigger.type='button';trigger.className='solution-nav-trigger';trigger.setAttribute('aria-label','Ver soluciones');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','solution-nav-menu');trigger.innerHTML='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const menu=document.createElement('div');menu.className='solution-nav-menu';menu.id='solution-nav-menu';const panel=document.createElement('div');panel.className='solution-nav-panel';
  solutions.forEach(([name,slug,description])=>{const a=document.createElement('a');a.href='/solutions/'+slug;if(current===a.getAttribute('href'))a.setAttribute('aria-current','page');const title=document.createElement('strong');title.textContent=name;const sub=document.createElement('span');sub.textContent=description;a.append(title,sub);panel.append(a);});
  menu.append(panel);group.append(trigger,menu);
  const setOpen=open=>{group.classList.toggle('is-open',open);trigger.setAttribute('aria-expanded',String(open));};
  trigger.addEventListener('click',()=>setOpen(!group.classList.contains('is-open')));
  group.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);trigger.focus();}});
  document.addEventListener('click',e=>{if(!group.contains(e.target))setOpen(false);});
  group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))setOpen(false);});
 });
 document.querySelectorAll('a[href="/solutions"]').forEach(a=>{const match=solutions.find(([name])=>a.textContent.trim()===name);if(match)a.href='/solutions/'+match[1];});
})();
