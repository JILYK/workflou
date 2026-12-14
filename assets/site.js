const films = [
  {
    topic:'Покемоны', title:['Вторая','шапка'], widths:[490,418], duration:'1:09', color:'#869ffc', focus:'42%',
    note:'У Кэна две шапки. Как передать одну другу, если каждый играет на своём картридже? Я соединил две приставки проводом, а в финале вернулся к вопросу, откуда у Кэна взялась вторая шапка.'
  },
  {
    topic:'Токсоплазма', title:['Бургерная','Вити'], widths:[507,327], duration:'1:11', color:'#6ef9ca', focus:'51%',
    note:'У крысы, волка и владельца бургерной есть кое-что общее. Я чередую три истории и оставляю Витю напоследок. Самая важная улика всё это время была у него на кухне.'
  },
  {
    topic:'Nintendo', title:['Зельда на','Свитч 2'], widths:[507,452], duration:'1:11', color:'#c99ffb', focus:'37%',
    note:'Здесь два таймера. На одном идёт отсчёт до релиза игры в Нью-Йорке, на другом уже запущена её копия. Чтобы показать разницу во времени, я поставил в кадре рядом часы двух городов.'
  },
  {
    topic:'Кордицепс', title:['Лена,','быстрее!'], widths:[396,505], duration:'1:18', color:'#01263b', focus:'34%', dark:true,
    note:'Сначала слышно «Лена, быстрее! Я тебя догоняю!». Зритель видит погоню, а потом узнаёт, почему герой так отчаянно просит жену бежать. Последнюю сцену заканчивает щелчок замка.'
  },
  {
    topic:'Черепашки-ниндзя', title:['Шреддер','на кухне'], widths:[490,474], duration:'1:17', color:'#fc5945', focus:'28%',
    note:'Сначала на кухне достаётся тёрке. Затем действие переносится в 1983 год, к двум художникам за столом. Пока они рисуют первых черепах, в кадре появляется и будущий злодей.'
  },
  {
    topic:'Флэппи Бёрд', title:['Вторая','труба'], widths:[500,456], duration:'1:18', color:'#fec903', focus:'41%',
    note:'Сын разбивает телефон и тут же просит мамин. Посреди истории я даю послушать, как автор игры искал звук удара птицы о трубу. В финале телефон снова в кадре, только играет уже мама.'
  }
];
if(english)films.forEach((film,i)=>Object.assign(film,englishFilms[i]));
const $ = selector => document.querySelector(selector);
const code = i => String(i+1).padStart(2,'0');
const nameOf = i => films[i].title.join(' ');
const watchLabel = (i,watch=true)=>english?(watch?'Watch ':'Select ')+nameOf(i):(watch?'Смотреть':'Выбрать')+' фильм «'+nameOf(i)+'»';
const billboard=$('#billboard');
const cinema=$('#cinema');
const video=$('#cinema video');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=5;
let previous=-1;
let playing=5,processIndex=5;
const synopsis=english?englishSynopsis:[
  'Две приставки, один провод и шапка, которой никак не поделиться.',
  'Что общего у бесстрашной крысы, волка и хозяина бургерной?',
  'До релиза в Нью-Йорке ещё три часа. Кто уже играет на компьютере?',
  'Саша умоляет жену бежать быстрее. Ведь это он её догоняет.',
  'Как два художника придумали черепашек и при чём тут тёрка для сыра?',
  'Один телефон уже вдребезги. У мамы есть второй.'
];

function makeButton(parent, className, label, html, click) {
  const button=document.createElement('button');
  button.className=className;
  button.setAttribute('aria-label',label);
  button.innerHTML=html;
  button.addEventListener('click',click);
  $(parent).append(button);
  return button;
}

films.forEach((film,i)=>{
  const title=nameOf(i);
  const number=code(i);
  const still='<img data-src="assets/stills/'+number+'.webp" alt="" style="object-position:50% '+film.focus+'">';
  makeButton('#strip','tile',title,still+'<span>'+number+'</span><b>'+title+'</b>',()=>{
    if(current===i)showFilm(i);
    else selectFilm(i);
  });
});

