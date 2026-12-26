(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>[...document.querySelectorAll(s)],add=(t,c,p=document.body)=>p.appendChild(Object.assign(document.createElement(t),{className:c}));
const bar=add('div','ui-bar'),top=add('button','ui-top');top.textContent='↑';top.hidden=true;top.ariaLabel='بالای صفحه';top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h?scrollY/h*100:0)+'%';top.hidden=scrollY<400},{passive:true});
const cards=$('.chapter-card,.book-card'),grid=document.querySelector('.chapters-grid');
if(grid){const q=document.createElement('input');q.type='text';q.className='ui-search';q.placeholder='🔎 جستجو در فهرست';q.ariaLabel='جستجو در فهرست';grid.before(q);
const n=s=>s.replace(/[\u064B-\u065F\u0670]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[أإآ]/g,'ا');
q.oninput=()=>cards.forEach(c=>c.style.display=n(c.textContent).includes(n(q.value.trim()))?'':'none')}
if(calm)return;
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(40px) scale(.92)'},{opacity:1,transform:'none'}],{duration:600,delay:i*80,easing:'cubic-bezier(.2,1.4,.4,1)',fill:'backwards'})}));
$('.chapter-card,.book-card,.notes-section,.hero').forEach(e=>io.observe(e));
cards.forEach(c=>{c.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateX(${(.5-(e.clientY-r.top)/r.height)*7}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg)`};c.onpointerleave=()=>c.style.transform=''});
const body=document.getElementById('slideBody');
if(body)new MutationObserver(()=>[...body.children].forEach((e,i)=>e.animate([{opacity:0,transform:'translateX(-30px)'},{opacity:1,transform:'none'}],{duration:450,delay:i*110,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'}))).observe(body,{childList:true});
const tone=window.playTone;window.playTone=t=>{tone&&tone(t);if(t!=='ok')return;for(let i=0;i<36;i++){const b=add('i','ui-bit');b.style.cssText=`left:50%;top:60%;background:hsl(${i*47},80%,60%)`;b.animate([{transform:'none'},{transform:`translate(${(Math.random()-.5)*500}px,${-Math.random()*380}px) rotate(500deg)`,opacity:0}],{duration:1000,easing:'ease-out'}).onfinish=()=>b.remove()}};
})();
