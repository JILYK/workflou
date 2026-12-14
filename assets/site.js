const films = [
  {
    topic:'Покемоны', title:['Вторая','шапка'], widths:[490,418], duration:'1:09', color:'#869ffc', focus:'42%', pin:[42,16],
    note:'У Кэна две шапки. Как передать одну другу, если каждый играет на своём картридже? Я соединил две приставки проводом, а в финале вернулся к вопросу, откуда у Кэна взялась вторая шапка.'
  },
  {
    topic:'Токсоплазма', title:['Бургерная','Вити'], widths:[507,327], duration:'1:11', color:'#6ef9ca', focus:'51%', pin:[25,39],
    note:'У крысы, волка и владельца бургерной есть кое-что общее. Я чередую три истории и оставляю Витю напоследок. Самая важная улика всё это время была у него на кухне.'
  },
  {
    topic:'Nintendo', title:['Зельда на','Свитч 2'], widths:[507,452], duration:'1:11', color:'#c99ffb', focus:'37%', pin:[49,43],
    note:'Здесь два таймера. На одном идёт отсчёт до релиза игры в Нью-Йорке, на другом уже запущена её копия. Чтобы показать разницу во времени, я поставил в кадре рядом часы двух городов.'
  },
  {
    topic:'Кордицепс', title:['Лена,','быстрее!'], widths:[396,505], duration:'1:18', color:'#01263b', focus:'34%', pin:[81,23], dark:true,
    note:'Сначала слышно «Лена, быстрее! Я тебя догоняю!». Зритель видит погоню, а потом узнаёт, почему герой так отчаянно просит жену бежать. Последнюю сцену заканчивает щелчок замка.'
  },
  {
    topic:'Черепашки-ниндзя', title:['Шреддер','на кухне'], widths:[490,474], duration:'1:17', color:'#fc5945', focus:'28%', pin:[77,55],
    note:'Сначала на кухне достаётся тёрке. Затем действие переносится в 1983 год, к двум художникам за столом. Пока они рисуют первых черепах, в кадре появляется и будущий злодей.'
  },
  {
    topic:'Флэппи Бёрд', title:['Вторая','труба'], widths:[500,456], duration:'1:18', color:'#fec903', focus:'41%', pin:[34,72],
    note:'Сын разбивает телефон и тут же просит мамин. Посреди истории я даю послушать, как автор игры искал звук удара птицы о трубу. В финале телефон снова в кадре, только играет уже мама.'
  }
];
if(english)films.forEach((film,i)=>Object.assign(film,englishFilms[i]));
const $ = selector => document.querySelector(selector);
const code = i => String(i+1).padStart(2,'0');
const nameOf = i => films[i].title.join(' ');
const watchLabel = (i,watch=true)=>english?(watch?'Watch ':'Select ')+nameOf(i):(watch?'Смотреть':'Выбрать')+' фильм «'+nameOf(i)+'»';
const playIcon='<svg aria-hidden="true"><use href="#play"/></svg>';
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
  const watchText=watchLabel(i);
  const still='<img src="assets/stills/'+number+'.webp" alt="" style="object-position:50% '+film.focus+'">';
  makeButton('#strip','tile',title,still+'<span>'+number+'</span><b>'+title+'</b>',()=>{
    if(current===i)showFilm(i);
    else selectFilm(i);
  });
  const point=makeButton('#map','pin',watchText,'<span>'+playIcon+'</span><b>'+title+'</b>',()=>showFilm(i));
  point.style.left=film.pin[0]+'%';
  point.style.top=film.pin[1]+'%';
  point.style.animationDelay=(i*.06)+'s';
  makeButton('#mapList','map-row',watchText,'<span>'+number+'</span><strong>'+title+'</strong><small>'+film.duration+'</small>'+playIcon,()=>showFilm(i));
});

