// 可在此替换纪念日期、信件和旅行文字。
const CONFIG={start:'2025-12-10T00:00:00+08:00',letter:"亲爱的珊珊宝：\n\n一周年快乐。\n\n想认真给你写一封信的时候，才发现这一年有好多小小的瞬间，平时不觉得特别，回想起来，却都舍不得忘。\n\n比如巽寮湾的海风，长沙夜晚的灯火，还有我们站在一起，对着镜头笑的样子。以前看照片，总会先看风景；现在再翻到这些照片，我常常第一眼就去找你。\n\n很喜欢和你一起旅行。去陌生的地方，看看江边的夜色，走进山里的绿荫，再找些好吃的，把一天慢慢过完。两杯奶茶摆在一起，就像一个小小的提醒：真好，这次也是和你。\n\n但我想珍藏的，也不只有旅行。还有那些没有拍成照片、没有特意记下日期的日常。因为有你，普通的一天也会变得值得期待。很多时候，我想要的幸福其实很简单——有好看的风景可以拉着你一起看，有好吃的东西可以分给你，有话想说的时候，知道可以说给你听。\n\n这一年，谢谢你和我一起，把“我”慢慢变成了“我们”。我不一定每次都能把心意表达得很好，但我想继续学着更懂你，认真听你说话，也把喜欢放进平时的小事里。开心的时候陪你笑，累的时候给你依靠，有分歧的时候，也记得好好说话、好好拥抱。\n\n做这份礼物的时候，我把我们的回忆一页一页放进去，越整理，越觉得一年过得好快。原来我们已经一起走过这么多地方，又还有那么多地方想一起去。\n\n下一次去哪里，还可以慢慢商量。可以再去看海，也可以只是找个天气好的下午，牵着手散散步。只要身边是你，我就会期待出发。\n\n希望以后再翻开这份礼物，我们会笑着说：“你看，这是我们的第一年。”然后再往后翻，还有第二年、第三年，还有好多新的照片和故事。\n\n珊珊宝，一周年快乐。\n这一年的喜欢，我认真收好了。\n往后的喜欢，也想一天一天，慢慢告诉你。\n\n爱你的羊乖乖"};
const trips={xunliao:{name:'惠州巽寮湾',text:'属于我们的海边回忆，留在这里。\n\n旅行照片和故事，待补充。'},changsha:{name:'长沙',text:'属于我们的长沙记忆，留在这里。\n\n旅行照片和故事，待补充。'}};
trips.xunliao.cover='assets/xunliao/封面-jpg-web.jpg';
trips.xunliao.photos=[{"src":"assets/xunliao/磨子石1-jpg-web.jpg","label":"磨子石1"},{"src":"assets/xunliao/磨子石2-jpg-web.jpg","label":"磨子石2"},{"src":"assets/xunliao/磨子石3-jpg-web.jpg","label":"磨子石3"},{"src":"assets/xunliao/磨子石4-jpg-web.jpg","label":"磨子石4"},{"src":"assets/xunliao/磨子石5-jpg-web.jpg","label":"磨子石5"},{"src":"assets/xunliao/大桥-jpg-web.jpg","label":"大桥"},{"src":"assets/xunliao/路边-jpg-web.jpg","label":"路边"},{"src":"assets/xunliao/路边1-jpg-web.jpg","label":"路边1"},{"src":"assets/xunliao/夜市-jpg-web.jpg","label":"夜市"},{"src":"assets/xunliao/合照1-png-web.jpg","label":"合照1"},{"src":"assets/xunliao/合照2-png-web.jpg","label":"合照2"},{"src":"assets/xunliao/合照3-png-web.jpg","label":"合照3"},{"src":"assets/xunliao/合照4-png-web.jpg","label":"合照4"},{"src":"assets/xunliao/食物1-jpg-web.jpg","label":"食物1"},{"src":"assets/xunliao/食物2-png-web.jpg","label":"食物2"},{"src":"assets/xunliao/食物3-png-web.jpg","label":"食物3"},{"src":"assets/xunliao/烟花-png-web.jpg","label":"烟花"}];
trips.xunliao.text='属于我们的海边回忆，留在这里。\n\n旅行故事，待补充。';

