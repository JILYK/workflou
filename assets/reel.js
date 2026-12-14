// The visible film is the clock. Pausing, buffering and switching tabs leave
// both the props and the talking faces exactly where playback stopped.
function makeReel(){
  const videos=[...document.querySelectorAll('.footage video')];
  const opening=window.firstReel;
  if(opening){
    videos[0].replaceWith(opening.clip);
    videos[0]=opening.clip;
    delete window.firstReel;
  }
  const labels=english?englishLabels:[
    'Сатоси и рыцарь пробуют передать шапку по кабелю между двумя Game Boy. Шапка возвращается.',
    'Витя пробует фарш, пока повар проверяет, хватает ли соли.',
    'Разработчики пробуют запустить копию игры на приставке.',
    'Саша бежит за Леной и пытается предупредить её об опасности.',
    'Художники рисуют черепашек и смеются над именем Сплинтера. Герои оживают.',
    'Сын просит мамин телефон взамен разбитого. Мама сама начинает играть.'
  ];
  const shuffle=list=>{
    for(let i=list.length-1;i>0;i--){
      const k=Math.floor(Math.random()*(i+1));
      [list[k],list[i]]=[list[i],list[k]];
    }
    return list;
  };
  let order=[],queue=[],slot=0,scene,part,view='off',visible=true;
  let initialized=false,paused=reduced.matches,frame=0,last=-1,posterTime=0;
  let posterPaused=reduced.matches,repeatCuts=[],nextPaint=0;
  // The cast has one eight-second performance. Background cuts follow that
  // clock, so a short shot or an entrance never compresses a gesture.
  const sceneSeconds=8,shotsPerScene=3;
  let elapsed=0,mediaStart=0;
  const sceneTime=()=>Math.min(sceneSeconds,Math.max(0,elapsed+videos[slot].currentTime-mediaStart));
  let settling=false;
  const interval=1000/60;
  const introRoute=location.hash!=='#films'&&!/^#0[1-6]$/.test(location.hash);
  let firstSource=null;
  function showIntro(){
    if(!firstSource||view!=='intro'||!visible)return;
    const src=firstSource;
    firstSource=null;
    load(videos[slot],src);
  }
  const lastShot=()=>part===shotsPerScene-1;
  const timeline=()=>repeating&&lastShot()?repeatCuts[0]:queue[0];
  let previousFirst=-1;
  try {previousFirst=Number(localStorage.getItem('wf:first')??-1)} catch{}
  const lastCuts=[];
  let repeating=false;
  function repeat(on){
    repeating=on;
    if(!on)repeatCuts=[];
    if(scene!=null)preload();
    $('#repeat').setAttribute('aria-pressed',String(on));
    $('#repeat').title=tr(on?'Вернуться к смене выпусков':'Повторять сценку');
  }
  function generate(){
    if(!order.length){
      order=shuffle(films.map((_,i)=>i));
      if(opening&&scene==null&&!queue.length){
        order.splice(order.indexOf(opening.film),1);
        order.unshift(opening.film);
      }else if(order[0]===(queue.at(-1)?.index??scene??previousFirst))order.push(order.shift());
    }
    queue.push(...sequence(order.shift()));
  }
  function sequence(index){
    const shots=shuffle([0,1,2]);
    if(opening&&scene==null&&!queue.length){
      shots.splice(shots.indexOf(opening.shot),1);
      shots.unshift(opening.shot);
    }else if(shots[0]===lastCuts[index])shots.push(shots.shift());
    lastCuts[index]=shots.at(-1);
    return shots.map((shot,position)=>({index,position,src:'assets/reel/'+code(index)+'-'+shot+'.mp4'}));
  }
  const enabled=()=>initialized&&!settling&&view!=='off'&&visible&&!(view==='poster'?posterPaused:paused)&&!document.hidden&&!$('dialog[open]');
  function paint(now){
    const time=view==='poster'?posterTime%sceneSeconds:sceneTime();
    const canvas=view==='poster'?$('#posterStage'):$('#action');
    canvas.dataset.beat=time.toFixed(2);
    if(!sceneChange.performing)stage.draw(canvas,view==='poster'?current:scene,time);
    last=now;
  }
  function tick(now){
    if(!enabled())return;
    if(now>=nextPaint-.8){
      // Buffering leaves the video clock still. Reuse its last pose instead
      // of redrawing the same frame and competing with the decoder.
      if(view==='intro'&&videos[slot].readyState<3&&last>=0&&!videos[slot].ended){
        frame=requestAnimationFrame(tick);
        return;
      }
      if(view==='intro'){
        const active=videos[slot];
        // A late download may delay a dissolve, never speed up the actors.
        const cutAt=sceneSeconds*(part+1)/shotsPerScene;
        if(!active.seeking&&active.readyState>=2&&sceneTime()>=cutAt&&
          videos.some(v=>v.getAttribute('src')===timeline()?.src&&v.readyState>=2&&!v.seeking)){
          advance();return;
        }
      }else if(!sceneChange.performing&&last>=0)posterTime+=Math.max(0,(now-last)/1000);
      paint(now);
      nextPaint+=interval;
      if(nextPaint<=now)nextPaint=now+interval;
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    showIntro();
    const on=enabled();
    videos.forEach((v,j)=>{
      if(on&&view==='intro'&&j===slot){
        if(v.paused)v.play().catch(err=>{
          if(err.name==='NotAllowedError'){paused=true;sync()}
        });
      }else if(!v.paused&&(!on||view!=='intro'||!v.classList.contains('retiring')))v.pause();
    });
    $('#toggle').setAttribute('aria-label',tr(paused?'Продолжить':'Пауза'));
    $('#toggle use').setAttribute('href',paused?'#play':'#pause');
    $('#freeze').setAttribute('aria-label',tr(posterPaused?'Оживить афишу':'Приостановить афишу'));
    $('#freeze use').setAttribute('href',posterPaused?'#play':'#pause');
    last=-1;
    if(initialized&&view!=='off'&&visible&&!document.hidden&&!$('dialog[open]'))paint(performance.now());
    if(on){
      preload();
      nextPaint=performance.now()+interval;
      frame=requestAnimationFrame(tick);
    }
  }
  function load(v,src){
    v.muted=true;
    if(v.getAttribute('src')!==src)v.src=src;
    // A file can start at a nonzero timestamp. Seeking an unplayed clip
    // discards its decoded frame without firing another loadeddata event.
    else if(v.ended||v.played.length&&v.currentTime>.05)v.currentTime=0;
  }
  // Don't split a slow connection between three movies on first paint.
  // First build up the live clip, then the next cut, then the optional skip.
  function buffered(v){
    if(v.error)return true;
    if(v.readyState<2||!v.buffered.length)return false;
    const end=v.buffered.end(v.buffered.length-1);
    return end>=v.duration-.12 || end-v.currentTime>1.8;
  }
  function preload(){
    if(!queue.length||!initialized||paused||view!=='intro'||!visible||document.hidden||$('dialog[open]'))return;
    if(repeating&&lastShot()&&!repeatCuts.length)repeatCuts=sequence(scene);
    const auto=timeline();
    const skip=queue.find(cut=>cut.position===0);
    stage.prepare(skip.index);
    const active=videos[slot];
    if(!buffered(active)&&!(active.duration-active.currentTime<1.6))return;
    const available=videos.filter(v=>v!==active&&!v.classList.contains('retiring'));
    const secondary=auto===skip?queue[1]:skip;
    // Keep an already decoded skip target if the other slot is still fading.
    for(const cut of [auto,secondary]){
      if(!available.length)break;
      let v=available.find(v=>v.getAttribute('src')===cut.src);
      if(!v){
        v=available.find(v=>v.getAttribute('src')!==secondary.src);
        if(!v)return;
      }
      if(!v.seeking)load(v,cut.src);
      available.splice(available.indexOf(v),1);
      if(!buffered(v))break;
    }
  }
  function advance(skip=false,first=false){
    if(!first)sceneChange.clear();
    while(skip&&queue[0]?.position>0)queue.shift();
    if(!skip&&repeating&&lastShot()){
      queue.unshift(...(repeatCuts.length?repeatCuts:sequence(scene)));
      repeatCuts=[];
    }
    while(queue.length<shotsPerScene+1)generate();
    const cut=queue.shift(),old=videos[slot];
    const carry=cut.position===0?0:sceneTime();
    if(!first){
      const cached=videos.findIndex((v,j)=>j!==slot&&v.getAttribute('src')===cut.src);
      slot=cached>=0?cached:(slot+1)%videos.length;
    }
    const active=videos[slot];
    if(first&&!introRoute)firstSource=cut.src;
    else load(active,cut.src);
    const changing=scene!==cut.index;
    if(!first&&visible&&view==='intro'){
      sceneChange.start($('#intro'),{source:old,next:active,soft:!changing,
        release:()=>{if(videos[slot]!==old){old.pause();queueMicrotask(preload)}}});
    }
    // Account for videos whose first decoded timestamp isn't zero. Only the
    // opening transition has a lead-in. Never divide by the clip duration.
    mediaStart=active.currentTime;
    elapsed=changing&&sceneChange.performing&&!paused ? -.56 : carry;
    scene=cut.index;part=cut.position;
    active.classList.add('show');
    if(!first)old.classList.remove('show');
    if(!part){
      $('#intro').dataset.film=code(scene);
      $('#now b').textContent=nameOf(scene);
      $('#now').setAttribute('aria-label',watchLabel(scene));
      $('#action').setAttribute('aria-label',labels[scene]);
      $('#intro').style.setProperty('--tone',films[scene].dark?'#5576a7':films[scene].color);
      if(changing&&!first&&!reduced.matches&&view==='intro')
        $('#now b').animate([{opacity:0,translate:'0 .35em'},{opacity:1,translate:'0 0'}],{duration:210,delay:490,fill:'backwards',easing:'ease-out'});
    }
    sync();
  }
  videos.forEach(v=>{
    v.addEventListener('canplay',preload);
    v.addEventListener('progress',preload);
    v.onended=()=>{if(v===videos[slot]&&view==='intro')advance()};
  });
  $('#now').onclick=()=>showFilm(scene);
  $('#repeat').onclick=()=>repeat(!repeating);
  $('#skipScene').onclick=()=>{repeat(false);advance(true)};
  $('#toggle').onclick=()=>{paused=!paused;sync()};
  $('#freeze').onclick=()=>{posterPaused=!posterPaused;sync()};
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('resize',()=>{if(initialized&&visible&&view!=='off')paint(performance.now())});
  reduced.addEventListener('change',()=>{paused=posterPaused=reduced.matches;sync()});
  const modal=new MutationObserver(sync);
  document.querySelectorAll('dialog').forEach(el=>modal.observe(el,{attributes:true,attributeFilter:['open']}));
  const observer=new IntersectionObserver(([entry])=>{
    const next=entry.intersectionRatio>=.48;
    if(visible===next)return;
    visible=next;
    sync();
  },{threshold:[.48]});
  advance(false,true);
  if(introRoute&&!reduced.matches&&!document.hidden)stage.warm();
  try{localStorage.setItem('wf:first',String(scene))}catch{}
  function begin(){
    initialized=true;
    // Show the complete first pose while Chrome composites the cold layers.
    // Wait for a few regular refreshes before starting the media clock.
    settling=enabled()&&view==='intro';
    sync();
    const reveal=()=>{
      window.openingScreen?.finish();
      settling=false;
      sync();
    };
    if(!settling){reveal();return}
    const began=performance.now();
    let previous=began,good=0;
    function ready(now){
      good=now-previous<34&&videos[slot].readyState>=2 ? good+1 : 0;
      previous=now;
      if(good<4&&now-began<220&&view==='intro'&&!paused){
        requestAnimationFrame(ready);return;
      }
      reveal();
    }
    requestAnimationFrame(ready);
  }
  // Preload the page, not the full-length films. An unplayed video may
  // never reach canplay on mobile data saver, so keep a still as a fallback.
  async function prepareOpening(){
    const splash=window.openingScreen;
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const active=videos[slot];
    const intro=view==='intro'&&location.hash!=='#films';
    const poster='assets/stills/'+code(scene)+'.webp';
    const waitForVideo=v=>new Promise(resolve=>{
      if(v.readyState>=3||v.error)return resolve();
      function done(){
        v.removeEventListener('canplay',done);
        v.removeEventListener('error',done);
        resolve();
      }
      v.addEventListener('canplay',done);
      v.addEventListener('error',done);
    });
    const showStill=()=>{
      if(active.readyState<2&&active===videos[slot])active.poster=poster;
    };
    const stillTimer=intro?setTimeout(showStill,2200):0;
    const text=english?'ViralLab':'ViralLab Шапка';
    const styles=['900 50px unbounded','700 72px oswald','700 22px onest'];
    if(location.hash==='#films')styles.push('650 28px note');
    const fonts=styles.map(style=>document.fonts.load(style,text));
    const photos=Array.from(document.querySelectorAll('img[src]'));
    if(location.hash==='#films')for(const file of ['tape.png','paper.jpg']){
      const texture=new Image();
      texture.src='assets/album/'+file;
      photos.push(texture);
    }
    const resources=[stage.ready,...fonts,...photos.map(image=>image.decode())];
    // Count each decode once, with extra weight for the initial video.
    let progress=20;
    splash?.advance(progress);
    const part=(promise,weight)=>promise.finally(()=>{
      progress+=weight;
      splash?.advance(Math.min(95,progress));
    });
    const steps=resources.map(resource=>part(resource,(intro?56:75)/resources.length));
    if(intro)steps.push(part(waitForVideo(active),19));
    const settled=Promise.allSettled(steps).then(()=>document.fonts.ready);
    const minimum=splash&&!reduced.matches?Math.max(0,535-(performance.now()-splash.started)):0;
    let timeout;
    const limit=new Promise(resolve=>{timeout=setTimeout(resolve,12000)});
    await Promise.all([Promise.race([settled,limit]),wait(minimum)]);
    clearTimeout(timeout);
    clearTimeout(stillTimer);
    if(intro)showStill();
    splash?.advance(96);
    if(active.poster){
      const clearStill=()=>active.removeAttribute('poster');
      if(active.readyState>=2)clearStill();
      else active.addEventListener('playing',clearStill,{once:true});
    }
    if(!stageComplete)stage.ready.then(()=>{if(initialized)sync()}).catch(()=>{});
  }
  let stageComplete=false;
  stage.ready.then(()=>{stageComplete=true},()=>{});
  // Let site.js render the requested route before choosing the assets to await.
  queueMicrotask(()=>prepareOpening().catch(()=>{}).then(begin));
  return mode=>{
    if(view===mode&&mode==='intro')return;
    view=mode;observer.disconnect();
    visible=view==='poster'||location.hash!=='#films';
    posterTime=0;
    stage.invalidate();
    if(view==='poster'){
      stage.prepare((current+1)%films.length);
      stage.prepare((current+films.length-1)%films.length);
    }
    if(view!=='off')observer.observe($(view==='poster'?'#billboard':'#intro'));
    sync();
  };
}
