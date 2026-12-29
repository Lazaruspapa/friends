const screens = [...document.querySelectorAll('.screen')];
const showScreen = (id) => { screens.forEach(s => s.classList.toggle('active', s.id === id)); window.scrollTo({top:0,behavior:'smooth'}); };
const questions = [
  {emoji:'💗', title:'Am I your best friend?', sub:'Choose wisely… I might get emotional.', type:'yesno'},
  {emoji:'🥺', title:'How much do you value our friendship?', sub:'A little? A lot? The whole universe?', type:'choice', options:['To the moon & back 🌙','More than all the stars ✨','Infinity times infinity 💞','It cannot be measured 🥹']},
  {emoji:'🫶', title:'What’s the best thing about me?', sub:'I promise I can handle the truth (probably).', type:'choice', options:['My smile 😊','My sense of humour 😂','My loyalty 🤝','My personality 💗']},
  {emoji:'💌', title:'Will you stay my best friend forever?', sub:'One more tiny promise, pretty please?', type:'yesno'}
];
let questionIndex = 0;
const title = document.getElementById('questionTitle'), sub = document.getElementById('questionSub'), emoji = document.getElementById('questionEmoji');
const area = document.getElementById('answerArea'), feedback = document.getElementById('feedback'), noBtn = document.getElementById('noBtn');
const toast = document.getElementById('toast');
function popToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(popToast.timer);popToast.timer=setTimeout(()=>toast.classList.remove('show'),1900)}
function nextQuestion(){questionIndex++;if(questionIndex>=questions.length){showScreen('finale');startSlideshow();startBackdropSlideshow();return;}renderQuestion();}
function renderQuestion(){const q=questions[questionIndex];emoji.textContent=q.emoji;title.textContent=q.title;sub.textContent=q.sub;feedback.textContent='';document.getElementById('progressText').textContent=`QUESTION ${questionIndex+1} OF ${questions.length}`;document.getElementById('progressFill').style.width=`${(questionIndex+1)/questions.length*100}%`;area.innerHTML='';
 if(q.type==='yesno'){const yes=document.createElement('button');yes.className='answer-btn yes-btn';yes.textContent=questionIndex===0?'YES, obviously! 🤝':'YES, always! 🥹';yes.addEventListener('click',()=>{feedback.textContent=questionIndex===0?'I KNEW ITTT!! You just made my day. 💗':'That’s all I ever wanted to hear. 🥹';setTimeout(nextQuestion,1050)});const no=document.createElement('button');no.className='answer-btn no-btn';no.id='noBtn';no.textContent='No 🙄';no.addEventListener('mouseenter',moveNo);no.addEventListener('click',moveNo);area.append(yes,no);
 }else{q.options.forEach((option,i)=>{const b=document.createElement('button');b.className='answer-btn no-btn';b.textContent=option;b.addEventListener('click',()=>{feedback.textContent=['Awww, that’s adorable! 💕','Correct answer, bestie! 😎','I’m smiling so hard right now. 🥰','You really know how to make my day. 💛'][i%4];[...area.children].forEach(x=>x.disabled=true);setTimeout(nextQuestion,1150)});area.append(b)});}}
function moveNo(){const btn=document.getElementById('noBtn');if(!btn)return;const pad=10;const maxX=Math.max(pad,window.innerWidth-btn.offsetWidth-pad);const maxY=Math.max(pad,window.innerHeight-btn.offsetHeight-pad);btn.style.position='fixed';btn.style.zIndex='9';btn.style.left=`${pad+Math.random()*(maxX-pad)}px`;btn.style.top=`${pad+Math.random()*(maxY-pad)}px`;btn.textContent=['Nope 😝','Catch me! 🏃‍♀️','Hehe, no 💨','Try again 🙈'][Math.floor(Math.random()*4)];}
document.getElementById('startBtn').addEventListener('click',()=>{questionIndex=0;showScreen('questions');renderQuestion()});