trips.changsha.cover='assets/changsha/橘子洲-jpg-web.jpg';
trips.changsha.photos=[{"src":"assets/changsha/美食1-jpg-web.jpg","label":"美食1"},{"src":"assets/changsha/美食2-jpg-web.jpg","label":"美食2"},{"src":"assets/changsha/雕像-jpg-web.jpg","label":"雕像"},{"src":"assets/changsha/合照1-png-web.jpg","label":"合照1"},{"src":"assets/changsha/合照2-png-web.jpg","label":"合照2"},{"src":"assets/changsha/封面-jpg-web.jpg","label":"杜甫江阁"},{"src":"assets/changsha/橘子洲-jpg-web.jpg","label":"橘子洲"},{"src":"assets/changsha/夜景1-jpg-web.jpg","label":"夜景1"},{"src":"assets/changsha/夜景2-jpg-web.jpg","label":"夜景2"},{"src":"assets/changsha/夜景3-jpg-web.jpg","label":"夜景3"},{"src":"assets/changsha/爱晚亭-jpg-web.jpg","label":"爱晚亭"},{"src":"assets/changsha/夜景4-jpg-web.jpg","label":"夜景4"},{"src":"assets/changsha/奶茶-jpg-web.jpg","label":"奶茶"},{"src":"assets/changsha/奶茶2-jpg-web.jpg","label":"奶茶2"}];
const titles=['礼物','在一起的时间','和你的日常','旅行的城市','我镜头下的你','想对你说','回忆成心'];
let current=0,opening=false,navTimer=null,giftTimer=null,letterTimer=null,cameraTimer=null,lastFocus=null,giftReveal=null,pageAnimation=null,turning=false;
const stage=document.querySelector('#stage');
const card=label=>`<div class="polaroid"><div class="photo">♡</div><div class="caption">${label}</div></div>`;
const heading=(en,title,sub)=>`<div class="eyebrow">${en}</div><h1>${title}</h1><p>${sub}</p>`;
const travelCard=id=>`<button class="polaroid travel-card ${trips[id].cover?'xunliao-cover-card':''}" onclick="openTrip('${id}',this)" aria-label="查看${trips[id].name}的旅行回忆"><div class="photo">${trips[id].cover?`<img class="trip-cover" src="${trips[id].cover}" alt="${trips[id].name}旅行封面" decoding="async">`:'♡'}</div><div class="caption">${trips[id].name}</div></button>`;
function show(i,keepGiftReveal=false){
 if(pageAnimation){pageAnimation.cancel();pageAnimation=null;}turning=false;
 if(!keepGiftReveal&&giftReveal){giftReveal.getAnimations().forEach(a=>a.cancel());giftReveal.remove();giftReveal=null;}
 clearTimeout(navTimer);clearTimeout(giftTimer);clearTimeout(letterTimer);clearTimeout(cameraTimer);
 current=Math.max(0,Math.min(titles.length-1,i));opening=false;
 const pages=[
 ()=>`${heading('A LITTLE GIFT, A LOT OF LOVE','把这一年的喜欢，<br>都装进这里。','羊乖乖 & 珊珊宝 · 一周年纪念')}<button class="gift" aria-label="拆开周年礼物" onclick="openGift(this)"><span class="spark s1">✧</span><span class="spark s2">✧</span><span class="box"></span><span class="lid"></span><span class="tag">for you ♡</span></button><div class="hint">轻轻点开，故事从这里开始</div><div class="tiny">Just a little something, for my favorite person.</div>`,
 ()=>`${heading('CHAPTER 01 / OUR TIME','羊乖乖 <em>&</em> 珊珊宝','从 12 月 10 日开始，平凡的时间有了特别的意义。')}<div class="counter" id="counter"></div><p>每一秒，都在继续喜欢你。</p><div class="tiny">Together is my favorite place to be.</div>`,
 ()=>`${heading('CHAPTER 02 / DAYS WITH YOU','和你，把日常过成浪漫','一杯茶，一餐饭，一段并肩走过的路。')}<div class="moments-gallery"><figure class="moment-card"><img src="assets/moments/江边喝茶-jpg-web.jpg" alt="江边喝茶" decoding="async"><figcaption>江风轻轻吹，与你慢慢喝一杯。</figcaption></figure><figure class="moment-card"><img src="assets/moments/江边野餐-jpg-web.jpg" alt="江边野餐" decoding="async"><figcaption>把喜欢的滋味，和你一起分享。</figcaption></figure><figure class="moment-card"><img src="assets/moments/云台花园漫步-jpg-web.jpg" alt="云台花园漫步" decoding="async"><figcaption>陪你走过花间，把春天记在心里。</figcaption></figure><figure class="moment-card"><img src="assets/moments/沙面岛漫步-jpg-web.jpg" alt="沙面岛漫步" decoding="async"><figcaption>树影摇晃，只想和你再走慢一点。</figcaption></figure><figure class="moment-card"><img src="assets/daily/四海城-jpg-web.jpg" alt="四海城闲逛" decoding="async"><figcaption>灯火渐亮，和你闲逛也满心欢喜。</figcaption></figure></div>`,
 ()=>`${heading('CHAPTER 03 / FARTHER WITH YOU','下一站，还是和你','一起走过的城市，会成为记忆里温柔的坐标。')}<div class="cards travel-cards">${travelCard('xunliao')}${travelCard('changsha')}</div>`,
 ()=>`${heading('CHAPTER 04 / THROUGH MY LENS','我镜头下的你','每一次按下快门，都是一次心动。')}<div id="camera-stage"><button class="camera" onclick="openCamera(this)" aria-label="按下快门，展开照片"><span class="camera-top"></span><span class="camera-flash"></span><span class="camera-lens"></span><span class="camera-brand">FOR YOU</span></button><p>轻触相机，收藏镜头里的你</p></div>`,
 ()=>`${heading('CHAPTER 05 / DEAR YOU','有些话，想慢慢说给你听','把没说出口的喜欢，写成一封信。')}<div id="mail"><button class="envelope" onclick="openLetter()" aria-label="打开完整信件"><span class="peek">给我最喜欢的你……</span><span class="seal">♡</span></button><p>轻触信封，读一读我的心意</p></div>`,
 ()=>`${heading('CHAPTER 06 / ALL OF US','原来每一片回忆，都是你。','散落的日常，慢慢拼成了我们的模样。')}<div class="heart" id="heart"></div><div class="finish">One year down. Forever to go.</div><button class="next" onclick="show(0)">再拆一次礼物 ♡</button>`
 ];
 stage.classList.toggle('finale-stage',current===6);
 stage.innerHTML=`<section class="scene">${pages[current]()}</section>`;
 document.querySelector('#dots').innerHTML=titles.map((t,j)=>`<button class="${current===j?'active':''}" aria-label="${t}" ${current===j?'aria-current="step"':''} onclick="show(${j})"></button>`).join('');
 document.querySelector('#page').textContent=`0${current+1} / 0${titles.length}`;
 if(current===1)tick();if(current===6)buildHeart();
}
function openGift(el){
 if(opening||!el)return;opening=true;
 tapAnimations.get(stage)?.cancel();
 el.classList.add('open');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rect=el.querySelector('.box').getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top;
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))/0.48;
 const glow=document.createElement('div');glow.className='gift-reveal';glow.setAttribute('aria-hidden','true');
 Object.assign(glow.style,{width:radius*2+'px',height:radius*2+'px',left:x-radius+'px',top:y-radius+'px'});
 document.body.append(glow);giftReveal=glow;
 const duration=reduced?250:600;
 const lid=el.querySelector('.lid').animate(reduced?[{opacity:1},{opacity:0}]:[{transform:'translateY(0) rotate(0deg)',opacity:1,offset:0},{transform:'translateY(-72px) rotate(-12deg)',opacity:1,offset:.55},{transform:'translateY(-110px) rotate(-17deg)',opacity:0,offset:1}],{duration,easing:'ease-in-out',fill:'both'});
 const bloom=glow.animate(reduced?[{opacity:0},{opacity:1}]:[{transform:'scale(0)',opacity:0,offset:0},{transform:'scale(.04)',opacity:.8,offset:.35},{transform:'scale(1)',opacity:1,offset:1}],{duration,easing:'ease-in-out',fill:'both'});
 lid.startTime=bloom.startTime=document.timeline.currentTime;
 bloom.onfinish=()=>{
  if(giftReveal!==glow||current!==0)return;
  show(1,true);
  stage.querySelector('.scene').style.animationDuration=reduced?'0s':'300ms';
  const fade=glow.animate([{opacity:1},{opacity:0}],{duration:reduced?200:300,easing:'ease-in-out',fill:'forwards'});
  fade.onfinish=()=>{glow.remove();if(giftReveal===glow)giftReveal=null;};
 };
}

