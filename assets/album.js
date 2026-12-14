// Three photographs from the same film share a single five-second timer.
function makeAlbum(){
  const root=$('#films'), deck=$('#prints'), lightbox=$('#films .lightbox'), play=$('#playPrint');
  const pin=$('#holdPrint');
  const captions=english?[
    ['A little too hot','Link cable'],
    ['Following a scent','Leaving the pack'],
    ['The copy','The first run'],
    ['Patient zero','The elevator!'],
    ['Exhibit A','Tea break'],
    ['Game over','One more try']
  ]:[
    ['Жарковато…','По проводу'],
    ['На запах','Вне стаи'],
    ['Копия','Первый запуск'],
    ['Нулевой пациент','К лифту!'],
    ['Улика № 1','Чайная пауза'],
    ['Минус телефон','Ещё разок!']
  ];
  let selected=-1,visible=false,paused=reduced.matches,timer=0,loaded=false;
  const photos=[],tabs=[],lights=[],turn=[];
  // The particles stay mostly in the margins, away from faces and captions.
  // Use repeatable positions without consuming the intro's shuffle sequence.
  function addAtmosphere(light,i){
    light.classList.add(['embers','snow','fireflies','spores','rain','pixels'][i]);
    for(let n=0;n<26;n++){
      const mote=document.createElement('i');
      const edge=1+(n*37%137)/10;
      const x=n<20?(n%2?edge:100-edge):15+(n-20)*13;
      const y=n<20?19+n*17%51:18+n*11%9;
      mote.style.cssText='left:'+x+'%;top:'+y+'%;--size:'+(2+n*13%5)+';'+
        '--delay:'+(-.43*n)+'s;--pace:'+(0.76+(n*7%12)*.05)+';--sway:'+(n*13%9-4)+'vw';
      light.append(mote);
    }
  }
  const file=(i,j)=>'assets/album/'+code(i)+'-'+j+'.webp';
  for(let i=0;i<films.length;i++){
    const light=document.createElement('div');
    light.className='light';
    const glow=document.createElement('video');
    glow.muted=true;
    glow.playsInline=true;
    glow.loop=true;
    glow.preload='none';
    glow.addEventListener('playing',()=>glow.classList.add('ready'),{once:true});
    light.append(glow);
    lightbox.append(light);
    lights.push(glow);
    const group=document.createElement('span');
    group.dataset.layout=code(i);
    group.className='triptych';
    group.hidden=true;
    group.innerHTML=[captions[i][0],nameOf(i),captions[i][1]].map((s,k)=>
      `<span class="print p${k}"><img width="960" height="720" alt="" decoding="async" draggable="false"><span>${s}</span>
        ${k===1?'<svg class="ink"><use href="#inkPlay"/></svg><time>'+films[i].duration+'</time>':''}</span>`).join('');
    group.setAttribute('aria-hidden','true');
    deck.append(group);
    photos.push(group);
    const tab=makeButton('#shelf','cover',watchLabel(i,false),
      '<span><img alt="" decoding="async" fetchpriority="low" data-thumb="'+file(i,1)+'"><time>'+films[i].duration+'</time></span><b>'+nameOf(i)+'</b>',()=>i===selected?watch():select(i,true));
    tabs.push(tab);
  }
  function hydrate(){
    if(loaded||selected<0)return;
    loaded=true;
    prepare(selected);
    for(const img of root.querySelectorAll('[data-thumb]'))img.src=img.dataset.thumb;
    deck.hidden=false;
  }
  function prepare(i){
    if(!loaded)return;
    const group=photos[i];
    if(group.dataset.ready)return;
    group.dataset.ready='true';
    lights[i].parentElement.style.backgroundImage='url("assets/album/'+code(i)+'-light.webp")';
    group.querySelectorAll('img').forEach((img,j)=>{
      img.src=file(i,j);
      img.decode().catch(()=>{});
    });
  }
  function schedule(){
    clearTimeout(timer);
    const active=visible&&!document.documentElement.classList.contains('starting')&&!paused&&!document.hidden&&!$('dialog[open]')&&!$('#home').hidden;
    root.classList.toggle('running',active);
    // Decode just one tiny silent loop. The still underneath also works
    // with autoplay disabled, reduced motion or a slow first frame.
    lights.forEach((glow,i)=>{
      if(!active||reduced.matches||i!==selected){
        if(!glow.paused)glow.pause();
        return;
      }
      if(!glow.nextElementSibling)addAtmosphere(glow.parentElement,i);
      if(!glow.hasAttribute('src'))glow.src='assets/album/'+code(i)+'-glow.mp4';
      if(glow.paused)glow.play().catch(()=>{});
    });
    if(active)timer=setTimeout(()=>select((selected+1)%films.length),5000);
  }
  function select(index,manual=false){
    const previous=selected;
    selected=(index+films.length)%films.length;
    prepare(selected);
    if(previous!==selected){
      const backwards=(previous-selected+films.length)%films.length===1;
      const incoming=photos[selected];
      // Keep references to this turn only. getAnimations() forces a style
      // update and used to run once for each album on every selection.
      for(const animation of turn)animation.cancel();
      turn.length=0;
      for(const group of photos)group.hidden=group!==incoming;
      if(previous>=0&&!reduced.matches&&visible&&!$('#home').hidden){
        const old=photos[previous];
        old.hidden=false;
        old.style.zIndex=0;
        incoming.style.zIndex=1;
        const sign=backwards?-1:1;
        // Keep the new image over an opaque outgoing print. Switch only
        // after it covers the old photo so the dark backdrop never flashes.
        turn.push(...[...incoming.children].map((el,k)=>el.animate([
          {opacity:0,translate:(sign*3)+'% 1.8%',rotate:(sign*1.1)+'deg'},
          {opacity:1,translate:'0 0',rotate:'0deg'}
        ],{delay:[0,40,80][k],duration:415,easing:'cubic-bezier(.2,.72,.24,1)',fill:'backwards'})));
        const hide=old.animate([{opacity:1},{opacity:1,offset:.49},{opacity:0}],
          {duration:485,easing:'linear',fill:'both'});
        turn.push(hide);
        hide.onfinish=()=>{
          if(selected!==previous)old.hidden=true;
          hide.cancel();
        };
      }
      root.dataset.film=code(selected);
      lights.forEach((glow,i)=>glow.parentElement.classList.toggle('illuminated',i===selected));
      tabs.forEach((tab,i)=>{
        tab.setAttribute('aria-pressed',String(i===selected));
        tab.setAttribute('aria-label',watchLabel(i,i===selected));
      });
      play.setAttribute('aria-label',watchLabel(selected)+', '+films[selected].duration);
      play.title=watchLabel(selected)+' · '+films[selected].duration;
      if(manual)$('#announcer').textContent=nameOf(selected);
    }
    if(visible&&!paused)prepare((selected+1)%films.length);
    schedule();
  }
  function watch(){showFilm(selected)}
  function setPaused(state){
    paused=state;
    pin.setAttribute('aria-pressed',String(paused));
    pin.title=english?(paused?'Resume slideshow':'Pause slideshow'):(paused?'Продолжить показ':'Остановить показ');
    pin.setAttribute('aria-label',pin.title);
    pin.querySelector('use').setAttribute('href',paused?'#play':'#pause');
    schedule();
  }
  pin.onclick=()=>setPaused(!paused);
  reduced.addEventListener('change',()=>setPaused(reduced.matches));
  $('#older').onclick=()=>select(selected-1,true);
  $('#newer').onclick=()=>select(selected+1,true);
  $('#films .making').onclick=()=>openProcess(selected);
  play.onclick=event=>{if(!swiped||event.detail===0)watch()};
  let contact=null,swiped=false;
  root.addEventListener('pointerdown',e=>{swiped=false;contact=e.isPrimary?[e.clientX,e.clientY]:null});
  root.addEventListener('pointerup',e=>{
    if(!contact||!e.isPrimary)return;
    const dx=e.clientX-contact[0],dy=e.clientY-contact[1];
    contact=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){
      swiped=true;select(selected+(dx<0?1:-1),true);
    }
  });
  root.addEventListener('pointercancel',()=>contact=null);
  window.addEventListener('keydown',e=>{
    if(!visible||document.documentElement.classList.contains('starting')||$('dialog[open]')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();select(selected+(e.key==='ArrowRight'?1:-1),true);
    }else if(e.key===' '&&(document.activeElement===document.body||document.activeElement===root)){e.preventDefault();watch()}
  });
  // Match the opening skit before the album reaches the viewport. Once the
  // user scrolls down, the album has its own selection and five-second clock.
  const intro=$('#intro');
  let atIntro=false;
  function followIntro(){
    const film=Number(intro.dataset.film)-1;
    if(atIntro&&!visible&&!paused&&!document.hidden&&!$('#home').hidden&&
       film>=0&&film<films.length&&film!==selected)select(film);
  }
  new IntersectionObserver(([entry])=>{
    atIntro=entry.isIntersecting;
    if(atIntro)followIntro();
  }).observe(intro.querySelector('header'));
  new MutationObserver(followIntro).observe(intro,{attributes:true,attributeFilter:['data-film']});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting&&entry.intersectionRatio>=.55;
    if(visible)hydrate();
    if(visible&&!paused)prepare((selected+1)%films.length);
    schedule();
  },{threshold:[0,.55]}).observe(root);
  document.addEventListener('virallab-ready',()=>{
    if(!$('#home').hidden)hydrate();
    schedule();
  },{once:true});
  window.addEventListener('hashchange',()=>{if(!$('#home').hidden)hydrate()});
  document.addEventListener('visibilitychange',()=>{followIntro();schedule()});
  const observeDialogs=new MutationObserver(schedule);
  document.querySelectorAll('dialog').forEach(dialog=>observeDialogs.observe(dialog,{attributes:true,attributeFilter:['open']}));
  const start=Number(new URLSearchParams(location.search).get('film'))-1;
  select(Number.isInteger(start)&&start>=0&&start<films.length?start:0);
  deck.hidden=true;
  if(location.hash==='#films')hydrate();
  setPaused(paused);
  return {select,get index(){return selected}};
}
