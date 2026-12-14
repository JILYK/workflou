// Both languages work on file://. The URL takes precedence over a saved choice.
const params=new URLSearchParams(location.search);
let preferred;
try{preferred=localStorage.getItem('wf:lang')}catch{}
const english=(params.get('lang')||preferred)==='en';
document.documentElement.lang=english?'en':'ru';
if(params.has('lang')){
  try{localStorage.setItem('wf:lang',document.documentElement.lang)}catch{}
}
const englishFilms=[
  {topic:'Pokémon',title:['The Second','Hat'],widths:[493,203],note:'Ken has two hats. How do you give one to a friend when you each have a separate cartridge? I linked the two handhelds with a cable and saved one question for the ending. Where did Ken get that second hat?'},
  {topic:'Toxoplasma',title:['Vitya’s','Burger Joint'],widths:[333,496],note:'What could a rat, a wolf and the owner of a burger joint have in common? I cut between their three stories and saved Vitya for last. The biggest clue was in his kitchen all along.'},
  {topic:'Nintendo',title:['Zelda on','Switch 2'],widths:[443,408],note:'Two clocks are running. New York still has three hours to wait for the release, while someone in London is already playing a copy on a computer.'},
  {topic:'Cordyceps',title:['Run,','Lena!'],widths:[286,339],note:'Sasha calls out to Lena that he’s catching up. First we see the chase, then we learn why he’s begging her to run faster. I ended the last scene with the click of a lock.'},
  {topic:'Ninja Turtles',title:['Shredder in','the Kitchen'],widths:[492,485],note:'The Turtles take on a cheese grater. Then we jump back to 1983, to two artists at a desk. We see the first Turtles take shape on paper before their future enemy turns up in the sink.'},
  {topic:'Flappy Bird',title:['The Second','Pipe'],widths:[498,248],note:'A boy smashes his phone. His mother ends up playing the game. In between, we hear how the developer picked the sound of the bird hitting a pipe.'}
];
const englishSynopsis=[
  'Two handhelds, a cable and one hat that refuses to change hands.',
  'What links a rat, a wolf and a burger joint?',
  'Three hours before release in New York, someone is already playing on a PC.',
  'Sasha begs his wife to run faster. He’s almost caught her.',
  'How did a cheese grater become a comic book villain?',
  'One phone down. Mom still has hers.'
];
const englishLabels=[
  'Satoshi and a knight try to send a hat down a Game Boy link cable. It bounces back.',
  'Vitya tastes the ground meat while the cook asks if it needs salt.',
  'Two developers try to launch a copy of the game on a console.',
  'Sasha races after Lena, trying to warn her.',
  'Two artists draw the Turtles and laugh at the name Splinter. Their drawings come alive.',
  'A boy asks to borrow his mother’s phone after breaking his own. She starts playing too.'
];
const dictionary={
  'Портфолио':'Portfolio','Анимационное портфолио':'Animation portfolio','WorkFlou, на главную':'WorkFlou, home',
  'Фильмы':'Films','Все фильмы':'All films','Афиши':'Posters','За кадром':'Behind the scenes',
  'Город историй':'Story City','На главную':'Home','Карусель':'Carousel','Обо мне':'About me',
  'Короткие истории':'Short Stories','Оживляю истории':'I bring stories to life','ОЖИВЛЯЮ':'STORIES','ИСТОРИИ':'IN MOTION',
  'Пишу, озвучиваю и анимирую короткие истории об играх, науке и странных совпадениях.':'I write, voice and animate short stories about games, science and strange coincidences.',
  'Сценка из мультфильма':'Animated scene','Сейчас в кадре':'Now playing','Повторять сценку':'Loop this scene','Вернуться к смене выпусков':'Resume rotation',
  'Подписки':'Following','Рекомендации':'For You','Перемотка':'Seek','Продолжить':'Resume','Пауза':'Pause','С начала':'Replay','Следующая сценка':'Next scene','Смотреть фильм':'Watch film','Смотреть':'Watch',
  'Приостановить афишу':'Pause poster','Оживить афишу':'Animate poster','Выбрать фильм':'Choose a film',
  'Следующий фильм':'Next film','Предыдущий фильм':'Previous film','Как я делал фильм':'Making the film','Наверх':'Back to top',
  'Иногда всё начинается с одного вопроса. Почему нельзя подарить другу шапку в игре? Или как кухонная тёрка стала злодеем из комикса?':'Sometimes it starts with a question. Why can’t you give a friend a hat in a game? How did a cheese grater end up as a comic book villain?',
  'Я пишу сценарий, записываю голос и ставлю сцены с рисованными героями в объёмных декорациях. В каждом выпуске можно заглянуть за кадр и прочитать текст озвучки.':'I write the scripts, record the voiceover and stage hand-drawn characters in 3D sets. Each film comes with production notes and an English translation of the script.',
  'Я делаю короткие мультфильмы об играх, науке и странных совпадениях. Пишу сценарий, готовлю озвучку и ставлю сцены с рисованными героями в объёмных декорациях.':'I make animated shorts about games, science and strange coincidences. I write, record the narration and stage hand-drawn characters in 3D sets.',
  'Вечерний город с бургерной, замком, игровым залом, лифтом, кухней и остановкой':'A city at dusk with a diner, a castle, an arcade, an elevator, a kitchen and a bus stop',
  'Управление фильмом':'Playback controls','Закрыть':'Close','Текст озвучки':'English transcript','Просмотр фильма':'Film player','Включить звук':'Unmute','Выключить звук':'Mute','Закрыть плеер':'Close player',
  'Назад на 5 секунд':'Back 5 seconds','Вперёд на 5 секунд':'Forward 5 seconds','На весь экран':'Full screen','Выйти из полноэкранного режима':'Exit full screen',
  'Не удалось открыть фильм.':'Couldn’t open this film.','Скачать MP4':'Download MP4',
  'Лови шапку!':'Catch the hat!','Давай!':'Go on!','Она обратно летит!':'It’s coming back!','Ещё раз!':'Try again!','Опять у тебя!':'You’ve got it again!',
  'Вить, соли хватит?':'Enough salt, Vitya?','Ты ешь сырой фарш?!':'You eat it raw?!','Я ж выплёвываю!':'I spit it out!',
  'Копия готова!':'Copy complete!','А запустить?':'Will it run?','Ну же!':'Come on!','Пока только на ПК…':'Only on PC so far…',
  'Лена, быстрее!':'Run, Lena!','Саш, стой!':'Stop, Sasha!','Я тебя догоняю!':'I’m catching up!','Скинь куртку!':'Lose the jacket!',
  'А как назовём крысу?':'What about the rat?','Сплинтером!':'Splinter!','Ха-ха-ха!':'Ha ha ha!','Ха-ха!':'Ha ha!','Я всё слышу!':'I can hear you!',
  'Мам, дай свой!':'Mom, give me yours!','Ты свой разбил?!':'You broke yours?!','Я понял, как пройти!':'I figured it out!','Дай-ка сюда…':'Let me try…','Мам, вторая труба!':'Mom, the second pipe!'
};
const tr=s=>english?(dictionary[s]??s):s;
if(english){
  const text=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(text.nextNode()){
    const n=text.currentNode,key=n.data.trim();
    if(key&&dictionary[key])n.data=n.data.replace(key,dictionary[key]);
  }
  for(const node of document.querySelectorAll('[aria-label],[alt],[aria-roledescription],[title]')){
    for(const attr of ['aria-label','alt','aria-roledescription','title']){
      if(node.hasAttribute(attr))node.setAttribute(attr,tr(node.getAttribute(attr)));
    }
  }
  document.querySelector('meta[name=description]').content='Six animated shorts by WorkFlou. Watch the films in Russian, explore animated posters and read the scripts in English.';
}
for(const link of document.querySelectorAll('a.locale')){
  const target=english?'ru':'en';
  link.lang=target;
  link.hreflang=target;
  link.setAttribute('aria-label',english?'Переключить на русский':'Switch to English');
  link.innerHTML=english?'<b>RU</b><span>/</span><strong>EN</strong>':'<strong>RU</strong><span>/</span><b>EN</b>';
  const update=()=>{
    const inAlbum=link.closest('#films');
    const page=inAlbum?'#films':link.closest('#intro')?'#home':location.hash;
    link.href='?lang='+target+(inAlbum?'&film='+Number(inAlbum.dataset.film||1):'')+page;
  };
  update();
  link.addEventListener('focus',update);
  link.addEventListener('click',update);
  link.addEventListener('pointerdown',update);
  window.addEventListener('hashchange',update);
}