function tick(){const el=document.querySelector('#counter');if(!el)return;const s=Math.max(0,Math.floor((Date.now()-new Date(CONFIG.start))/1000));el.innerHTML=[['天',Math.floor(s/86400)],['时',Math.floor(s/3600)%24],['分',Math.floor(s/60)%60],['秒',s%60]].map(([l,v])=>`<div><b>${String(v).padStart(2,'0')}</b><small>${l}</small></div>`).join('')}
function openLetter(){
 const mail=document.querySelector('#mail');if(!mail||mail.classList.contains('opening-letter'))return;
 mail.classList.add('opening-letter');mail.querySelector('button').disabled=true;
 letterTimer=setTimeout(()=>{
  if(current!==5)return;
  mail.innerHTML='<article class="letter lined-letter" aria-label="给珊珊宝的信"><div class="letter-scroll" tabindex="0" role="region" aria-label="信件正文，在此上下滑动阅读"><p></p></div><div class="letter-swipe-zone" aria-label="按住这里上下拖动阅读" role="presentation"><span>上下滑动</span><i></i></div><div class="letter-reading-controls"><button type="button" class="letter-read-up" aria-label="向上阅读一段">上一段</button><span class="letter-progress" aria-live="polite">上滑信纸，继续阅读</span><button type="button" class="letter-read-down" aria-label="向下阅读一段">继续读</button></div></article>';
  mail.querySelector('p').textContent=CONFIG.letter;
  const reader=mail.querySelector('.letter-scroll'),zone=mail.querySelector('.letter-swipe-zone'),up=mail.querySelector('.letter-read-up'),down=mail.querySelector('.letter-read-down'),progress=mail.querySelector('.letter-progress');
  const update=()=>{const max=reader.scrollHeight-reader.clientHeight;up.disabled=reader.scrollTop<=1;down.disabled=reader.scrollTop>=max-1;progress.textContent=max<=0?'已读完这封信':reader.scrollTop>=max-1?'这一封喜欢，已读到最后':Math.round(reader.scrollTop/max*100)+'% · 上滑继续读';};
  reader.addEventListener('scroll',update,{passive:true});
  const step=dir=>{reader.scrollTop+=dir*Math.max(120,reader.clientHeight*.7);update();};up.onclick=()=>step(-1);down.onclick=()=>step(1);
  let swipe=null;zone.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();swipe={id:e.pointerId,y:e.clientY,top:reader.scrollTop};zone.setPointerCapture(e.pointerId);});zone.addEventListener('pointermove',e=>{if(!swipe||swipe.id!==e.pointerId)return;reader.scrollTop=swipe.top+swipe.y-e.clientY;update();});zone.addEventListener('pointerup',()=>swipe=null);zone.addEventListener('pointercancel',()=>swipe=null);
  reader.addEventListener('pointerdown',e=>e.stopPropagation());reader.addEventListener('click',e=>e.stopPropagation());requestAnimationFrame(update);
 },650);
}
const tripDialog=document.createElement('dialog');tripDialog.className='trip-dialog';tripDialog.setAttribute('aria-labelledby','trip-title');
tripDialog.innerHTML='<button class="dialog-close" aria-label="关闭旅行回忆">×</button><div class="trip-layout"><div class="trip-photo" aria-label="旅行照片待补充"><span>♡</span><small>旅行照片 · 待补充</small></div><div class="trip-copy"><div class="eyebrow">OUR LITTLE JOURNEY</div><h2 id="trip-title"></h2><p id="trip-text"></p></div></div>';
const tripTemplate=tripDialog.innerHTML;
document.body.append(tripDialog);
function openTrip(id,trigger){
 clearTimeout(navTimer);lastFocus=trigger;
 tripDialog.classList.toggle('trip-book',Boolean(trips[id].photos));
 tripDialog.innerHTML=tripTemplate;
 tripDialog.querySelector('.dialog-close').onclick=()=>tripDialog.close();
 if(trips[id].photos){activeBookId=id;bookPage=0;renderTripBook();tripDialog.showModal();tripDialog.scrollTop=0;return;}
 const trip=trips[id],frame=tripDialog.querySelector('.trip-photo');
 document.querySelector('#trip-title').textContent=trip.name;
 document.querySelector('#trip-text').textContent=trip.text;
 frame.classList.toggle('trip-gallery',Boolean(trip.photos));
 frame.setAttribute('aria-label',trip.photos?trip.name+'旅行相册，共'+trip.photos.length+'张照片':'旅行照片待补充');
 if(trip.photos){
  frame.setAttribute('tabindex','0');
  frame.innerHTML=trip.photos.map((photo,i)=>'<figure class="trip-gallery-item" style="--photo-delay:'+Math.min(i*.06,.45)+'s"><img src="'+photo.src+'" alt="'+photo.label+'" loading="'+(i<2?'eager':'lazy')+'" decoding="async"></figure>').join('');
 }else{frame.removeAttribute('tabindex');frame.innerHTML='<span>♡</span><small>旅行照片 · 待补充</small>';}
 tripDialog.showModal();frame.scrollTop=0;tripDialog.scrollTop=0;
}

