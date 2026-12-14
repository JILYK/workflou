// The same scene functions and rig assets are used on both render paths.
importScripts('stage/rigs.js?v=5','stage/cable.js','scenes.js?v=5');
const live=new OffscreenCanvas(1,1);
const old=new OffscreenCanvas(1,1);
const front=new OffscreenCanvas(1,1);
let engine,transition;

self.onmessage=async({data:m})=>{
  try{
    if(m.type==='init'){
      engine=createStage({remote:true,prop:m.prop,compact:m.compact,translate:s=>m.words[s]??s});
      await Promise.all(m.fonts.map(async file=>{
        const face=new FontFace('onest','url("fonts/onest-'+file+'.woff2")',
          {weight:'100 900',unicodeRange:file==='cyrillic'?'U+0400-052F,U+2116':'U+0000-024F'});
        self.fonts.add(await face.load());
      }));
      engine.warm();
      self.postMessage({type:'ready'});
      return;
    }
    if(m.type==='prepare'){engine.prepare(m.index);return}
    engine.place(live,m.layout);
    const images={};
    if(m.type==='pose'){
      engine.draw(live,m.index,m.time);
      images.live=live.transferToImageBitmap();
    }else{
      if(m.begin)transition=engine.handoff(live,old,front,m.direction,m.start,m.index);
      transition(m.p);
      if(m.p<.56)images.old=old.transferToImageBitmap();
      images.front=front.transferToImageBitmap();
      if(m.enter){
        engine.draw(live,m.enter.index,m.enter.time,m.enter.arrival);
        images.live=live.transferToImageBitmap();
      }
    }
    self.postMessage({type:'frame',id:m.id,images},Object.values(images));
  }catch(error){
    self.postMessage({type:'failed',message:error.message});
  }
};
