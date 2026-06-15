/* ===========================================================
   AL-MASSA — scroll-driven hardware teardown (exploded view)
   =========================================================== */
(function(){
  const track  = document.getElementById('teardown');
  const stage  = document.getElementById('tdstage');
  const phone  = document.getElementById('tdphone');
  const scene  = document.querySelector('.td-scene');
  const layers = [...document.querySelectorAll('#tdphone .td-layer')];
  const items  = [...document.querySelectorAll('#tdlegend .lg-item')];
  const cta    = document.getElementById('tdcta');
  if(!track||!phone) return;

  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const seg=(p,a,b)=>clamp((p-a)/(b-a),0,1);
  const smooth=t=>t*t*(3-2*t);
  const mix=(a,b,t)=>a+(b-a)*t;
  const GAP=52;                          // z-separation per layer

  // sort layers by data-i so index 0 (back) .. 5 (front)
  layers.sort((a,b)=>(+a.dataset.i)-(+b.dataset.i));

  let progress=0;
  function readProgress(){
    const r=track.getBoundingClientRect();
    const span=r.height-window.innerHeight;
    progress = span>0 ? clamp(-r.top/span,0,1) : 0;
  }

  function render(now){
    const p=progress;

    /* heading fades as we tilt in */
    stage.style.setProperty('--tdHeadO',(1-seg(p,0.04,0.16)).toFixed(3));
    stage.style.setProperty('--tdHeadY',(-seg(p,0.04,0.16)*36).toFixed(1)+'px');
    stage.style.setProperty('--tdGlow', mix(0,0.9,seg(p,0.05,0.4)).toFixed(3));

    /* tilt into isometric */
    const tilt=smooth(seg(p,0.04,0.2));
    const rx=mix(0,56,tilt);
    let   rz=mix(0,-26,tilt);

    /* separation + recenter (layers drift up under the tilt) */
    const sep=smooth(seg(p,0.18,0.72));
    const fit=clamp(Math.min(window.innerWidth/560, window.innerHeight/880),0.5,1);
    scene.style.transform=`translateY(${(105*sep*fit).toFixed(1)}px) scale(${fit})`;

    /* float + settle wobble */
    const alive=seg(p,0.2,0.3);
    rz += Math.sin(now/2200)*2.2*alive;
    const floatZ=Math.sin(now/1100)*6*alive;

    phone.style.transform=`rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

    layers.forEach((el,i)=>{
      const z = i*GAP*sep + (i*floatZ*0.12);
      el.style.transform=`translateZ(${z.toFixed(1)}px)`;
    });

    /* legend reveal + active sweep */
    const cur=clamp(Math.floor((p-0.28)/0.072),0,5);
    items.forEach((el,k)=>{
      el.classList.toggle('in', p>(0.24+k*0.04) && p<0.97);
      el.classList.toggle('active', k===cur && p>0.3 && p<0.9);
    });

    cta.classList.toggle('in', p>0.82);

    requestAnimationFrame(render);
  }

  let ticking=false;
  window.addEventListener('scroll',()=>{ if(!ticking){ticking=true;requestAnimationFrame(()=>{readProgress();ticking=false;});} },{passive:true});
  window.addEventListener('resize',readProgress);
  readProgress();
  requestAnimationFrame(render);
})();