tripDialog.querySelector('.dialog-close').onclick=()=>tripDialog.close();
tripDialog.addEventListener('click',e=>{if(e.target===tripDialog){const r=tripDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)tripDialog.close()}});
tripDialog.addEventListener('close',()=>{lastFocus?.focus();lastFocus=null});
// The left and right halves navigate chapters; embedded controls keep their own actions.
const interactive=target=>target.closest('button,a,input,textarea,select,dialog,.camera-album,.lined-letter,img');
document.addEventListener('click',e=>{
 clearTimeout(navTimer);if(tripDialog.open||document.querySelector('.photo-viewer[open]')||interactive(e.target)||e.detail>1||turning)return;
 if(e.clientX<innerWidth/2){if(current>0)turnPage(current-1);}
 else if(current===0)openGift(document.querySelector('.gift'));else if(current<titles.length-1)turnPage(current+1);
});
document.addEventListener('keydown',e=>{if(tripDialog.open||document.querySelector('.photo-viewer[open]')||interactive(e.target))return;if(e.key==='ArrowRight'){e.preventDefault();if(current===0)openGift(document.querySelector('.gift'));else turnPage(current+1);}if(e.key==='ArrowLeft'){e.preventDefault();turnPage(current-1);}});
setInterval(tick,1000);show(0);