function selectFilm(i) {
  const next=code((i+films.length)%films.length);
  if(location.hash!=='#'+next)location.hash=next;
}
function render(){
  const route=location.hash.slice(1);
  const poster=/^0[1-6]$/.test(route);
  const i=poster?Number(route)-1:current;
  const home=!poster;
  const rootEl=document.documentElement;
  const fromPoster=!billboard.hidden;
  if(poster&&fromPoster&&previous!==i){
    const steps=(i-previous+films.length)%films.length;
    sceneChange.start(billboard,{back:steps>films.length/2});
  }else if(!poster||!fromPoster)sceneChange.clear();
  $('#home').hidden=!home;
  billboard.hidden=!poster;
  if(!poster){
    previous=-1;
    rootEl.style.setProperty('--paper','#101017');
    rootEl.style.setProperty('--ink','#fff7e6');
    rootEl.style.setProperty('--contrast','#101017');
  }
  const film=films[i];
  document.querySelector('meta[name=theme-color]').content=home?'#101017':film.color;
  document.title=home?(english?'ViralLab · Animated shorts':'ViralLab · Короткие мультфильмы'):nameOf(i)+' · ViralLab';
  current=i;
  setView(poster?'poster':'intro');
  // The six full poster stills are only needed on the separate poster view.
  if(poster)for(const img of document.querySelectorAll('#strip img[data-src]')){
    img.src=img.dataset.src;
    img.removeAttribute('data-src');
  }
  if(!home||route!=='films')window.scrollTo(0,0);
  else $('#'+route).scrollIntoView();
  if(!poster||previous===i)return;
  previous=i;
  billboard.dataset.film=code(i);
  const root=document.documentElement;
  root.style.setProperty('--paper',film.color);
  root.style.setProperty('--ink',film.dark?'#fff5dc':'#100f11');
  root.style.setProperty('--contrast',film.dark?'#100f11':'#fff');
  $('#episode').textContent=code(i)+' / 06';
  $('#subject').textContent=film.topic;
  $('#billboard h1').setAttribute('aria-label',nameOf(i));
  $('#billboard h1').classList.toggle('long',[1,4].includes(i));
  $('#lineA').setAttribute('y',[1,4].includes(i)?136:156);
  ['#lineA','#lineB'].forEach((selector,k)=>{
    $(selector).textContent=film.title[k].toUpperCase();
    $(selector).setAttribute('textLength',film.widths[k]);
  });
  $('#length').textContent=film.duration;
  $('#watch').setAttribute('aria-label',watchLabel(i)+', '+film.duration);
  Array.from($('#strip').children).forEach((b,j)=>{
    b.setAttribute('aria-pressed',j===i);
    b.setAttribute('aria-label',watchLabel(j,j===i));
  });
}

// Both encodes keep the film's exact frame rate and original audio.
function useStreamCopy(){
  if(location.protocol==='file:')return false;
  const network=navigator.connection;
  if(network?.saveData)return true;
  if(network?.downlink>0)return network.downlink<8;
  // Browsers without the Network Information API can use the bytes actually
  // received during startup. Exclude cache hits and previously played films.
  const samples=performance.getEntriesByType('resource').filter(r=>
    r.transferSize>10000&&r.initiatorType!=='video'&&r.responseEnd>r.responseStart);
  if(!samples.length)return false;
  const ms=Math.max(...samples.map(r=>r.responseEnd))-Math.min(...samples.map(r=>r.responseStart));
  const bytes=samples.reduce((n,r)=>n+r.transferSize,0);
  return bytes>180000&&bytes*8/ms<8000;
}

