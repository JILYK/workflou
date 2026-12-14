// Both background clips stay on native video layers through the handoff.
// Only the full movie player needs a snapshot because it uses one decoder.
const sceneChange=(()=>{
  let cancel=null,performing=false;
  const old=document.createElement('canvas'),front=document.createElement('canvas');
  old.className='old-cast';
  front.className='pass-by';
  front.setAttribute('aria-hidden','true');
  function clear(){
    if(cancel)cancel();
  }
  function frame(source,className){
    const bitmap=document.createElement('canvas');
    bitmap.width=source.videoWidth||source.width;
    bitmap.height=source.videoHeight||source.height;
    bitmap.className=className;
    bitmap.getContext('2d').drawImage(source,0,0);
    return bitmap;
  }
  function layer(parent,className){
    const el=document.createElement('div');
    el.inert=true;
    el.setAttribute('aria-hidden','true');
    el.className=className;
    parent.append(el);
    return el;
  }
  // Keep the text and set in the previous palette until the actor passes the lens.
  function snapshot(root,source){
    const sheet=layer(root,'print-out');
    if(!source){
      const style=getComputedStyle(root);
      for(const token of ['--paper','--contrast','--ink'])sheet.style.setProperty(token,style.getPropertyValue(token));
      sheet.dataset.film=root.dataset.film;
      const header=root.querySelector('header').cloneNode(true);
      for(const node of header.querySelectorAll('[id]')){
        node.removeAttribute('id');
      }
      sheet.append(header);
      layer(sheet,'old-rays');
      const feature=root.querySelector('.feature');
      const copy=feature.cloneNode(true);
      for(const node of copy.querySelectorAll('[id]')){
        if(node.id==='freeze'||node.id==='lineA')node.classList.add('old-'+node.id);
        node.removeAttribute('id');
      }
      copy.removeAttribute('aria-live');
      Object.assign(copy.style,{position:'absolute',margin:'0',left:feature.offsetLeft+'px',
        top:feature.offsetTop+'px',width:feature.offsetWidth+'px',height:feature.offsetHeight+'px'});
      sheet.append(copy);
    }
    return sheet;
  }
  function start(root,{source=null,next=null,back=false,soft=false,release=null}={}){
    clear();
    const canvas=source?$('#action'):$('#posterStage');
    if(reduced.matches||document.hidden||root.hidden||$('dialog[open]')||
      source&&source.readyState<2||!canvas.dataset.beat)return;
    source?.classList.add('retiring');
    const outgoing=soft?source:snapshot(root,source);
    let fade,raf,clock,perform;
    const direction=back?-1:1;
    const duration=soft?330:910;
    if(!soft){
      old.dataset.stage=canvas.id;
      old.style.opacity=1;
      outgoing.append(old);
      root.append(front);
      performing=true;
      perform=stage.handoff(canvas,old,front,direction);
      perform(0);
      if(!perform.remote)canvas.style.opacity=0;
    }
    const end=()=>{
      cancelAnimationFrame(raf);
      clock?.cancel();
      fade?.cancel();
      if(!soft){
        stage.flush?.();
        old.style.visibility=front.style.visibility='';
        outgoing.remove();
        front.remove();
      }
      source?.classList.remove('retiring');
      release?.();
      next?.removeEventListener('loadeddata',play);
      next?.removeEventListener('canplay',play);
      next?.removeEventListener('seeked',play);
      next?.removeEventListener('error',end);
      if(cancel===end){
        cancel=null;performing=false;
        if(!soft){
          root.querySelector(':scope > .feature')?.style.removeProperty('opacity');
          canvas.style.removeProperty('opacity');
        }
        if(!soft&&!root.hidden&&canvas.isConnected){
          const index=Number(root.dataset.film)-1;
          if(index>=0)stage.draw(canvas,index,Number(canvas.dataset.beat)||0);
        }
      }
    };
    cancel=end;
    function play(){
      if(cancel!==end||clock||next&&next.readyState<2)return;
      if(soft){
        clock=outgoing.animate([{opacity:1},{opacity:0}],{duration,easing:'ease-in-out',fill:'both'});
      }else{
        // The entire set changes in the few frames when the hand, prop or
        // character is nearest the viewer. No border and no geometric mask.
        const dissolve=[{opacity:1,offset:0},{opacity:1,offset:.49},
          {opacity:0,offset:.65},{opacity:0,offset:1}];
        const timing={duration,fill:'both'};
        clock=outgoing.animate(dissolve,timing);
        // A slightly translucent lead-in keeps the incoming video composited
        // while the character is still winding up for the throw.
        if(source)fade=source.animate([{opacity:1},{opacity:.987,offset:.49},
          {opacity:0,offset:.65},{opacity:0}],timing);
        const previousTitle=outgoing.querySelector('.feature');
        const newTitle=root.querySelector(':scope > .feature');
        const previousCast=outgoing.querySelector('.old-cast');
        let seen=perform.remote?0:-1;
        const update=()=>{
          if(cancel!==end)return;
          const elapsed=clock.currentTime||0;
          const stamp=Math.round(elapsed*60/1000);
          if(stamp===seen){raf=requestAnimationFrame(update);return}
          seen=stamp;
          const p=Math.min(1,elapsed/duration);
          // Let one title finish before the next becomes readable, including
          // when the moving character only covers one side of a wide display.
          const ramp=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
          if(previousTitle)previousTitle.style.opacity=1-ramp(.385,.53);
          if(newTitle)newTitle.style.opacity=ramp(.57,.775);
          previousCast.style.opacity=1-ramp(.462,.558);
          if(!perform.remote||p>=.55)canvas.style.opacity=ramp(.558,.683);
          const u=Math.min(1,Math.max(0,(p-.67)/.33));
          const arrival={weight:1-u*u*(3-2*u),direction};
          const index=Number(root.dataset.film)-1;
          const enter=p>.55&&p<1&&index>=0?{index,time:Number(canvas.dataset.beat)||0,arrival}:null;
          perform(p,enter);
          if(enter&&!perform.remote)stage.draw(canvas,index,enter.time,arrival);
          raf=requestAnimationFrame(update);
        };
        raf=requestAnimationFrame(update);
      }
      clock.onfinish=end;
    }
    if(next&&next.readyState<2){
      next.addEventListener('loadeddata',play,{once:true});
      next.addEventListener('canplay',play,{once:true});
      next.addEventListener('seeked',play,{once:true});
      next.addEventListener('error',end,{once:true});
    }else play();
  }
  // A dissolve confined to the film area keeps the player buttons stationary.
  function movie(video){
    clear();
    if(reduced.matches||video.readyState<2)return;
    const image=frame(video,'previous-film');
    video.after(image);
    const end=()=>{
      image.remove();
      video.removeEventListener('loadeddata',play);
      video.removeEventListener('error',end);
      if(cancel===end)cancel=null;
    };
    function play(){
      image.animate([{opacity:1},{opacity:0}],{duration:280,easing:'ease-in-out',fill:'both'}).onfinish=end;
    }
    cancel=end;
    video.addEventListener('loadeddata',play,{once:true});
    video.addEventListener('error',end,{once:true});
  }
  window.addEventListener('resize',clear);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',clear);
  return {start,clear,movie,get performing(){return performing}};
})();
