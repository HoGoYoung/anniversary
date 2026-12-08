(() => {
  const dialog=document.createElement('dialog');dialog.className='photo-viewer';dialog.setAttribute('aria-label','照片大图查看');
  dialog.innerHTML='<div class="viewer-toolbar"><span class="viewer-counter" aria-live="polite"></span><div class="viewer-actions"><button type="button" data-action="out" aria-label="缩小">−</button><button type="button" data-action="reset" aria-label="恢复适合窗口的大小">100%</button><button type="button" data-action="in" aria-label="放大">＋</button><button type="button" data-action="close" aria-label="关闭大图">×</button></div></div><div class="viewer-canvas"><img class="viewer-image" alt="" draggable="false"></div><button type="button" class="viewer-prev" aria-label="上一张照片">‹</button><button type="button" class="viewer-next" aria-label="下一张照片">›</button><div class="viewer-caption"></div><div class="viewer-hint">滚轮或 ＋ / − 缩放 · 放大后拖动查看 · 双击恢复 · Esc 关闭</div>';
  document.body.append(dialog);
  const canvas=dialog.querySelector('.viewer-canvas'),image=dialog.querySelector('.viewer-image'),counter=dialog.querySelector('.viewer-counter'),reset=dialog.querySelector('[data-action="reset"]');
  let photos=[],index=0,zoom=1,x=0,y=0,trigger=null,previousOverflow='',drag=null;
  function transform(){image.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')';reset.textContent=Math.round(zoom*100)+'%';canvas.classList.toggle('zoomed',zoom>1);}
  function scale(value){zoom=Math.max(1,Math.min(5,value));if(zoom===1)x=y=0;transform();}
  function display(){zoom=1;x=y=0;image.src=photos[index].src;image.alt=photos[index].alt||'我们的回忆';counter.textContent=(index+1)+' / '+photos.length;dialog.querySelector('.viewer-caption').textContent=photos[index].caption;dialog.querySelector('.viewer-prev').disabled=index===0;dialog.querySelector('.viewer-next').disabled=index===photos.length-1;transform();}
  function move(delta){const next=index+delta;if(next<0||next>=photos.length)return;index=next;display();}
  function open(img){
    if(dialog.open)return;
    trigger=img;const scope=img.closest('.trip-dialog,.scene')||document.querySelector('#stage');
    const images=[...scope.querySelectorAll('img')].filter(el=>el.getBoundingClientRect().width>0);
    photos=images.map(el=>({src:el.currentSrc||el.src,alt:el.alt,caption:el.closest('figure')?.querySelector('figcaption')?.textContent||el.alt||'我们的回忆'}));
    index=images.indexOf(img);if(index<0)return;
    previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';display();dialog.showModal();
  }
  // Capture the photo click before chapter navigation or the travel cover button handles it.
  document.addEventListener('click',event=>{const img=event.target.closest('img');if(!img||dialog.contains(img)||!img.closest('#stage,.trip-dialog'))return;event.preventDefault();event.stopImmediatePropagation();open(img);},true);
  document.addEventListener('keydown',event=>{if(dialog.open)return;if((event.key==='Enter'||event.key===' ')&&event.target.matches('img[data-photo-preview]')){event.preventDefault();event.stopImmediatePropagation();open(event.target);}},true);
  dialog.addEventListener('keydown',event=>{event.stopPropagation();if(event.key==='ArrowLeft'){event.preventDefault();move(-1);}if(event.key==='ArrowRight'){event.preventDefault();move(1);}if(event.key==='+'||event.key==='='){event.preventDefault();scale(zoom+.25);}if(event.key==='-'){event.preventDefault();scale(zoom-.25);}if(event.key==='0'){event.preventDefault();scale(1);}});
  dialog.querySelector('[data-action="close"]').onclick=()=>dialog.close();
  dialog.querySelector('[data-action="in"]').onclick=()=>scale(zoom+.25);dialog.querySelector('[data-action="out"]').onclick=()=>scale(zoom-.25);reset.onclick=()=>scale(1);
  dialog.querySelector('.viewer-prev').onclick=()=>move(-1);dialog.querySelector('.viewer-next').onclick=()=>move(1);
  canvas.addEventListener('wheel',event=>{event.preventDefault();scale(zoom+(event.deltaY<0?.2:-.2));},{passive:false});
  image.ondblclick=event=>{event.preventDefault();scale(zoom===1?2:1);};
  image.onpointerdown=event=>{if(zoom<=1)return;event.preventDefault();drag={id:event.pointerId,sx:event.clientX,sy:event.clientY,x,y};image.setPointerCapture(event.pointerId);};
  image.onpointermove=event=>{if(!drag||drag.id!==event.pointerId)return;x=drag.x+event.clientX-drag.sx;y=drag.y+event.clientY-drag.sy;transform();};
  image.onpointerup=image.onpointercancel=()=>{drag=null;};
  canvas.onclick=event=>{if(event.target===canvas)dialog.close();};
  dialog.addEventListener('click',event=>{event.stopPropagation();if(event.target===dialog)dialog.close();});
  dialog.addEventListener('dblclick',event=>event.stopPropagation());
  dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;image.removeAttribute('src');drag=null;if(trigger?.isConnected)trigger.focus({preventScroll:true});});
  function enhance(){document.querySelectorAll('#stage img,.trip-dialog img').forEach(img=>{if(img.dataset.photoPreview)return;img.dataset.photoPreview='true';img.title='点击放大查看';if(!img.closest('button,a')){img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',(img.alt||'照片')+'，点击放大查看');}});}
  const observer=new MutationObserver(enhance);observer.observe(document.querySelector('#stage'),{childList:true,subtree:true});const trip=document.querySelector('.trip-dialog');if(trip)observer.observe(trip,{childList:true,subtree:true});enhance();
})();
