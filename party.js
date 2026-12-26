(() => {
  const article = document.querySelector('article');
  const sound = document.querySelector('#sound');
  const cake = document.querySelector('#cake');
  const wish = document.querySelector('#wish');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let burst;
  const audio = new Audio('birthday.mp3');
  document.body.append(audio);
  const track=document.querySelector('#track');
  const disc=document.querySelector('#disc');
  const party=document.querySelector('.celebrate');
  function reset(){ audio.pause(); audio.currentTime=0; }
  function play(){audio.play().catch(()=>{update(); if(audio.error)document.querySelector('.artist').textContent='Браузер не смог открыть мелодию.'})}
  function update(){
    article.classList.toggle('playing',!audio.paused);
    sound.textContent=audio.paused?'▶':'Ⅱ';
    const label=audio.paused?'Включить мелодию':'Приостановить мелодию';
    for(const el of [sound,disc]) el.setAttribute('aria-label',label);
  }
  audio.onplay=audio.onpause=update;
  const formatTime=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  audio.ondurationchange=()=>{
    if(Number.isFinite(audio.duration)){
      track.max=audio.duration;
      document.querySelector('#duration').textContent=formatTime(audio.duration);
    }
  };
  audio.ontimeupdate=()=>{
    track.value=audio.currentTime;
    document.querySelector('#elapsed').textContent=formatTime(audio.currentTime);
  };
  track.oninput=()=>audio.currentTime=Number(track.value);
  document.querySelector('#restart').onclick=()=>{reset(); play()};
  document.querySelector('#forward').onclick=()=>audio.currentTime=Math.min(Number(track.max),audio.currentTime+5);
  disc.onclick=sound.onclick=()=>audio.paused?play():audio.pause();
  const observer=new IntersectionObserver(entries=>{
    if(entries[0].intersectionRatio>=.35 && !party.classList.contains('arrived')){
      party.classList.add('arrived');
      if(audio.ended)play();
      burst=setTimeout(confetti,600);
    }
  },{threshold:.35});
  observer.observe(party);
  function confetti() {
    if(reduce.matches)return;
    const rect=party.getBoundingClientRect();
    const y=Math.min(innerHeight*.88,rect.bottom);
    const colors=['#ffdc3a','#fff','#fd2182','#3af9ea','#a68cff','#9cff51'];
    for(let i=0;i<110;i++){
      const side=i%2?1:-1;
      const flake=document.createElement('i');
      flake.className='confetti';
      flake.style.left=(side===1?rect.left:rect.right)+'px';
      flake.style.top=y+'px';
      flake.style.background=colors[i%colors.length];
      document.body.append(flake);
      const distance=side*(Math.random()*1.7-.28)*rect.width;
      const height=(.3+Math.random()*.55)*Math.min(850,innerHeight);
      const fall=innerHeight-y+60;
      const frames=Array.from({length:31},(_,j)=>{
        const t=j/30;
        const dy=fall*t*t-4*height*t*(1-t);
        return {opacity:Math.min(1,5*(1-t)),transform:'translate('+distance*t+'px,'+dy+'px) rotate('+side*930*t+'deg) rotateY('+t*1350+'deg)'};
      });
      const flight=flake.animate(frames,{duration:1750+Math.random()*950,delay:Math.random()*160,fill:'backwards'});
      flight.onfinish=()=>flake.remove();
    }
  }
  document.querySelector('.open').addEventListener('click',()=>{
    play();
    party.classList.remove("arrived");
  });
  function light(on){
    article.classList.toggle('blown',!on);
    wish.textContent=on?'Задуть свечи':'Зажечь снова';
    cake.setAttribute('aria-label',wish.textContent);
  }
  cake.onclick=wish.onclick=()=>{
    const lit=article.classList.contains('blown');
    light(lit);
    if(!lit) {
      clearTimeout(burst);
      confetti();
      article.querySelector('.sign').scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
    }
  };
  document.querySelector('.open').addEventListener('click',()=>light(true));
})();