function selectFilm(i) {
  const next=code((i+films.length)%films.length);
  if(location.hash!=='#'+next)location.hash=next;
}
function render(){
  const route=location.hash.slice(1);
  const map=route==='city';
  const poster=/^0[1-6]$/.test(route);
  const i=poster?Number(route)-1:current;
  const home=!poster&&!map;
  const rootEl=document.documentElement;
  const fromPoster=!billboard.hidden;
  if(poster&&fromPoster&&previous!==i){
    const steps=(i-previous+films.length)%films.length;
    sceneChange.start(billboard,{back:steps>films.length/2});
  }else if(!poster||!fromPoster)sceneChange.clear();
  $('#home').hidden=!home;
  billboard.hidden=!poster;
  $('#city').hidden=!map;
  if(map){
    $('#back').href=fromPoster?'#'+code(current):'#home';
    $('#back span').textContent=tr(fromPoster?'Афиши':'На главную');
  }
  if(!poster){
    previous=-1;
    rootEl.style.setProperty('--paper',map?'#151944':'#101017');
    rootEl.style.setProperty('--ink','#fff7e6');
    rootEl.style.setProperty('--contrast','#101017');
  }
  const film=films[i];
  document.querySelector('meta[name=theme-color]').content=map?'#151944':home?'#101017':film.color;
  document.title=home?(english?'WorkFlou · Animated shorts':'WorkFlou · Короткие мультфильмы'):(map?tr('Город историй'):nameOf(i))+' · WorkFlou';
  current=i;
  setView(map?'off':poster?'poster':'intro');
  if(!home||!['films','studio'].includes(route))window.scrollTo(0,0);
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
  video.poster='assets/stills/'+file+'.webp';
  video.preload='auto';
  video.src=$('#direct').href='assets/films/'+file+'.mp4';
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
  $('#realFrame').src='assets/stills/'+code(index)+'.webp';
  $('#realFrame').alt=english?'Still from '+nameOf(index):'Кадр из фильма «'+nameOf(index)+'»';
  $('details').open=false;
  $('#process').showModal();
  $('#process').scrollTop=0;
}

$('#libraryButton').onclick=()=>{album.select(current);location.hash='films'};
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
  video.load();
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
let lastProgress=0;
function tickPlayer(now=performance.now()){
  clockFrame=0;
  if(!cinema.open||video.paused||dragging||document.hidden)return;
  if(now-lastProgress>=40){
    syncPosition();
    lastProgress=now;
  }
  clockFrame=requestAnimationFrame(tickPlayer);
}
function resetPlayer(){
  endLaunch();
  cancelAnimationFrame(clockFrame);
  clockFrame=0;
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
  video.currentTime=timeline.valueAsNumber;
  progress(timeline.valueAsNumber,video.duration);
  wakeControls();
});
for(const event of ['pointerup','pointercancel','lostpointercapture','blur'])timeline.addEventListener(event,finishSeek);
for(const event of ['loadedmetadata','durationchange','seeked','timeupdate','ended','pause'])video.addEventListener(event,syncPosition);
document.addEventListener('visibilitychange',()=>{
  if(!clockFrame)tickPlayer();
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
  if(!clockFrame&&!video.paused)tickPlayer();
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
video.onerror=()=>{if(cinema.open){endLaunch();updateMovieControls();$('.error').hidden=false}};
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
  if(e.key==='Escape'&&!$('#city').hidden&&!$('dialog[open]')){location.hash=$('#back').hash;return}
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
// A fragment jump would skip the part of the page where the two scenes meet.
// Keep normal links and history, but scroll between sections on the same page.
$('#home').addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
  const link=event.target.closest('a[href^="#"]');
  if(!link||!['#home','#films','#studio'].includes(link.hash))return;
  const target=$(link.hash);
  event.preventDefault();
  if(location.hash!==link.hash)history.pushState(null,'',link.hash);
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
});
const album=makeAlbum();
const setView=makeReel();
window.addEventListener('hashchange',render);
render();