const heartPhotos=[{"src":"assets/camera/照片1-png-web.jpg","ratio":0.75,"couple":false},{"src":"assets/camera/照片2-png-web.jpg","ratio":0.75,"couple":false},{"src":"assets/camera/照片4-png-web.jpg","ratio":0.5618649133293485,"couple":false},{"src":"assets/camera/照片5-png-web.jpg","ratio":1.7768331562167907,"couple":false},{"src":"assets/camera/照片6-jpg-web.jpg","ratio":1.7768331562167907,"couple":false},{"src":"assets/camera/照片6-png-web.jpg","ratio":0.562799043062201,"couple":false},{"src":"assets/camera/照片7-png-web.jpg","ratio":0.5811550151975684,"couple":false},{"src":"assets/camera/照片8-png-web.jpg","ratio":1.7797872340425531,"couple":false},{"src":"assets/changsha/爱晚亭-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/雕像-jpg-web.jpg","ratio":0.5625,"couple":false},{"src":"assets/changsha/封面-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/合照1-png-web.jpg","ratio":1.7768331562167907,"couple":true},{"src":"assets/changsha/合照2-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/changsha/橘子洲-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/毛-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/美食1-jpg-web.jpg","ratio":1,"couple":false},{"src":"assets/changsha/美食2-jpg-web.jpg","ratio":1,"couple":false},{"src":"assets/changsha/奶茶-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/changsha/奶茶2-jpg-web.jpg","ratio":0.5625,"couple":false},{"src":"assets/changsha/夜景1-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/夜景2-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/夜景3-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/changsha/夜景4-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/大桥-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/封面-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/合照1-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/xunliao/合照2-png-web.jpg","ratio":1.3311867525298988,"couple":true},{"src":"assets/xunliao/合照3-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/xunliao/合照4-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/xunliao/路边-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/路边1-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/磨子石1-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/磨子石2-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/磨子石3-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/磨子石4-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/磨子石5-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/xunliao/食物1-jpg-web.jpg","ratio":1.7671232876712328,"couple":false},{"src":"assets/xunliao/食物2-png-web.jpg","ratio":0.8002853067047075,"couple":false},{"src":"assets/xunliao/食物3-png-web.jpg","ratio":0.8002853067047075,"couple":false},{"src":"assets/xunliao/烟花-png-web.jpg","ratio":1.7768331562167907,"couple":false},{"src":"assets/xunliao/夜市-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/couples/1-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/couples/2-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/couples/3-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/couples/4-png-web.jpg","ratio":0.75,"couple":true},{"src":"assets/couples/5-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/couples/6-png-web.jpg","ratio":1.7768331562167907,"couple":true},{"src":"assets/couples/7-png-web.jpg","ratio":1.7768331562167907,"couple":true},{"src":"assets/couples/8-png-web.jpg","ratio":1.7768331562167907,"couple":true},{"src":"assets/couples/10-png-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/couples/11-jpg-web.jpg","ratio":1.3333333333333333,"couple":true},{"src":"assets/couples/12-jpg-web.jpg","ratio":0.562799043062201,"couple":true},{"src":"assets/couples/13-jpg-web.jpg","ratio":0.562799043062201,"couple":true},{"src":"assets/couples/14-jpg-web.jpg","ratio":0.562799043062201,"couple":true},{"src":"assets/couples/15-jpg-web.jpg","ratio":1.7768331562167907,"couple":true},{"src":"assets/daily/大学城-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/江边-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/金融城-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/牛排-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/沙面岛2-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/五羊-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/小蛋糕-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/小蛋糕2-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/云台花园-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/草莓雪冰-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/二沙岛-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/沙面岛-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/野餐-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/云台花园2-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/四海城-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/江边2-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/江边3-jpg-web.jpg","ratio":1.7777777777777777,"couple":false},{"src":"assets/daily/云台花园3-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/夜景-jpg-web.jpg","ratio":1.3333333333333333,"couple":false},{"src":"assets/daily/琶洲-jpg-web.jpg","ratio":1.7777777777777777,"couple":false}];
function buildHeart(){
 const heart=document.querySelector('#heart');
 heart.setAttribute('role','img');heart.setAttribute('aria-label','五种准确比例的照片紧密排列成爱心');
 // Justified rows: solve height from the sum of original aspect ratios.
 // Width and height use the same coordinate system, so no photo is stretched.
 const ratios=[1,16/9,9/16,3/4,4/3],names=['1:1','16:9','9:16','3:4','4:3'];
 const specs=[
 {w:.28,x:.13,ids:[3,1,2],top:true},
 {w:.28,x:.59,ids:[4,2,0],top:true},
 ...[ [.84,9],[.98,10],[1,10],[.96,9],[.85,8],[.70,6],[.55,5],[.40,4],[.27,3],[.16,3],[.075,2] ].map(([w,count],r)=>({w,ids:Array.from({length:count},(_,c)=>(r+c*3)%5)}))
 ];
 const gap=.0035,tiles=[];let y=0,topHeight=0;
 specs.forEach((row,r)=>{
 const h=(row.w-gap*(row.ids.length-1))/row.ids.reduce((sum,id)=>sum+ratios[id],0);
 if(r===2)y=topHeight+gap;
 let x=row.x??(1-row.w)/2;
 row.ids.forEach((id,c)=>{
 const w=h*ratios[id];tiles.push({x,y,w,h,id,edge:row.top||c===0||c===row.ids.length-1,r,c});x+=w+gap;
 });
 if(row.top)topHeight=Math.max(topHeight,h);else y+=h+gap;
 });
 let total=y-gap;
 heart.style.aspectRatio=String(1/total);
 heart.style.setProperty('--heart-ratio',String(1/total));
 const photoSlots=new Map(),usedPhotos=new Set();
 // Fill the perimeter with couples before placing any other photos.
 const assignPhotos=(photoFilter,tileFilter)=>{
  const candidates=[];
  heartPhotos.forEach((photo,p)=>{if(usedPhotos.has(p)||!photoFilter(photo))return;tiles.forEach((tile,i)=>{if(!photoSlots.has(i)&&tileFilter(tile))candidates.push({p,i,error:Math.abs(Math.log(photo.ratio/(tile.w/tile.h))),order:(i*37)%tiles.length});});});
  candidates.sort((a,b)=>a.error-b.error||a.order-b.order);
  for(const match of candidates){if(usedPhotos.has(match.p)||photoSlots.has(match.i))continue;photoSlots.set(match.i,heartPhotos[match.p]);usedPhotos.add(match.p);}
 };
 assignPhotos(photo=>photo.couple,tile=>tile.edge);
 assignPhotos(photo=>photo.couple,tile=>!tile.edge);
 assignPhotos(photo=>!photo.couple,()=>true);
 // Balance row heights and prevent a landscape from dominating a narrow row.
 const rowMembers=specs.map((_,r)=>tiles.map((t,i)=>t.r===r?i:-1).filter(i=>i>=0));
 const layoutCost=()=>{
  const heights=rowMembers.map((members,r)=>(specs[r].w-gap*(members.length-1))/members.reduce((sum,i)=>sum+photoSlots.get(i).ratio,0));
  const fullHeight=Math.max(heights[0],heights[1])+heights.slice(2).reduce((a,b)=>a+b,0)+gap*(specs.length-2);
  let cost=24*(fullHeight-.74)**2;
  rowMembers.forEach((members,r)=>{const h=heights[r];cost+=2*Math.max(0,h-.085)**2;for(const i of members){const p=photoSlots.get(i),w=h*p.ratio;cost+=65*Math.max(0,w-(p.couple?.15:.105))**2;}});
  return cost;
 };
 let bestCost=layoutCost();
 for(let pass=0;pass<4;pass++){
  let improved=false;
  for(let a=0;a<tiles.length;a++)for(let b=a+1;b<tiles.length;b++){
   const p=photoSlots.get(a),q=photoSlots.get(b);
   if(tiles[a].r===tiles[b].r||p.couple!==q.couple)continue;
   photoSlots.set(a,q);photoSlots.set(b,p);const cost=layoutCost();
   if(cost<bestCost-1e-10){bestCost=cost;improved=true;}else{photoSlots.set(a,p);photoSlots.set(b,q);}
  }
  if(!improved)break;
 }
 // Rebuild each row using the actual photo ratios, rather than preset frames.
 let rowY=0,lobeHeight=0;
 specs.forEach((row,r)=>{
  const members=tiles.map((tile,i)=>({tile,i})).filter(({tile})=>tile.r===r);
  const sum=members.reduce((n,{tile,i})=>n+(photoSlots.get(i)?.ratio??ratios[tile.id]),0);
  const height=(row.w-gap*(members.length-1))/sum;
  if(r===2)rowY=lobeHeight+gap;
  let left=row.x??(1-row.w)/2;
  for(const {tile,i} of members){const ratio=photoSlots.get(i)?.ratio??ratios[tile.id];Object.assign(tile,{x:left,y:row.top?0:rowY,w:height*ratio,h:height});left+=tile.w+gap;}
  if(row.top)lobeHeight=Math.max(lobeHeight,height);else rowY+=height+gap;
 });
 // Align the bases of the two lobes above the first continuous row.
 tiles.filter(t=>t.r<2).forEach(t=>t.y=lobeHeight-t.h);
 total=rowY-gap;
 heart.style.aspectRatio=String(1/total);
 heart.style.setProperty('--heart-ratio',String(1/total));

 // Exposed top edges include the inward notch between the two lobes.
 const outline=tiles.filter(t=>t.edge||(t.r===2&&t.x<.59&&t.x+t.w>.41));
 outline.sort((a,b)=>Math.atan2(a.y+a.h/2-total*.42,a.x+a.w/2-.5)-Math.atan2(b.y+b.h/2-total*.42,b.x+b.w/2-.5));
 const delays=new Map(outline.map((t,i)=>[t,i*.11]));let inside=0;
 tiles.forEach(t=>{if(!delays.has(t))delays.set(t,outline.length*.11+1+inside++*.09)});

 heart.setAttribute('aria-label','爱心照片墙，已放入'+photoSlots.size+'张照片，另有'+(tiles.length-photoSlots.size)+'个空白位置');
 heart.innerHTML=tiles.map((t,i)=>'<div class="heart-card ratio-tile" data-ratio="'+names[t.id]+'" style="left:'+t.x*100+'%;top:'+t.y/total*100+'%;width:'+t.w*100+'%;height:'+t.h/total*100+'%;--delay:'+delays.get(t)+'s;--tint:'+['#dcb3bf','#e6c4cb','#d7aab8','#eed3d5','#dfbac2'][(i*3+t.r)%5]+'"><span class="memory-photo">'+(photoSlots.has(i)?'<img src="'+photoSlots.get(i).src+'" alt="我们的回忆 '+(i+1)+'" decoding="async">':'')+'</span></div>').join('');
 document.querySelector('.heart-replay')?.remove();const replay=document.createElement('button');replay.className='back heart-replay';replay.textContent='再看一次拼成爱心 ♡';replay.onclick=buildHeart;heart.after(replay);
}

