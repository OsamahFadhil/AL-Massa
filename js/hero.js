/* ===========================================================
   AL-MASSA — scroll-driven iPhone 17 reveal
   =========================================================== */
(function(){
  const track   = document.getElementById('home');
  const stage   = document.getElementById('stage');
  const phone   = document.getElementById('phone');
  const intro   = document.getElementById('intro');
  const cue     = document.getElementById('cue');
  const diamond = document.getElementById('diamond');
  const features= document.querySelectorAll('#features .feat');
  const stagecta= document.getElementById('stagecta');
  if(!track||!phone) return;

  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const seg=(p,a,b)=>clamp((p-a)/(b-a),0,1);
  const smooth=t=>t*t*(3-2*t);
  const mix=(a,b,t)=>a+(b-a)*t;

  let progress=0;
  function readProgress(){
    const r=track.getBoundingClientRect();
    const span=r.height-window.innerHeight;
    progress = span>0 ? clamp(-r.top/span,0,1) : 0;
  }

  function render(now){
    const p=progress;
    const vh=window.innerHeight;
    const vw=window.innerWidth;
    /* fit phone to any viewport so it never overflows */
    const fit=clamp(Math.min(vw/430, vh/780),0.5,1);

    /* ---- intro brand title ---- */
    const introFade=seg(p,0.02,0.13);
    stage.style.setProperty('--introO', (1-introFade).toFixed(3));
    stage.style.setProperty('--introY', (-introFade*40).toFixed(1)+'px');
    stage.style.setProperty('--cueO', (1-seg(p,0.02,0.1)).toFixed(3));

    /* ---- phone entrance (fly in + rotate) ---- */
    const e=smooth(seg(p,0.02,0.24));
    const tx=mix(vh*0.10, 0, e);
    let   ty=mix(vh*0.62, 0, e);
    const scE=mix(0.50,0.66,e);
    let   ry=mix(44,16,e);
    let   rx=mix(16,7,e);
    const pOpac=seg(p,0.02,0.12);

    /* ---- rotate to face + grow ---- */
    const f=smooth(seg(p,0.24,0.44));
    ry=mix(ry,0,f); rx=mix(rx,0,f);
    const sc=mix(scE,1.0,f);

    /* ---- power on ---- */
    const g=smooth(seg(p,0.44,0.58));
    stage.style.setProperty('--offO',(1-g).toFixed(3));
    stage.style.setProperty('--bloomO',(Math.sin(g*Math.PI)*0.9).toFixed(3));
    stage.style.setProperty('--uiO', smooth(seg(p,0.48,0.66)).toFixed(3));

    /* ---- float once alive ---- */
    const alive=seg(p,0.5,0.6);
    const floatY=Math.sin(now/950)*7*alive;
    const wob=Math.sin(now/1900)*2.2*alive;

    /* ---- ambient ---- */
    stage.style.setProperty('--glowO',(mix(0.0,0.5,e)).toFixed(3));
    stage.style.setProperty('--glow',(mix(0.45,1.0,f)).toFixed(3));
    stage.style.setProperty('--dmO',(mix(0,0.45,e)).toFixed(3));
    stage.style.setProperty('--dmR',(p*40 + now/240%360).toFixed(1)+'deg');

    phone.style.opacity=pOpac.toFixed(3);
    phone.style.transform=
      `translate(${tx.toFixed(1)}px, ${(ty+floatY).toFixed(1)}px) `+
      `scale(${(sc*fit).toFixed(3)}) rotateX(${rx.toFixed(2)}deg) rotateY(${(ry+wob).toFixed(2)}deg)`;

    /* ---- side callouts + cta ---- */
    features.forEach((el,i)=>{
      const on=p>(0.6+i*0.045);
      el.classList.toggle('in',on);
    });
    stagecta.classList.toggle('in', p>0.84);

    requestAnimationFrame(render);
  }

  let ticking=false;
  function onScroll(){ if(!ticking){ticking=true;requestAnimationFrame(()=>{readProgress();ticking=false;});} }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',readProgress);
  readProgress();
  requestAnimationFrame(render);
})();