function showFilm(n) {
  const opening=!cinema.open;
  resetPlayer();
  if(opening)sceneChange.clear();
  else sceneChange.movie(video);
  playing=(n+films.length)%films.length;
  const file=code(playing);
  $('.error').hidden=true;
  const title=nameOf(playing);
  $('#nowPlaying').textContent=file+'   /   '+title;
  video.setAttribute('aria-label',title);
  const still=$('#strip .tile:nth-child('+(playing+1)+') img');
  if(still?.naturalWidth)video.poster=still.currentSrc||still.src;
  else video.removeAttribute('poster');
  video.preload='auto';
  $('#direct').href='assets/films/'+file+'.mp4';
  video.src=useStreamCopy()?'assets/stream/'+file+'.mp4':$('#direct').href;
  $('#total').textContent=films[playing].duration;
  if(opening)cinema.showModal();
  if(opening&&!reduced.matches)launchPhone(file,title);
  else video.play().catch(updateMovieControls);
  updateMovieControls();
}
function openProcess(index=current){
  processIndex=index;
  $('#makingTitle').textContent=nameOf(index);
  $('#synopsis').textContent=synopsis[index];
  $('#making').textContent=films[index].note;
  $('#transcript').textContent=transcripts[index];
  const posterLink=$('#filmPoster');
  if(billboard.hidden){
    posterLink.href='#'+code(index);
    posterLink.title=(english?'Animated poster · ':'Анимированная афиша · ')+nameOf(index);
    posterLink.setAttribute('aria-label',posterLink.title);
  }else{
    for(const attr of ['href','aria-label','title'])posterLink.removeAttribute(attr);
  }
  $('#realFrame').src='assets/stills/'+code(index)+'.webp';
  $('#realFrame').alt=english?'Still from '+nameOf(index):'Кадр из фильма «'+nameOf(index)+'»';
  $('details').open=false;
  $('#process').showModal();
  $('#process').scrollTop=0;
}