const cameraNotes=[["四海城里，让我心动的你","人群来来往往，灯光明明暗暗。\n我的目光，却总会停在你身上。"],["蓝调时刻，比暮色更温柔的你","天空慢慢染蓝，江风轻轻吹过。\n你抬头看天，我悄悄看你。"],["夕阳下，被晚风偏爱的你","落日把光落在你肩上，\n我把这一刻，藏进舍不得忘的日常。"],["海边，让夏天有了模样的你","海风、阳光，还有坐在我对面的你。\n那天的夏天，被我记了好久。"],["草地上，让时光慢下来的你","你安静地歇一会儿，\n我也舍不得惊动，这片刻的温柔。"],["雨中，把阴天笑亮的你","雨落在伞上，你回头对我笑。\n原来有你的天气，都值得喜欢。"],["地铁上，温柔了旅途的你","列车驶向下一站，\n我想把身旁的位置，一直留给你。"]];
function openCamera(button){
 if(button.disabled)return;button.disabled=true;button.classList.add('taking-photo');
 const flash=document.createElement('span');flash.className='shutter-glow';flash.setAttribute('aria-hidden','true');document.body.append(flash);setTimeout(()=>flash.remove(),700);
 cameraTimer=setTimeout(()=>{
 if(current!==4)return;
 document.querySelector('#camera-stage').innerHTML='<div class="camera-album" role="region" aria-label="我镜头下的你相册"><div class="album-track" tabindex="0" aria-label="上下滑动或使用方向键浏览照片">'+[{photos:['照片1-png-web.jpg'],layout:'single'},{photos:['照片4-png-web.jpg'],layout:'single'},{photos:['照片8-png-web.jpg'],layout:'single'},{photos:['照片5-png-web.jpg','照片6-jpg-web.jpg'],layout:'stacked'},{photos:['照片2-png-web.jpg'],layout:'single'},{photos:['照片6-png-web.jpg'],layout:'single'},{photos:['照片7-png-web.jpg'],layout:'single'}].map((group,i)=>'<figure class="album-photo"><div class="album-image-group '+group.layout+'">'+group.photos.map(name=>'<div class="album-image-frame"><img src="assets/camera/'+name+'" alt="镜头里的你" decoding="async" draggable="false"></div>').join('')+'</div><figcaption class="album-writing"><span class="album-note-title">'+cameraNotes[i][0]+'</span><div class="album-note">'+cameraNotes[i][1]+'</div></figcaption></figure>').join('')+'</div><div class="album-controls"><button aria-label="上一组照片" id="album-prev">↑</button><span id="album-count" aria-live="polite">01 / 07</span><button aria-label="下一组照片" id="album-next">↓</button></div><p class="album-hint">上下滑动，慢慢看你 · 点击相册外继续故事</p></div>';
 const track=document.querySelector('.album-track'),prev=document.querySelector('#album-prev'),next=document.querySelector('#album-next');
 const step=()=>track.querySelector('figure').getBoundingClientRect().height+20;
 const move=dir=>track.scrollBy({top:step()*dir,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 const update=()=>{const i=Math.max(0,Math.min(6,Math.round(track.scrollTop/step())));document.querySelector('#album-count').textContent=String(i+1).padStart(2,'0')+' / 07';prev.disabled=i===0;next.disabled=i===6};
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);track.addEventListener('scroll',update,{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();move(e.key==='ArrowUp'?-1:1)}});
 let drag=null;
 track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientY,top:track.scrollTop};track.setPointerCapture(e.pointerId);track.classList.add('dragging')});
 track.addEventListener('pointermove',e=>{if(drag)track.scrollTop=drag.top+drag.x-e.clientY});
 const finish=()=>{if(!drag)return;drag=null;track.classList.remove('dragging')};
 track.addEventListener('pointerup',finish);track.addEventListener('pointercancel',finish);update();track.focus({preventScroll:true});
 },700);
}
// Tiny damped motion gives a tactile response without moving fixed overlays.
const tapAnimations=new Map();
document.addEventListener('pointerdown',e=>{
 if((current>0&&!interactive(e.target))||turning||e.button!==0||e.target.closest('.album-track,.book-controls,.lined-letter')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const targets=tripDialog.open?[tripDialog]:[document.querySelector('header'),stage,document.querySelector('footer')];
 targets.forEach(target=>{
  if(!target)return;tapAnimations.get(target)?.cancel();
  const bounds=target.getBoundingClientRect();target.style.transformOrigin=(innerWidth/2-bounds.left)+'px '+(innerHeight/2-bounds.top)+'px';
  const animation=target.animate([{scale:'1',offset:0,easing:'cubic-bezier(.16,1,.3,1)'},{scale:'.97',offset:.48,easing:'cubic-bezier(.22,.7,.3,1)'},{scale:'1.006',offset:.8,easing:'cubic-bezier(.4,0,.2,1)'},{scale:'1',offset:1}],{duration:520,easing:'linear'});
  tapAnimations.set(target,animation);animation.onfinish=()=>{if(tapAnimations.get(target)===animation)tapAnimations.delete(target)};
 });
});

// Old content recedes and fades; new content returns from the same depth.
function turnPage(index){
 if(turning||index<0||index>=titles.length||index===current)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){show(index);return;}
 turning=true;
 tapAnimations.get(stage)?.cancel();
 const bounds=stage.getBoundingClientRect();stage.style.transformOrigin='50% '+(innerHeight/2-bounds.top)+'px';
 const outgoing=stage.animate([{scale:'1',opacity:1},{scale:'.955',opacity:0}],{duration:500,easing:'cubic-bezier(.18,.75,.3,1)',fill:'forwards'});
 pageAnimation=outgoing;
 outgoing.onfinish=()=>{
  if(pageAnimation!==outgoing)return;
  show(index);
  turning=true;
  // The page transition owns the entrance, avoiding two competing animations.
  stage.querySelector('.scene').style.animation='none';
  const incoming=stage.animate([{scale:'.955',opacity:0,offset:0,easing:'cubic-bezier(.2,.7,.3,1)'},{scale:'1.006',opacity:1,offset:.76,easing:'ease-in-out'},{scale:'1',opacity:1,offset:1}],{duration:550,fill:'both'});
  pageAnimation=incoming;
  incoming.onfinish=()=>{if(pageAnimation===incoming){incoming.cancel();pageAnimation=null;turning=false;}};
 };
}

