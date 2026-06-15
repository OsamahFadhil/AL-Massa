/* ===========================================================
   AL-MASSA — init: language, nav, reveals, links
   =========================================================== */
(function(){
  /* ---- language ---- */
  let lang='ar';
  try{ lang = localStorage.getItem('almassa_lang') || 'ar'; }catch(e){}
  applyLang(lang);
  document.getElementById('langbtn').addEventListener('click',()=>{
    lang = (window.__lang==='ar') ? 'en' : 'ar';
    applyLang(lang);
  });

  /* ---- nav scrolled state ---- */
  const nav=document.getElementById('nav');
  const onScroll=()=>nav.classList.toggle('scrolled', window.scrollY>40);
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* ---- reveal on scroll ---- */
  const io=new IntersectionObserver((ents)=>{
    ents.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
  },{threshold:0.16, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  /* ---- smooth anchor (account for fixed nav) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href');
      if(id.length<2) return;
      const t=document.querySelector(id);
      if(t){ e.preventDefault(); window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'}); }
    });
  });

  /* ---- wire contact links ---- */
  const waMsg = encodeURIComponent('مرحباً، أود الاستفسار عن الأجهزة المتوفرة لدى شركة يمان الماسة');
  const waURL = `https://wa.me/${CONTACT.wa}?text=${waMsg}`;
  const set=(id,href,attrs)=>{const el=document.getElementById(id);if(!el)return;if(href)el.href=href;if(attrs)Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));};
  ['wa-nav','c-wa','f-wa'].forEach(id=>set(id,waURL));
  ['soc-ig','c-ig','f-ig'].forEach(id=>set(id,CONTACT.ig));
  ['soc-fb','c-fb','f-fb','phones-more'].forEach(id=>set(id,CONTACT.fb));
  set('map-btn',CONTACT.maps);
  set('c-call',`tel:${CONTACT.tel2}`);

  /* ---- mobile menu ---- */
  const menubtn=document.getElementById('menubtn');
  const menu=document.getElementById('mobilemenu');
  if(menubtn&&menu){
    const closeMenu=()=>{menu.classList.remove('open');menubtn.classList.remove('open');};
    menubtn.addEventListener('click',()=>{menu.classList.toggle('open');menubtn.classList.toggle('open');});
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
    document.addEventListener('click',e=>{
      if(!menu.contains(e.target)&&!menubtn.contains(e.target)) closeMenu();
    });
  }

  /* ---- preview-only: cards & part CTA open a WhatsApp inquiry ---- */
  const askURL=(model)=>`https://wa.me/${CONTACT.wa}?text=`+encodeURIComponent(
    (window.__lang==='en'
      ? 'Hello, I would like to ask about: '
      : 'مرحباً، أود الاستفسار عن: ')+(model||''));
  document.querySelectorAll('#phones .pcard').forEach(card=>{
    card.style.cursor='pointer';
    card.addEventListener('click',()=>{
      const name=(card.querySelector('.pbody b')||{}).textContent||'';
      window.open(askURL(name),'_blank','noopener');
    });
  });
  document.querySelectorAll('.js-wa-cta').forEach(a=>{
    a.addEventListener('click',e=>{e.preventDefault();window.open(askURL(),'_blank','noopener');});
  });
})();