$('#processButton').onclick=()=>openProcess();
$('#fromProcess').onclick=()=>{$('#process').close();showFilm(processIndex)};
$('#watch').onclick=()=>showFilm(current);
const screenArea=cinema.querySelector('.screen');
const timeline=$('#timeline');
let idleTimer,launchTimer,launchFrame=0,clockFrame=0;
let dragging=false,resumeAfterSeek=false,pendingPlayback=false;
function endLaunch(){
  clearTimeout(launchTimer);
  cancelAnimationFrame(launchFrame);
  pendingPlayback=false;
  if(cinema.classList.contains('launching')){
    cinema.classList.remove('launching');
    cinema.classList.add('revealing');
  }
}
function beginMovie(){
  endLaunch();
  if(cinema.open)video.play().catch(updateMovieControls);
}
function launchPhone(file,title){
  pendingPlayback=true;
  const counts=cinema.querySelectorAll('.social span');
  // Local animation values only, never presented as film statistics.
  const totals=[12400+playing*1750,318+playing*47,764+playing*81];
  const portrait=new URL('assets/album/'+file+'-1.webp',document.baseURI);
  $('.feed').style.setProperty('--portrait','url("'+portrait.href+'")');
  $('.feed-caption span').textContent=title;
  cinema.classList.add('launching');
  // Keep the first frame and sound at 0:00 until the overlay has dissolved.
  const start=performance.now();
  let lastUpdate=-100;
  function count(now){
    if(now-lastUpdate<32){launchFrame=requestAnimationFrame(count);return}
    lastUpdate=now;
    const elapsed=now-start;
    counts.forEach((node,i)=>{
      const t=Math.max(0,Math.min(1,(elapsed-120-i*112)/(865-i*76)));
      const n=Math.round(totals[i]*t*(2-t));
      const text=n<1000?String(n):english?(n/1000).toFixed(1)+'K':(n/1000).toFixed(1).replace('.',',')+'К';
      if(node.textContent!==text)node.textContent=text;
    });
    if(elapsed<1160)launchFrame=requestAnimationFrame(count);
    else{
      cinema.classList.replace('launching','revealing');
      launchTimer=setTimeout(beginMovie,205);
    }
  }
  count(start);
}
function formatTime(seconds){
  const n=Math.floor(seconds);
  return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
function progress(seconds,duration){
  const label=seconds>=duration&&video.ended?$('#total').textContent:formatTime(seconds);
  const description=label+' / '+$('#total').textContent;
  if(timeline.getAttribute('aria-valuetext')!==description){
    $('#elapsed').textContent=label;
    timeline.setAttribute('aria-valuetext',description);
  }
  timeline.style.setProperty('--pos',(100*seconds/duration)+'%');
}
function syncPosition(){
  if(dragging||!cinema.open||!Number.isFinite(video.duration)||!video.duration)return;
  const seconds=video.currentTime;
  if(Number(timeline.max)!==video.duration||timeline.disabled){
    timeline.max=video.duration;
    timeline.disabled=false;
    $('#total').textContent=formatTime(Math.round(video.duration));
  }
  timeline.value=seconds;
  progress(seconds,video.duration);
}
const frameClock=typeof video.requestVideoFrameCallback==='function'&&typeof video.cancelVideoFrameCallback==='function';
function stopClock(){
  if(!clockFrame)return;
  if(frameClock)video.cancelVideoFrameCallback(clockFrame);
  else cancelAnimationFrame(clockFrame);
  clockFrame=0;
}
let lastProgress=0;
function tickPlayer(now=performance.now()){
  clockFrame=0;
  if(!cinema.open||video.paused||dragging||document.hidden)return;
  if(now-lastProgress>=40){
    syncPosition();
    lastProgress=now;
  }
  clockFrame=frameClock?video.requestVideoFrameCallback(tickPlayer):requestAnimationFrame(tickPlayer);
}
let pendingSeek=0;
function resetPlayer(){
  endLaunch();
  clearTimeout(pendingSeek);
  pendingSeek=0;
  cinema.classList.remove('buffering');
  stopClock();
  dragging=resumeAfterSeek=false;
  cinema.classList.remove('seeking','paused','idle','revealing');
  timeline.disabled=true;
  timeline.value=0;
  $('#total').textContent='0:00';
  progress(0,1);
}
function finishSeek(){
  if(!dragging)return;
  dragging=false;
  if(pendingSeek){
    clearTimeout(pendingSeek);
    pendingSeek=0;
    video.currentTime=timeline.valueAsNumber;
  }
  cinema.classList.remove('seeking');
  syncPosition();
  if(resumeAfterSeek&&cinema.open)video.play().catch(updateMovieControls);
  resumeAfterSeek=false;
  wakeControls();
}
timeline.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||timeline.disabled)return;
  dragging=true;
  resumeAfterSeek=pendingPlayback||!video.paused;
  if(pendingPlayback)endLaunch();
  cinema.classList.add('seeking');
  timeline.setPointerCapture(e.pointerId);
  video.pause();
  wakeControls();
});
timeline.addEventListener('input',()=>{
  if(!Number.isFinite(video.duration))return;
  // Update the visible time immediately. For remote, unbuffered media,
  // avoid opening a new byte-range request at each pixel of a drag.
  const target=timeline.valueAsNumber;
  const ranges=video.buffered;
  let local=location.protocol==='file:';
  for(let i=0;i<ranges.length&&!local;i++)local=ranges.start(i)<=target&&target<=ranges.end(i);
  clearTimeout(pendingSeek);
  pendingSeek=0;
  if(dragging&&!local){
    pendingSeek=setTimeout(()=>{pendingSeek=0;video.currentTime=target},100);
  }else video.currentTime=target;
  progress(target,video.duration);
  wakeControls();
});
for(const event of ['pointerup','pointercancel','lostpointercapture','blur'])timeline.addEventListener(event,finishSeek);
for(const event of ['loadedmetadata','durationchange','seeked','timeupdate','ended','pause'])video.addEventListener(event,syncPosition);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)stopClock();
  else if(!clockFrame)tickPlayer();
});
reduced.addEventListener('change',()=>{if(pendingPlayback)beginMovie()});
function wakeControls(){
  clearTimeout(idleTimer);
  cinema.classList.remove('idle');
  if(!video.paused)idleTimer=setTimeout(()=>cinema.classList.add('idle'),1900);
}
function movieButton(id,label,symbol){
  label=tr(label);
  const button=$(id);
  button.setAttribute('aria-label',label);
  button.title=label;
  button.querySelector('use').setAttribute('href','#'+symbol);
}
function updateMovieControls(){
  if(!cinema.open)return;
  const stopped=video.paused&&!pendingPlayback;
  cinema.classList.toggle('paused',stopped);
  if(video.paused)stopClock();
  else if(!clockFrame)tickPlayer();
  if(video.ended)syncPosition();
  movieButton('#playFilm',video.ended?'С начала':stopped?'Продолжить':'Пауза',stopped?'play':'pause');
  movieButton('#sound',video.muted?'Включить звук':'Выключить звук',video.muted?'muted':'speaker');
  const full=document.fullscreenElement===screenArea;
  movieButton('#full',full?'Выйти из полноэкранного режима':'На весь экран',full?'shrink':'expand');
  wakeControls();
}
function playPause(){
  if(dragging)return;
  if(pendingPlayback){endLaunch();updateMovieControls();return}
  if(video.paused)video.play().catch(updateMovieControls);
  else video.pause();
}
function seek(delta){
  if(Number.isFinite(video.duration))video.currentTime=Math.max(0,Math.min(video.duration,video.currentTime+delta));
  syncPosition();
  wakeControls();
}
$('#playFilm').onclick=playPause;
video.onclick=()=>pendingPlayback?beginMovie():playPause();
$('#rewind').onclick=()=>seek(-5);
$('#forward').onclick=()=>seek(5);
$('#sound').onclick=()=>{video.muted=!video.muted};
$('#full').hidden=!document.fullscreenEnabled||!screenArea.requestFullscreen;
$('#full').onclick=async()=>{
  try{
    if(document.fullscreenElement===screenArea)await document.exitFullscreen();
    else await screenArea.requestFullscreen();
  }catch{wakeControls()}
};
screenArea.addEventListener('pointermove',wakeControls);
screenArea.addEventListener('focusin',wakeControls);
for(const event of ['play','pause','volumechange','ended','loadedmetadata'])video.addEventListener(event,updateMovieControls);
document.addEventListener('fullscreenchange',updateMovieControls);
cinema.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
  switch(e.key.toLowerCase()){
    case 'arrowleft':seek(-5);break;
    case 'arrowright':seek(5);break;
    case 'k':playPause();break;
    case ' ':if(e.target.closest('button:focus-visible:not(.close)'))return;
      playPause();break;
    case 'm':video.muted=!video.muted;break;
    case 'f':$('#full').click();break;
    default:return;
  }
  e.preventDefault();
});
$('#prev').onclick=()=>showFilm(playing-1);
$('#next').onclick=()=>showFilm(playing+1);
video.addEventListener('waiting',()=>{if(cinema.open)cinema.classList.add('buffering')});
for(const event of ['playing','pause','error','ended','canplay'])video.addEventListener(event,()=>cinema.classList.remove('buffering'));
video.onerror=()=>{
  if(!cinema.open)return;
  if(video.getAttribute('src')?.startsWith('assets/stream/')){
    video.src=$('#direct').href;
    if(!pendingPlayback)video.play().catch(updateMovieControls);
    return;
  }
  endLaunch();updateMovieControls();$('.error').hidden=false;
};
cinema.addEventListener('close',()=>{
  if(document.fullscreenElement===screenArea)document.exitFullscreen().catch(()=>{});
  sceneChange.clear();
  resetPlayer();
  clearTimeout(idleTimer);
  video.pause();
  video.removeAttribute('src');
  video.load();
});
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target===dialog||e.target===$('.screen'))dialog.close();
  });
});
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
  if(billboard.hidden||$('dialog[open]'))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    selectFilm(current+(e.key==='ArrowRight'?1:-1));
  } else if(e.key===' '&&document.activeElement===document.body){
    e.preventDefault();
    showFilm(current);
  }
});
let start;
billboard.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
billboard.addEventListener('touchend',e=>{
  if(!start||e.touches.length||window.visualViewport?.scale>1)return;
  const dx=e.changedTouches[0].clientX-start.clientX;
  const dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)selectFilm(current+(dx<0?1:-1));
},{passive:true});
// Return to the same gallery position with the browser's Back gesture.
$('#filmPoster').addEventListener('click',event=>{
  if(!event.currentTarget.hasAttribute('href')||event.defaultPrevented||event.button!==0||
    event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
  $('#process').close();
  if(location.hash!=='#films')history.replaceState(null,'','#films');
});
const album=makeAlbum();
const setView=makeReel();
window.addEventListener('hashchange',render);
render();
