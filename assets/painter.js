// Keep at most one frame in flight and one requested pose. A slow draw must
// never leave a queue of old poses to play back after a skip or a resize.
const stage=(()=>{
  const compact=Math.min(innerWidth,innerHeight)*(devicePixelRatio||1)<960;
  const local=createStage({compact,translate:tr});
  const eligible=location.protocol!=='file:'&&typeof Worker!=='undefined'&&
    typeof OffscreenCanvas!=='undefined'&&typeof createImageBitmap==='function'&&
    typeof FontFace!=='undefined'&&'transferToImageBitmap' in OffscreenCanvas.prototype;
  if(!eligible)return local;
  let thread;
  try{thread=new Worker('assets/paint-worker.js?v=5')}catch{return local}
  let epoch=0,active=false,busy=null,queued=null,settle,timeout;
  const launch=new Promise(resolve=>{settle=resolve});
  const ready=Promise.all([local.ready,launch]);
  function fallback(reason){
    if(!thread)return;
    console.warn('Using main-thread scene renderer:',reason);
    thread.terminate();
    thread=null;
    clearTimeout(timeout);
    const redraw=active;
    active=false;busy=queued=null;
    settle();
    if(redraw){
      sceneChange.clear();
      const canvas=document.querySelector('#billboard:not([hidden]) #posterStage, #home:not([hidden]) #action');
      if(canvas)local.draw(canvas,Number(canvas.closest('[data-film]').dataset.film)-1,Number(canvas.dataset.beat)||0);
    }
  }
  thread.onerror=e=>{e.preventDefault();fallback(e.message)};
  local.ready.then(async()=>{
    if(!thread)return;
    timeout=setTimeout(()=>fallback('initialization timeout'),5000);
    const prop={};
    await Promise.all(Object.entries(local.prop).map(async([key,img])=>{prop[key]=await createImageBitmap(img)}));
    thread?.postMessage({type:'init',prop,compact,words:english?dictionary:{},fonts:english?['latin']:['latin','cyrillic']},Object.values(prop));
  }).catch(err=>fallback(err.message));

  function submit(job){
    if(busy){queued=job;return}
    busy=job;
    job.sent?.();
    thread.postMessage(job.data);
  }
  function display(canvas,image){
    if(canvas.width!==image.width)canvas.width=image.width;
    if(canvas.height!==image.height)canvas.height=image.height;
    const ctx=canvas.getContext('2d');
    ctx.save();ctx.resetTransform();ctx.globalCompositeOperation='copy';
    ctx.drawImage(image,0,0);ctx.restore();
  }
  thread.onmessage=({data:m})=>{
    if(m.type==='failed'){fallback(m.message);return}
    if(m.type==='ready'){
      clearTimeout(timeout);active=true;settle();return;
    }
    const job=busy;
    busy=null;
    if(job&&m.id===epoch){
      for(const [key,image] of Object.entries(m.images))display(job.layers[key],image);
      job.present?.();
    }
    for(const image of Object.values(m.images))image.close();
    if(queued){
      const next=queued;queued=null;
      if(next.data.id===epoch)submit(next);
    }
  };
  function flush(){epoch++;queued=null}
  function draw(canvas,index,time,arrival){
    if(!active||!canvas.id)return local.draw(canvas,index,time,arrival);
    const layout=local.metrics(canvas);
    if(!layout)return;
    submit({data:{type:'pose',id:epoch,index,time,layout},layers:{live:canvas}});
  }
  function handoff(live,old,front,direction){
    if(!active)return local.handoff(live,old,front,direction);
    flush();
    const id=epoch,layout=local.metrics(live);
    if(!layout)return local.handoff(live,old,front,direction);
    const index=Number(live.closest('[data-film]').dataset.film)-1;
    if(index<0||index>=6)return local.handoff(live,old,front,direction);
    const start=Number(live.dataset.beat)||0;
    let begun=false,presented=false;
    const present=()=>{
      if(presented)return;
      presented=true;
      old.style.visibility=front.style.visibility='';
      live.style.opacity=0;
    };
    old.style.visibility=front.style.visibility='hidden';
    const move=(p,enter)=>{
      if(id!==epoch||!active)return;
      const data={type:'transition',id,layout,index,start,direction,p,enter,begin:!begun};
      submit({data,layers:{live,old,front},present,sent:()=>{begun=true}});
    };
    move.remote=true;
    return move;
  }
  return {ready,draw,handoff,flush,get parallel(){return active},
    invalidate(){flush();local.invalidate()},
    prepare(index){if(active)thread.postMessage({type:'prepare',index});else if(!thread)local.prepare(index)},
    warm(){if(!thread)local.warm()}
  };
})();