const bookChapters=[
 {indices:[1,2,3,5],title:'把喜欢，交给海风',text:'海风把天空吹得很远，\n也把你吹得离我更近。\n\n想和你把脚步放慢，\n听浪花一遍遍说着喜欢。\n海有尽头，\n想陪你看的风景没有。'},
 {indices:[6,7,8,4],title:'和你，奔向浪花',text:'想和你低头寻找潮水留下的小惊喜，\n再坐上快艇，追一场迎面的海风。\n\n浪花溅起的时候，\n快乐也有了形状。\n那些奔向大海的瞬间，\n最想握紧的，一直是你的手。'},
 {indices:[9,14,15,16,17],title:'人间烟火，身边是你',text:'想和你从夜市这一头，逛到那一头，\n把喜欢的小吃分着吃，\n把舍不得结束的夜晚慢慢走完。\n\n再等一场烟花，把夜空点亮。\n而我想珍藏的，\n是光落进你眼睛里的模样。'},
 {indices:[10,11,12,13],title:'最好的风景，是我们',text:'风景留在身后，\n你留在我的身边。\n\n原来合照最动人的地方，\n不是镜头里的海有多蓝，\n而是每一次回头看，\n都能找到并肩的我们。'}
];
const changshaChapters=[
 {indices:[3,11,6],title:'山水之间，都是你',text:'橘子洲的风，吹过湘江，\n也吹进我们并肩的时光。\n\n从江边走到岳麓山的绿荫里，\n把脚步放慢，把喜欢说长。\n想和你看遍四季，\n也想把每一个今天，好好收藏。'},
 {indices:[8,9,10,12],title:'满城灯火，心动是你',text:'长沙把夜色染成温柔的颜色，\n湘江替我们收藏了一整晚的光。\n\n想和你沿着江边一直走，\n聊些小事，也聊很远的以后。\n万家灯火映在水里，\n而你，映在我的心上。'},
 {indices:[1,2,13,14],title:'一半烟火，一半是你',text:'把热辣的长沙，分成两份，\n一份在舌尖，一份在回忆里。\n\n和你一起尝过的味道，\n连想起来，都是热腾腾的。\n往后的三餐四季，\n都想和你坐在同一张桌旁。'},
 {indices:[4,5],title:'这一站，留下我们',text:'身后是湘江，是桥，也是灯火，\n身边是最想一起入镜的你。\n\n快门把这一秒留住，\n我们把故事继续写下去。\n下一次翻开相册，\n仍会为并肩的这一刻心动。'}
];
let activeBookId='xunliao',bookPage=0,bookTurning=false,bookAnimation=null;
const activeChapters=()=>activeBookId==='changsha'?changshaChapters:bookChapters;
function renderTripBook(){
 const chapter=activeChapters()[bookPage];
 tripDialog.innerHTML='<button class="dialog-close" aria-label="关闭旅行回忆">×</button><div class="book-spread '+(activeBookId==='changsha'&&bookPage===3?'couple-spread':'')+'"><div class="book-photos '+(chapter.indices.length===1?'single-photo':chapter.indices.length===5?'five-photos':chapter.indices.length===3?'three-photos':chapter.indices.length===2?'two-photos':'')+'">'+chapter.indices.map(n=>{const photo=trips[activeBookId].photos[n-1];return '<figure><img src="'+photo.src+'" alt="'+photo.label+'" decoding="async"></figure>'}).join('')+'</div><div class="book-copy"><div class="eyebrow">'+(activeBookId==='changsha'?'CHANGSHA':'XUNLIAO BAY')+' · '+String(bookPage+1).padStart(2,'0')+'</div><h2 id="trip-title">'+chapter.title+'</h2><p>'+chapter.text+'</p></div></div><nav class="book-controls" aria-label="旅行相册翻页"><button id="book-prev" aria-label="翻到前一组照片" '+(bookPage===0?'disabled':'')+'>←</button><span aria-live="polite">'+(bookPage+1)+' / 4</span><button id="book-next" aria-label="翻到后一组照片" '+(bookPage===3?'disabled':'')+'>→</button></nav>';
 tripDialog.querySelector('.dialog-close').onclick=()=>tripDialog.close();
 tripDialog.querySelector('#book-prev').onclick=()=>flipTripBook(-1);
 tripDialog.querySelector('#book-next').onclick=()=>flipTripBook(1);
}
function flipTripBook(direction){
 const target=bookPage+direction;if(bookTurning||target<0||target>=activeChapters().length)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){bookPage=target;renderTripBook();return;}
 bookTurning=true;
 const spread=tripDialog.querySelector('.book-spread');
 bookAnimation=spread.animate([{scale:'1',opacity:1},{scale:'.955',opacity:0}],{duration:500,easing:'cubic-bezier(.18,.75,.3,1)',fill:'forwards'});
 bookAnimation.onfinish=()=>{
  if(!tripDialog.open){bookTurning=false;return;}
  bookPage=target;renderTripBook();
  const next=tripDialog.querySelector('.book-spread');
  bookAnimation=next.animate([{scale:'.955',opacity:0,offset:0,easing:'cubic-bezier(.2,.7,.3,1)'},{scale:'1.006',opacity:1,offset:.76,easing:'ease-in-out'},{scale:'1',opacity:1,offset:1}],{duration:550,fill:'both'});
  bookAnimation.onfinish=()=>{bookAnimation?.cancel();bookTurning=false;bookAnimation=null;};
 };
}
tripDialog.addEventListener('keydown',e=>{if(!tripDialog.classList.contains('trip-book'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();flipTripBook(e.key==='ArrowLeft'?-1:1)}});
tripDialog.addEventListener('close',()=>{bookAnimation?.cancel();bookAnimation=null;bookTurning=false;});
