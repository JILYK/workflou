// Timeline is in eight story beats. The two cuts of a film each take four beats.
function createStage({prop={},compact,translate,remote=false}){
  const ready=remote?Promise.resolve():Promise.all(['link','broken','red','shaker','bowl','switch'].map(name=>{
    const a=prop[name]=new Image();
    a.src='assets/stage/'+name+'.webp';
    return a.decode();
  }));
  const clamp=x=>Math.max(0,Math.min(x,1));
  const ease=(x,a,b)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
  const beat=(x,a,b,r=.25)=>ease(x,a,a+r)-ease(x,b,b+r);
  const {sin,cos,PI}=Math;
  const layer=(w,h)=>{
    const el=remote?new OffscreenCanvas(w,h):document.createElement('canvas');
    if(!remote){el.width=w;el.height=h}
    return el.getContext('2d');
  };
  let c,t,film,players=[],comic,bounds,leaving,entry;
  // Reuse the rigs across loops. Prepare the next cast one actor at a time
  // outside animation callbacks. The close-up on Sasha needs extra resolution.
  // Match internal rig textures to their on-screen size. Keep extra detail
  // for the close-up during the running handoff.
  const rigSize=compact?544:736;
  const ensembles=Array.from({length:6},()=>[]);
  const roles=[['player','hero'],['man','wife'],['player','artist'],['artist','wife'],[],['boyR','wife']];
  const actorFor=(index,side)=>ensembles[index][side]??=Cast.actor(index,roles[index][side],index===3&&!side?Math.max(864,rigSize):rigSize);
  const turtles=[];
  const turtleFor=index=>turtles[index]??=Cast.jumper(index);
  const pending=new Map();
  let idle=false;
  function schedule(){
    if(idle||!pending.size)return;
    idle=true;
    const run=()=>{
      idle=false;
      if(!remote&&document.hidden)return;
      if(!leaving&&(remote||!sceneChange.performing)){
        const [key,job]=pending.entries().next().value;
        pending.delete(key);job();
      }
      if(pending.size)setTimeout(schedule,66);
    };
    if(globalThis.requestIdleCallback)requestIdleCallback(run,{timeout:600});
    else setTimeout(run,60);
  }
  function prepare(index){
    if(index===4){
      for(let j=0;j<4;j++)if(!turtles[j])pending.set('t'+j,()=>turtleFor(j));
    }else if(roles[index]){
      roles[index].forEach((_,j)=>{
        if(!ensembles[index][j])pending.set(index+'-'+j,()=>{
          if(!ensembles[index][j])actorFor(index,j)({t:0,turn:.3,emotion:'smile'});
        });
      });
    }
    schedule();
  }
  if(!remote)document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()});
  let sharedStudio,masterLayer;
  const scaled=(w,h)=>{
    const pixelScale=compact?.38:.5;
    const ctx=layer(Math.ceil(w*pixelScale),Math.ceil(h*pixelScale));
    ctx.scale(pixelScale,pixelScale);return ctx;
  };
  // These two rigs use uncommon paint operations. Let the browser compile
  // them alongside the first media decode, before the animation clock runs.
  function warm(){
    if(masterLayer)return;
    actorFor(3,0)({t:0,turn:.74,emotion:'effort',grow:1,cover:1});
    // Exercise the clip and gradient as well as the character under the desk.
    draw(layer(240,220).canvas,4,5.6);
  }
  const mix=(a,b,u)=>a+(b-a)*u;
  const handTo=(a,x,y,u)=>[mix(a[0],x,u),mix(a[1],y,u)];
  function actor(side,role,x,y,k,pose,left,right){
    const show=players[side]??=actorFor(film,side);
    const hand=p=>[(p[0]-x)/k,(y-p[1])/k];
    const dir=side?-1:1;
    if(leaving){
      const {grip,focus,cast,wind,flight,p}=leaving;
      const active=film===2||side===([1,1,1,0,0,0][film]);
      // The wrist leads the object until the release. The other actor tracks it.
      if(active){
        if(film===0)left=handTo(left,grip.x+22,grip.y+61,focus);
        if(film===1||film===5)left=handTo(left,grip.x+28,grip.y+58,focus);
        if(film===2){
          if(!side)left=handTo(left,grip.x-362,grip.y+16,focus);
          else right=handTo(right,grip.x+362,grip.y+16,focus);
        }
        if(film===3){
          x+=260*flight;pose.walk=t*PI*3.75+p*11;
          right=handTo(right,x+267,y-542-95*sin(p*15),focus);
        }
        pose={...pose,turn:mix(pose.turn??dir*.46,dir*.15,focus),
          crouch:.31*wind,lean:dir*(.05-.142*wind+.205*cast),
          tilt:dir*(.055+.16*wind-.15*cast),fingerR:0,fingerL:0};
      }
      if(focus>.04)pose={...pose,look:mix(pose.look??dir*.76,active?0:dir*.91,focus),
        down:mix(pose.down??0,0,focus),from:pose.emotion||'neutral',faceMix:focus,
        emotion:active?(film===3?'effort':'grin'):'shock',voice:cast*.75};
    }else if(entry){
      const u=entry.weight;
      pose={...pose,look:mix(pose.look??dir*.76,-entry.direction,u),down:(pose.down||0)*(1-u),
        lean:mix(pose.lean||0,-dir*.154,u),turn:mix(pose.turn||0,-entry.direction*.29,u),
        tilt:mix(pose.tilt||0,-.147*entry.direction,u),crouch:(pose.crouch||0)+.38*u,
        from:pose.emotion||'neutral',emotion:'shock',faceMix:u,voice:mix(pose.voice||0,.25,u)};
    }
    const image=show({t,look:dir*.76,turn:dir*.46,tilt:dir*.05+.03*sin(t*4+side),
      lean:dir*.035+.015*cos(t*3+side),frontHands:true,emotion:'smile',
      ...pose,L:hand(left),R:hand(right)});
    if(leaving&&film===3&&!side){
      leaving.runner={image,x,y,k};return;
    }
    c.drawImage(image,x-1.2*k,y-2.1*k,k*2.4,k*2.4);
  }
  function item(key,x,y,w,a=0){
    if(leaving&&['shaker','switch','broken'].includes(key)){
      leaving.object={key,x,y,w,a};return;
    }
    c.save();c.translate(x,y);c.rotate(a);
    const img=prop[key],h=w*img.height/img.width;
    if(img.width)c.drawImage(img,-w/2,-h/2,w,h);
    c.restore();
  }
  function burst(x,y,angle,n=3,r=115){
    c.save();c.translate(x,y);c.rotate(angle);
    for(let i=0;i<n;i++){
      c.rotate(.34);c.beginPath();c.moveTo(0,-29);c.lineTo(-14,-r);c.lineTo(15,9-r);
      c.closePath();c.lineWidth=7;c.strokeStyle='#191321';c.stroke();c.fillStyle='#ffcf0a';c.fill();
    } c.restore();
  }
  function speak(side,words,start,x=side?819:371,tail=side?897:303){
    words=translate(words);
    c.save();
    const growth=clamp((t-start)/.26);
    c.globalAlpha=(1-ease(t,7.77,7.996))*(leaving?1-ease(leaving.p,0,.19):entry?1-entry.weight:1);
    const s=.89+.11*growth+.13*sin(PI*growth);
    c.font='900 57px onest,Arial,sans-serif';
    const width=Math.min(c.measureText(words).width+114,894);
    x=Math.max(width/2+32,Math.min(1168-width/2,x));
    c.translate(x,111);c.rotate(side?.045:-.048);c.scale(s,s);
    const l=width/2,d=tail-x,sign=side?1:-1;
    c.beginPath();c.moveTo(-l+70,-70);c.lineTo(l-70,-70);
    c.arcTo(l,-70,l,0,70);c.arcTo(l,70,l-70,70,70);
    c.lineTo(d-sign*49+35,70);c.lineTo(d,120);c.lineTo(d-sign*49-35,70);
    c.lineTo(70-l,70);c.arcTo(-l,70,-l,0,70);c.arcTo(-l,-70,70-l,-70,70);c.closePath();
    c.lineJoin='round';c.lineWidth=10;c.strokeStyle='#18121e';
    c.shadowColor='#161022';c.shadowOffsetY=9;c.shadowOffsetX=4;
    c.stroke();c.shadowColor='transparent';c.fillStyle='#fff9e9';c.fill();
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#151119';
    c.fillText(words,0,4,width-84);c.restore();
  }
  const talk=()=>.24+.74*Math.abs(sin(14*t)*cos(3*t));
  function cross(x,y,u,r){
    if(u<=0)return;
    c.save();c.translate(x,y);c.rotate(.12*cos(33*t));c.scale(u,u);
    c.beginPath();c.moveTo(-r,-r);c.lineTo(r,r);c.moveTo(-r,r);c.lineTo(r,-r);
    c.lineCap='round';c.strokeStyle='#35132b';c.lineWidth=36;c.stroke();
    c.strokeStyle='#ff473e';c.lineWidth=23;c.stroke();c.restore();
  }
  function hat(){
    const send=ease(t,1.08,3.28)-ease(t,3.88,5.25)+.38*beat(t,5.91,6.6,.47);
    const fail=beat(t,3.22,4.85,.14)+beat(t,6.53,7.36,.16);
    const ping=beat(t,.76,1.21,.2)+beat(t,5.65,5.95,.16);
    const shake=fail*12*sin(t*36);
    const y=553+5*sin(5*t);
    const x0=60+1.8*shake;
    const catchHat=beat(t,6.56,7.48,.5);
    const lift=beat(t,1.52,3.8,.38);
    for(let j=0;j<2;j++){
      const x=x0+(j?884:200),dir=j?-1:1;
      const point=j?lift:beat(t,.04,.65,.3)+beat(t,3.46,4.04,.23);
      actor(j,j?'hero':'player',j?864:333,1163+10*sin(t*4+j),508,{
        lean:dir*(.022+point*.078),
        fingerL:j?point:0,fingerR:j?0:point,fingerAngleL:-1.97,fingerAngleR:1.88,
        emotion:fail?'shock':t>5.1?'confused':j?'smile':'grin',
        color:j?'#135366':'#d1e6d9',turn:.36*dir,down:t<.78?.12:.79,
        look:t<.78?dir*.8:send*1.55-.77,voice:(!j&&(t<1.93||t>5.4&&t<6.65)||j&&(t>1.93&&t<5.4||t>6.65))?talk():0,
        crouch:ping*.16+fail*.13,tilt:dir*(.05+.1*send)+shake*.004
      },[x-132-j*point*148,y+337-j*point*268],[x+126+(!j)*point*147-ping*65,y+366-(!j)*point*301-ping*43]);
    }
    item('link',x0+540,y+292.5,1080);
    const n=send*120,lo=Math.floor(n),hi=Math.min(lo+1,120);
    const point=i=>cableRoute[lo][i]+(cableRoute[hi][i]-cableRoute[lo][i])*(n-lo);
    const x=x0+.9*point(0)+catchHat*80,cy=y+.9*point(1)-catchHat*465-161*sin(PI*catchHat);
    // Keep the receiver's little monochrome sprite alive as the transfer starts.
    const sprite=1-ease(send,.78,.96);
    if(sprite>.01)Cast.critter(c,x0+887,y+193,100*sprite,1,true,8*t);
    if(ping>0){
      c.save();c.lineWidth=7;c.strokeStyle='#ffdc48';c.globalAlpha=ping;
      c.beginPath();c.arc(x0+272,y+340,17+12*ping,0,2*PI);c.stroke();c.restore();
    }
    c.save();
    if(send>.01&&send<.99){
      c.lineCap=c.lineJoin='round';
      const back=t>3.8&&t<5.4||t>6.6;
      c.beginPath();for(let j=Math.max(0,lo-(back?0:9));j<=Math.min(120,lo+(back?9:0));j++){
        c.lineTo(x0+.9*cableRoute[j][0],y+.9*cableRoute[j][1]);
      }
      // Feather the pulse along the cable without a full-canvas blur pass.
      c.lineWidth=36;c.strokeStyle='#ffab001f';c.stroke();
      c.lineWidth=24;c.strokeStyle='#ffab0036';c.stroke();
      c.lineWidth=16;c.strokeStyle='#ffab006b';c.stroke();
      c.lineWidth=9;c.strokeStyle='#ffdd3d';c.stroke();
    }
    c.translate(x,cy);c.rotate(.19*sin(send*PI*3)+.09*catchHat);
    const hatWidth=134+18*sin(send*PI)+153*catchHat;
    if(leaving)leaving.object={key:'hat',x,y:cy,w:hatWidth,a:.19*sin(send*PI*3)+.09*catchHat};
    else Cast.paintHat(c,0,0,hatWidth,false);
    c.restore();
    cross(x0+886,y+184,fail,49);
    if(t<1.93)speak(0,'Лови шапку!',0);
    else if(t<3.33)speak(1,'Давай!',1.93);
    else if(t<5.4)speak(1,'Она обратно летит!',3.33);
    else if(t<6.65)speak(0,'Ещё раз!',5.4);
    else speak(1,'Опять у тебя!',6.65);
  }
  function diner(){
    const pinch=beat(t,1.3,2.38,.42)+beat(t,3.48,4.16,.5);
    const taste=beat(t,2.44,3.35,.35)+beat(t,4.12,4.87,.36);
    const salt=beat(t,.2,2.38,.54),sway=sin(21*t)*salt;
    const sx=729-98*salt+17*sway,sy=768-155*salt+9*sway;
    actor(0,'man',319,1240+9*cos(t*3),534,{uniform:'chef',hair:'#39262a',color:'#eaa32e',
      down:t<4.8?.7:0,turn:.5,emotion:taste?'smug':t<5?'calm':'worried',tilt:taste*-.14,voice:t>5?talk():taste},
      [170,885],[542-132*taste,716+143*pinch-142*taste]);
    actor(1,'wife',924,1234+13*sin(t*3),541,{uniform:'cook',color:'#f9e3b2',
      emotion:t<2?'confused':t<4.8?'shock':'angry',voice:t<2.1||t>3&&t<4.9?talk():0,down:.34*salt,tilt:.16*salt},
      [sx+31,sy+40],[1090,830]);
    item('shaker',sx,sy,112,-.4-1.86*salt+.21*sway);
    for(let i=0;i<20&&salt>.8;i++){c.fillStyle='white';c.fillRect(576+sin(i*7)*27,645+((t*410+i*18)%213),6,7)}
    // The mixing bowl has a surface to sit on, extending past the frame.
    desk(923,1106);
    item('bowl',565,953,521);
    if(t<2.65)speak(1,'Вить, соли хватит?',0);
    else if(t<4.96)speak(1,'Ты ешь сырой фарш?!',2.65);
    else speak(0,'Я ж выплёвываю!',4.96);
  }
  function lab(){
    const tap=beat(t,2.36,2.62,.25)+beat(t,3.35,3.62,.18)+beat(t,4.28,4.51,.18);
    const fail=beat(t,2.66,3.21,.12)+beat(t,3.57,4.11,.12)+beat(t,4.51,7.66,.14);
    const x=600+sin(28*t)*fail*11,y=841+tap*17;
    actor(0,'player',299,1256,554,{color:'#117d7c',emotion:t<2.6?'grin':t>5.7?'grouch':'confused',
      voice:t<1.85||t>5.65?talk():0,down:fail*.72,tilt:.08+.13*sin(8*t)*fail},
      [x-391,y+42],[x-90,956]);
    actor(1,'artist',911,1215,531,{color:'#556db4',emotion:t<2.7?'smile':'shock',
      crouch:.16*tap,down:.65,voice:t>1.85&&t<5.56?talk():0},[x+133,928],[x+377-tap*55,y-24]);
    item('switch',x,y,787);
    if(!leaving)cross(x,y,fail,65);
    if(t<1.85)speak(0,'Копия готова!',0);
    else if(t<3.07)speak(1,'А запустить?',1.85);
    else if(t<5.6)speak(1,'Ну же!',3.07);
    else speak(0,'Пока только на ПК…',5.6);
  }
  function chase(){
    const run=t*PI*3.75,chase=beat(t,.9,3.8,1.25)+beat(t,5.3,7.12,.8);
    const grab=beat(t,2.31,3.22,.44)+beat(t,6.03,6.61,.3);
    const dodge=beat(t,2.86,3.71,.36)+beat(t,6.28,7.1,.37);
    const ax=246+chase*139,ay=1193+26*cos(2*run);
    const wx=854+102*dodge+sin(5*t)*23,wy=1219+32*sin(2*run)+164*dodge;
    actor(0,'artist',ax,ay,526,{grow:1,cover:1,color:'#858591',turn:.74,walk:run,
      emotion:'effort',voice:t<2||t>4?talk():0,lean:.1+.1*grab,look:1},
      [ax-145+120*cos(run),ay-383],[ax+278+94*grab,ay-506-136*grab+48*sin(run)]);
    actor(1,'wife',wx,wy,535,{coat:1,color:'#efe4d4',walk:run+.6,turn:.46,look:-1,lean:.1,tilt:-.14,
      emotion:dodge?'shut':'shock',voice:t>2&&t<4?talk():0},
      [wx-116+115*cos(run),wy-330+61*sin(run)],[wx+154+56*sin(run),wy-575+67*cos(run)]);
    if(dodge>.55&&!leaving)burst(866,315,-.92);
    if(t<2)speak(0,'Лена, быстрее!',0);
    else if(t<4.15)speak(1,'Саш, стой!',2);
    else if(t<6.27)speak(0,'Я тебя догоняю!',4.15);
    else speak(0,'Скинь куртку!',6.27);
  }
  function family(){
    const show=beat(t,1.05,3.35,.48),reach=beat(t,.46,1.64,.42)+beat(t,3.55,5.73,.45);
    const snatch=beat(t,4.17,6.38,.38),play=beat(t,5.98,7.32,.68);
    const bx=127+6*show,by=830-222*show+11*cos(t*6);
    const rx=745+317*snatch+110*play,ry=787-95*snatch-165*play+10*sin(t*4);
    const a=t<1.63||t>3.23&&t<5.83||t>7;
    actor(0,'boyR',302+52*reach,1284+16*sin(6*t),536,{
      emotion:show>.7?'worried':t<5.5?'grin':'shock',voice:a?talk():0,lean:.06+.1*reach,look:1,down:show*.64,
      fingerR:reach,fingerAngleR:1.32,tilt:.12*show-.07*reach},[bx-30,by+83],[507+reach*142,842-113*reach]);
    actor(1,'wife',897-51*play,1211+13*cos(4*t),539,{
      glasses:true,color:'#e4a734',voice:a?0:talk(),emotion:play>.5?'smug':show>.38?'shock':'angry',
      turn:-.47+.58*snatch,tilt:-.12+snatch*.22,lean:-.054+.115*snatch,look:-.86+1.65*snatch,down:.33*show+.87*play,
      fingerL:(1-play)*snatch,fingerAngleL:-1.3},
      [rx-47-390*snatch,ry+105],[1076-152*play,863-111*snatch-154*play]);
    item('broken',bx,by,166,-.22+.24*show);
    item('red',rx,ry,163,.17-.49*snatch);
    if(show>.73&&!leaving)burst(bx-6,by-145,-.8);
    if(t<1.63)speak(0,'Мам, дай свой!',0);
    else if(t<3.23)speak(1,'Ты свой разбил?!',1.63);
    else if(t<5.83)speak(0,'Я понял, как пройти!',3.23);
    else if(t<7)speak(1,'Дай-ка сюда…',5.83);
    else speak(0,'Мам, вторая труба!',7);
  }
  function desk(top,front){
    const l=Math.max(bounds.left-35,bounds.limit,-236-bounds.extra);
    const r=bounds.right+140;
    const bottom=bounds.bottom+450;
    // The wide edge of the desk is in front. Leave real space under its lip.
    const surface=c.createLinearGradient(0,top,0,front);
    surface.addColorStop(0,'#99523b');surface.addColorStop(1,'#d58b54');
    c.save();c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#321e27';
    function shape(color,...points){
      c.fillStyle=color;c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
      c.closePath();c.fill();c.stroke();
    }
    const corner=l+106;
    shape('#432730',l+29,front,r,front,r,bottom,l+29,bottom);
    shape('#743e32',l+18,front,l+92,front,l+92,bottom,l+18,bottom);
    shape('#572d2a',l,front,corner,top,corner,top+41,l,front+41);
    shape(surface,l,front,corner,top,r,top,r,front);
    c.lineWidth=3;c.strokeStyle='#7036278a';
    for(let i=1;i<5;i++){
      const u=i/5,v=top+(front-top)*u;
      c.beginPath();c.moveTo(l+106*(1-u),v);
      c.bezierCurveTo(389,v+7,830,v-5,r,v);c.stroke();
    }
    c.lineWidth=10;c.strokeStyle='#321e27';
    shape('#894934',l,front,r,front,r,front+39,l,front+39);
    c.fillStyle='#ffbe75';c.fillRect(l+8,front+5,r-l,8);
    c.restore();
  }
  function studio(){
    // Draw the two portraits at their displayed scale. Dedicated forearm
    // layers avoid repeatedly copying or uploading a full transparent canvas.
    comic??=sharedStudio??={bodies:[scaled(1200,1400),scaled(1200,1400)],
      arms:[scaled(1200,1700),scaled(1200,1700)],master:masterLayer??=scaled(1240,1480),pages:[]};
    const {master}=comic;
    const laugh=beat(t,2.88,5.16,.33),bounce=sin(16*t)*laugh;
    const pan=beat(t,4.87,7.27,.71),pop=beat(t,5.19,7.02,.67);
    const spread=bounds.extra*.48;
    const reset=ease(t,7.34,8);
    const foreground=[];
    c.save();
    c.translate(0,-267*pan);
    for(let j=0;j<2;j++){
      const dir=j?-1:1,cx=(j?907:293)-dir*spread,s=.606-.128*pan;
      const y=147+110*pan+13*bounce+4*cos(PI*.75*t+j),dx=cx-600*s;
      const px=cx+dir*56;
      const u=ease(t,j?.49:0,j?3.62:2.91);
      const body=comic.bodies[j],near=comic.arms[j];
      const paper=comic.pages[j]??={ctx:layer(384,262)};
      if(paper.progress!==u){
        const ink=paper.ctx;
        ink.setTransform(1,0,0,1,-408,-296);
        ink.fillStyle='#fffae7';ink.fillRect(408,296,384,262);
        paper.tip=Cast.drawInk(ink,Cast.art[j],453,312,.8,u);
        paper.progress=u;
      }
      const [a,,b]=paper.tip;
      const tipX=px+a*850,tipY=803+b*850;
      const handX=(tipX-dx)/s-600+dir*21;
      const handY=(tipY-y)/s-474-100;
      // Both elbows must meet the upper arm ABOVE the rear edge of the desk.
      const targets=[[-275,614,-363,348],[275,614,363,348]];
      targets[1-j]=[handX,handY-laugh*135+24*bounce,dir*323,353];
      Cast.portrait(body,!j,t,{turn:dir*(.27-.13*laugh),tilt:.08*bounce+.038*dir,
        smile:.94,raise:.5,shock:Math.max(pop,leaving?.focus||entry?.weight||0),shut:0,joy:laugh,
        glance:entry?-entry.direction*entry.weight:dir*.76,down:leaving?.focus?0:.72-.69*laugh,
        talk:t>5?0:((laugh||((t<1.46)===(!j)))?talk():0),lean:.2,lift:.48,point:0,kitchen:false,standing:true,
        armScale:.85,armCenter:.405,contact:[{},{}],targets},near);
      c.drawImage(body.canvas,dx,y,1200*s,1400*s);
      foreground.push({arm:[near.canvas,dx,y,1200*s,1700*s],paper:paper.ctx.canvas,px,dir});
    }
    desk(670,945);
    for(const {paper,px,dir} of foreground){
      c.save();c.translate(px,803);c.rotate(.06*dir);
      c.fillStyle='#64382b88';c.fillRect(-168,-106,342,229);
      c.fillStyle='#fff4d5';c.fillRect(-175,-114,342,229);c.restore();
      c.fillStyle='#fffbee';c.fillRect(px-164,692,328,223);
      c.save();c.globalAlpha=1-reset;c.drawImage(paper,px-163.2,693.35,326.4,222.7);c.restore();
    }
    for(const {arm} of foreground)c.drawImage(...arm);
    // Reveal the space underneath the table. The master never crosses the lip.
    if(pop>0){
      Cast.master(master,81.3+Math.max(0,t-5.19),{});
      const underneath=985;
      const base=bounds.bottom+267*pan;
      c.save();c.beginPath();c.rect(bounds.left,underneath,bounds.right-bounds.left,base-underneath);c.clip();
      const depth=Math.max(0,base-underneath);
      const w=Math.max(500,Math.min(779,(bounds.floor+267-985)*1.44)),h=w*1480/1240;
      const emerge=base+12-(depth+.086*h)*pop;
      c.drawImage(master.canvas,462-w/2-38*sin(t*4),emerge,w,h);
      const shade=c.createLinearGradient(0,underneath,0,underneath+97);
      shade.addColorStop(0,'#160d20a6');shade.addColorStop(1,'#160d2000');c.fillStyle=shade;
      c.fillRect(Math.max(bounds.left-6,bounds.limit+29,-207-bounds.extra),underneath,bounds.right-bounds.left,99);
      c.restore();
      if(t>5.7&&t<7.34){
        c.save();c.translate(157,963);c.scale(.79,.79);speak(0,'Я всё слышу!',5.7,957,670);c.restore();
      }
    }
    c.restore();
    for(let j=0;j<4;j++){
      if(leaving&&j===0)continue;
      const q=(t-1.42-j*.94)/2.04;
      if(q<0||q>1)continue;
      const leap=4*q*(1-q),dir=j%2?-1:1;
      const img=turtleFor(j)(t,{run:.82,leap,phase:t*12,turn:dir*.6,up:.42,blink:0,look:dir});
      // Cross the whole viewport. Only the physical edge of the page can crop a jump.
      const x=bounds.left-510+(bounds.right-bounds.left+1020)*(dir>0?q:1-q);
      const y=1260-(j%2?846:579)*leap;
      const size=j%2?803:989;
      c.save();c.translate(x,y);c.rotate(dir*(q-.5)*1.21);
      c.drawImage(img,-size/2,-size/2,size,size);c.restore();
    }
    if(t<1.46)speak(0,'А как назовём крысу?',0,370-spread,293-spread);
    else if(t<2.88)speak(1,'Сплинтером!',1.46,814+spread,907+spread);
    else if(t<4.96){speak(0,'Ха-ха-ха!',2.88,278-spread);speak(1,'Ха-ха!',2.99,910+spread)}
  }
  // Geometry changes on resize, font load and view changes, not on every pose.
  let geometry=new WeakMap();
  function invalidate(){geometry=new WeakMap()}
  if(!remote){
    window.addEventListener('resize',invalidate);
    document.fonts.addEventListener('loadingdone',invalidate);
  }
  function metrics(canvas){
    layout(canvas);
    return geometry.get(canvas);
  }
  function place(canvas,frame){
    if(canvas.width!==frame.w)canvas.width=frame.w;
    if(canvas.height!==frame.h)canvas.height=frame.h;
    geometry.set(canvas,frame);
  }
  function layout(canvas){
    const cached=geometry.get(canvas);
    if(cached){bounds=cached.bounds;return cached.transform}
    const board=canvas.id==='posterStage'||canvas.dataset?.stage==='posterStage';
    const home=canvas.id==='action'||canvas.dataset?.stage==='action';
    if(!board&&!home){
      bounds={left:0,right:1200,limit:-360,bottom:1100,floor:1100,extra:0};
      return [canvas.width/1200,0,0,canvas.height/1100,0,0];
    }
    const anchor=document.querySelector(board?'#art':'.scene');
    const width=canvas.clientWidth,height=canvas.clientHeight;
    const density=Math.min(window.devicePixelRatio||1,2,1920/width,1600/height,
      Math.sqrt(1680000/(width*height)));
    const w=Math.round(width*density),h=Math.round(height*density);
    if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
    const aw=anchor.offsetWidth,ah=anchor.offsetHeight;
    const portrait=width/height<=1.1;
    const floor=board?document.querySelector(portrait?'.feature':'#strip').offsetTop:document.querySelector('.transport').offsetTop;
    const available=Math.min(floor-4-anchor.offsetTop,ah);
    const scale=Math.min(aw/1200,available/(portrait&&board?1212:1060));
    const center=anchor.getBoundingClientRect().left-canvas.offsetParent.getBoundingClientRect().left+aw/2;
    const left=center-scale*600,top=anchor.offsetTop+(available-(portrait&&board?1212:1060)*scale)*.49;
    const limit=portrait?-left/scale-190:((home?.449:.409)*width-left)/scale;
    bounds={left:-left/scale,limit,floor:(floor-top)/scale,right:(width-left)/scale,bottom:(height-top)/scale,extra:Math.min(269,Math.max(0,aw/scale-1200))};
    const transform=[scale*density,0,0,scale*density,left*density,top*density];
    if(scale>0)geometry.set(canvas,{bounds,transform,w,h});
    return transform;
  }
  // Keep the outgoing cast alive for one final action. Each stage has its own
  // rig state while the new actors arrive behind the object passing the lens.
  function handoff(stageCanvas,oldCanvas,front,direction,start=Number(stageCanvas.dataset.beat)||0,index=film){
    const from={film:index,players:ensembles[index],comic:index===4?sharedStudio:null};
    const base=layout(stageCanvas);
    const box=bounds;
    for(const canvas of [oldCanvas,front]){
      if(canvas.width!==stageCanvas.width)canvas.width=stageCanvas.width;
      if(canvas.height!==stageCanvas.height)canvas.height=stageCanvas.height;
      geometry.set(canvas,{bounds:box,transform:base});
    }
    const width=box.right-box.left,height=box.bottom+base[5]/base[0];
    const center=box.left+width*.5,mid=box.bottom-height*.5;
    const size=Math.max(width,height*.83);
    const going=direction;
    const hot=front.getContext('2d');
    const take={p:0,object:null,runner:null};
    const type=from.film;
    const via=[
      [759,605,596,367],[728,776,568,499],[600,889,600,598],
      [0,0,0,0],[0,0,0,0],[143,851,300,528]
    ][type];
    const focusX=type===4?455:via[0],focusY=type===4?880:via[1];
    let last=-1;
    function frame(p){
      const focus=ease(p,0,.207),wind=beat(p,.015,.175,.132);
      const cast=ease(p,.164,.36),flight=ease(p,.29,.585),pass=ease(p,.55,.985);
      const grip={x:mix(focusX,via[2],cast),y:mix(focusY,via[3],cast)+54*wind};
      Object.assign(take,{p,focus,wind,cast,flight,grip});
      // After release only the prop needs to move. The runner is the one
      // exception: his rig provides the moving foreground itself.
      if((p<.56||type===3||last<0)&&p!==last){
        const saved={film,players,comic};
        film=type;players=from.players;comic=from.comic;leaving=take;
        try{
          draw(oldCanvas,type,Math.min(7.997,start+p*.79));
          from.comic=comic;
          last=p;
        }finally{
          leaving=null;film=saved.film;players=saved.players;comic=saved.comic;
        }
      }
      hot.resetTransform();hot.clearRect(0,0,front.width,front.height);
      hot.setTransform(...base);
      if(type===4){
        // A turtle vaults from the actual sheet the two artists just drew on.
        const emerge=ease(p,.015,.225);
        const jump=ease(p,.125,.675);
        const out=ease(p,.575,.985);
        const arc=sin(PI*jump);
        const x=mix(448,center+.06*going*width,jump)-going*out*1.12*size;
        const y=mix(824,mid+height*.069,jump)-arc*height*.22+height*.52*out*out;
        const w=emerge*(397+size*(1.85*ease(p,.255,.651)-1.19*out));
        const img=turtleFor(0)(3.4+p,{phase:p*15,run:.7,leap:arc,up:.8,
          turn:-going*(.16+.58*out),tuck:out,look:-going*.55});
        hot.save();hot.translate(x,y+w*.212*ease(p,.07,.37));
        hot.rotate(going*(.29-.38*jump-.48*out));
        hot.drawImage(img,-w/2,-w/2,w,w);hot.restore();
        return;
      }
      if(type===3&&take.runner){
        const {image,x,y,k}=take.runner;
        const run=ease(p,.12,.622),exit=ease(p,.57,.97);
        const z=mix(k,size*1.34,run)*(1-exit*.29);
        const cx=mix(x,center-.169*z,run)-going*exit*size*1.3;
        const cy=mix(y-1.42*k,mid-.045*height,run)+.043*height*sin(p*21)*run;
        hot.drawImage(image,cx-1.2*z,cy-.68*z,z*2.4,z*2.4);
        return;
      }
      const obj=take.object;
      if(!obj)return;
      const isHat=type===0,shaker=type===1,pad=type===2;
      const startX=mix(obj.x,grip.x,focus),startY=mix(obj.y,grip.y,focus);
      const approach=ease(p,.32,.639);
      const radius=[1.41,.84,1.58,0,0,.88][type]*size;
      const x=mix(startX,center+.045*going*width,flight)-going*pass*size*1.36;
      const y=mix(startY,mid,flight)-(isHat||shaker?height*.255:height*.098)*sin(PI*flight)
        +height*(isHat?-.62:pad?.079:.29)*pass;
      const w=mix(mix(obj.w,isHat?298:obj.w*1.21,cast),radius,approach)*(1-.35*pass);
      const angle=mix(obj.a,going*(isHat?.32:shaker?-.61:pad?.055:-.16),cast)
        -going*((isHat?.53:shaker?3.03:pad?.113:.21)*flight+.47*pass);
      // Sparse salt grains follow the shaker out, without a screen overlay.
      if(shaker&&p>.27){
        hot.save();hot.fillStyle='#fffaea';
        for(let i=0;i<32;i++){
          const r=clamp((p-.27)*2.1-(i%10)*.026);
          const sx=via[2]-(.35+.66*sin(i*8))*going*width*r;
          const sy=via[3]-(.36+.32*cos(i*14))*height*r+height*r*r*.82;
          const a=(5+i%6)*(1+2*r);
          hot.globalAlpha=.91*(1-r);hot.fillRect(sx,sy,a,a);
        }
        hot.restore();
      }
      hot.save();hot.translate(x,y);hot.rotate(angle);
      if(isHat)Cast.paintHat(hot,0,0,w,false);
      else{
        const img=prop[obj.key],h=w*img.height/img.width;
        hot.drawImage(img,-w/2,-h/2,w,h);
      }
      hot.restore();
    }
    return frame;
  }
  function draw(canvas,index,time,arrival=null){
    entry=arrival;
    if(index!==film){players=ensembles[index];comic=index===4?sharedStudio:null;film=index}
    c=canvas.getContext('2d');t=time;
    const transform=layout(canvas);
    c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);
    c.save();c.setTransform(...transform);
    if(!Number.isFinite(bounds.floor)||transform[0]<=0){c.restore();return}
    [hat,diner,lab,chase,studio,family][index]();
    c.restore();entry=null;
  }
  return {draw,ready,handoff,prepare,invalidate,warm,prop,metrics,place};
}