// Slideshow uses all twelve photos uploaded with the request.
const photoFiles=Array.from({length:12},(_,i)=>`assets/photo-${String(i+1).padStart(2,'0')}.webp`);
const captions=['the best smile in the group 💗','my favourite kind of sunshine ☀️','certified partner in crime 🥹','how are you even real? ✨','iconic in every frame 🌷','my favourite human, always 🤝','that laugh lives rent-free 😂','legend with a capital L 🎀','simply, my best friend 🫶','a little bit of magic ✨','the one who always has my back 💪','one more reason to smile 🌙'];
let slideIndex=0,playing=true,slideTimer;
const slideImage=document.getElementById('slideImage'),photoCount=document.getElementById('photoCount'),photoCaption=document.getElementById('photoCaption'),dots=document.getElementById('slideDots'),playBtn=document.getElementById('playBtn');
function buildDots(){dots.innerHTML='';photoFiles.forEach((_,i)=>{const d=document.createElement('button');d.className='dot'+(i===slideIndex?' active':'');d.setAttribute('aria-label',`Show photo ${i+1}`);d.addEventListener('click',()=>{showSlide(i);restartTimer()});dots.append(d)})}
function showSlide(i){slideIndex=(i+photoFiles.length)%photoFiles.length;slideImage.classList.add('changing');setTimeout(()=>{slideImage.src=photoFiles[slideIndex];slideImage.alt=`Photo ${slideIndex+1} of the slideshow`;photoCount.textContent=`${String(slideIndex+1).padStart(2,'0')} / ${photoFiles.length}`;photoCaption.textContent=captions[slideIndex];slideImage.classList.remove('changing');[...dots.children].forEach((d,j)=>d.classList.toggle('active',j===slideIndex));},180)}
function nextSlide(){showSlide(slideIndex+1)}function startSlideshow(){clearInterval(slideTimer);buildDots();showSlide(slideIndex);if(playing)slideTimer=setInterval(nextSlide,3400);playBtn.textContent=playing?'Ⅱ':'▶';playBtn.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')}
function restartTimer(){if(playing){clearInterval(slideTimer);slideTimer=setInterval(nextSlide,3400)}}

// A second, full-screen slideshow gently cycles through every uploaded photo
// behind the final page. The source images have been rotated upright where needed.
const backdropPhoto=document.getElementById('backdropPhoto');
const backdropBlur=document.getElementById('backdropBlur');
let backdropIndex=0,backdropTimer;
function showBackdropPhoto(i){
  backdropIndex=(i+photoFiles.length)%photoFiles.length;
  const src=photoFiles[backdropIndex];
  backdropPhoto.style.opacity='0';backdropBlur.style.opacity='0';
  setTimeout(()=>{backdropPhoto.src=src;backdropBlur.src=src;backdropPhoto.style.opacity='0.23';backdropBlur.style.opacity='0.42';},260);
}
function startBackdropSlideshow(){
  clearInterval(backdropTimer);backdropIndex=0;showBackdropPhoto(0);
  backdropTimer=setInterval(()=>showBackdropPhoto(backdropIndex+1),3200);
}
function stopBackdropSlideshow(){clearInterval(backdropTimer)}
document.getElementById('nextBtn').addEventListener('click',()=>{nextSlide();restartTimer()});document.getElementById('prevBtn').addEventListener('click',()=>{showSlide(slideIndex-1);restartTimer()});playBtn.addEventListener('click',()=>{playing=!playing;if(playing)restartTimer();else clearInterval(slideTimer);playBtn.textContent=playing?'Ⅱ':'▶';playBtn.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')});document.getElementById('replayBtn').addEventListener('click',()=>{clearInterval(slideTimer);stopBackdropSlideshow();playing=true;slideIndex=0;showScreen('welcome');playBtn.textContent='Ⅱ'});

// Full-screen, lightweight snowfall canvas.
const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');let flakes=[],w=0,h=0,raf;
function resizeSnow(){const dpr=Math.min(window.devicePixelRatio||1,2);w=window.innerWidth;h=window.innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:Math.min(115,Math.floor(w*h/8500))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.4+.7,s:Math.random()*.7+.35,drift:(Math.random()-.5)*.45,o:Math.random()*.55+.25,phase:Math.random()*6.28}))}
function snowFrame(){ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.s;f.x+=f.drift+Math.sin(f.phase+=.012)*.18;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}if(f.x>w+5)f.x=-5;if(f.x<-5)f.x=w+5;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,255,${f.o})`;ctx.fill()}raf=requestAnimationFrame(snowFrame)}
resizeSnow();snowFrame();window.addEventListener('resize',resizeSnow);
