(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const timeline = document.querySelector('.timeline');
  const route = document.querySelector('#route');
  const heart = document.querySelector('.timeline-heart');
  const items = [...timeline.querySelectorAll('li')];
  const finale=document.querySelector(".party-zone");
  let length = 0, progress = 0, frame = 0;
  // Same alternating Bézier bends as the Andrey & Veronika program.
  function layout() {
    const w=timeline.clientWidth;
    if (!w) return;
    let x=w/2, y=0, d='M'+x+' 0';
    items.forEach((item,i)=>{
      const nextX=w*(i%2?.18:.82);
      const nextY=item.offsetTop+item.offsetHeight/2;
      const mid=(y+nextY)/2;
      d+=' C'+[x,mid,nextX,mid,nextX,nextY].join(' ');
      x=nextX; y=nextY;
    });
    route.setAttribute('d',d);
    length=route.getTotalLength();
    schedule();
  }
  function schedule() {
    if (!frame) frame=requestAnimationFrame(move);
  }
  function move(){
    frame=0;
    if (!length) return;
    const rect=timeline.getBoundingClientRect();
    const midpoint=innerHeight*.5;
    document.body.classList.toggle("middle",rect.top-timeline.clientWidth*.55<midpoint && finale.getBoundingClientRect().top>midpoint);
    if(reduced.matches) return;
    const target=Math.max(0,Math.min(1,(innerHeight*.62-rect.top)/(rect.height-items.at(-1).offsetHeight/2)));
    progress+=(target-progress)*.18;
    if (Math.abs(target-progress)*length>.3) schedule();
    else progress=target;
    const point=route.getPointAtLength(progress*length);
    heart.style.transform='translate3d('+point.x+'px,'+point.y+'px,0)';
    route.ownerSVGElement.style.clipPath='inset(0 0 '+Math.max(0,rect.height-point.y-2)+'px)';
  }
  new ResizeObserver(layout).observe(timeline);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  const elements=document.querySelectorAll('.wishes>p,.timeline li,.sheet p,.divider,.gifts,#disc,.artist,.controls,.happy,.sign');
  const reveal=new IntersectionObserver(entries=>{
    let n=0;
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      entry.target.style.setProperty('--delay',n++*.13+'s');
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px -7% 0px'});
  function prepare(){
    reveal.disconnect();
    elements.forEach(el=>{
      el.classList.add('reveal');
      if(reduced.matches) el.classList.add('visible');
      else if(!el.classList.contains('visible')) reveal.observe(el);
    });
    schedule();
  }
  reduced.addEventListener('change',prepare);
  prepare();
  const portrait=document.querySelector('.frame');
  for(const [x,y] of [[48,6],[89,29],[12,69],[72,83]]){
    const glint=document.createElement('i');
    glint.className='glint';
    glint.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+x/18+'s';
    portrait.append(glint);
  }
})();

