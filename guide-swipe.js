/* Native touch/trackpad scrolling; mouse dragging and keyboard use the same slide state. */
(function(root,factory){const mount=factory();if(typeof module==='object'&&module.exports)module.exports=mount;else root.mountGuideSwipe=mount;})(typeof window==='object'?window:globalThis,()=>{
 return function mountGuideSwipe({track,panels,tabs,status}){
  let selected=0,scrollTimer,drag=null,suppressUntil=0,width=track.clientWidth;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=i=>Math.max(0,Math.min(panels.length-1,i));
  function fit(){track.style.height=Math.ceil(panels[selected].getBoundingClientRect().height)+'px';}
  function commit(index){selected=clamp(index);panels.forEach((panel,i)=>{panel.inert=i!==selected;panel.setAttribute('aria-hidden',String(i!==selected));panel.querySelectorAll('[data-guide-direction]').forEach(button=>{button.disabled=button.dataset.guideDirection==='-1'?selected===0:selected===panels.length-1;});});[...tabs.children].forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===selected));tab.tabIndex=i===selected?0:-1;});status.textContent=`${selected+1} / ${panels.length}`;track.dataset.slide=String(selected);fit();const tab=tabs.children[selected];tabs.scrollTo({left:Math.max(0,tab.offsetLeft-(tabs.clientWidth-tab.offsetWidth)/2),behavior:reduced()?'instant':'smooth'});}
  function show(index,instant=false){commit(index);track.scrollTo({left:selected*track.clientWidth,behavior:instant||reduced()?'instant':'smooth'});}
  function settle(){if(!drag&&track.clientWidth)commit(Math.round(track.scrollLeft/track.clientWidth));}
  track.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(settle,140);},{passive:true});
  track.addEventListener('scrollend',settle);
  track.addEventListener('keydown',event=>{if(event.target!==track)return;let next;if(event.key==='ArrowRight')next=selected+1;else if(event.key==='ArrowLeft')next=selected-1;else if(event.key==='Home')next=0;else if(event.key==='End')next=panels.length-1;else return;event.preventDefault();show(next);});
  track.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0||event.target.closest?.('[data-guide-direction]'))return;drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:track.scrollLeft,index:selected,moved:false};});
  track.addEventListener('pointermove',event=>{if(!drag||drag.id!==event.pointerId)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(!drag.moved){if(Math.abs(dx)<8||Math.abs(dx)<=Math.abs(dy))return;drag.moved=true;track.setPointerCapture(event.pointerId);track.classList.add('is-dragging');}event.preventDefault();track.scrollLeft=drag.left-dx;});
  function finish(event,cancel=false){if(!drag||drag.id!==event.pointerId)return;const previous=drag;drag=null;if(!previous.moved)return;track.classList.remove('is-dragging');if(track.hasPointerCapture(event.pointerId))track.releasePointerCapture(event.pointerId);suppressUntil=performance.now()+400;const dx=event.clientX-previous.x;show(previous.index+(!cancel&&Math.abs(dx)>=Math.min(60,track.clientWidth*.18)?dx<0?1:-1:0));}
  track.addEventListener('pointerup',event=>finish(event));track.addEventListener('pointercancel',event=>finish(event,true));track.addEventListener('lostpointercapture',event=>finish(event,true));
  track.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)drag=null;});
  track.addEventListener('dragstart',event=>event.preventDefault());
  track.addEventListener('click',event=>{if(performance.now()<suppressUntil){suppressUntil=0;event.preventDefault();event.stopImmediatePropagation();}},true);
  const resize=()=>{const nextWidth=track.clientWidth;if(width!==nextWidth){width=nextWidth;show(selected,true);}else fit();};
  if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(resize);panels.forEach(panel=>observer.observe(panel));observer.observe(track);}else window.addEventListener('resize',resize);
  panels.forEach(panel=>panel.querySelectorAll('img').forEach(image=>image.addEventListener('load',fit)));
  panels.forEach(panel=>panel.querySelectorAll('[data-guide-direction]').forEach(button=>button.addEventListener('click',()=>{if(button.disabled)return;const direction=button.dataset.guideDirection;show(selected+Number(direction));const target=[...panels[selected].querySelectorAll('[data-guide-direction]')].find(control=>control.dataset.guideDirection===direction);(target&&!target.disabled?target:track).focus({preventScroll:true});})));
  commit(0);return {show,get selected(){return selected;}};
 };
});
