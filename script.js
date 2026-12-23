
const data={game:["R.E.P.O.","Undertale","Counter-Strike","Spider-Man: Miles Morales","Fortnite","Roblox"],screen:["Spider-Man","Fight Club","How to Train Your Dragon","Who Am I","Breaking Bad","Pacific Rim","Pacific Rim: Uprising"],anime:["The Seven Deadly Sins","Tokyo Revengers","Mushoku Tensei","Black Clover","Jujutsu Kaisen"]};
const list=document.getElementById('list');
const snow=document.getElementById('snow'),toggle=document.getElementById('toggle');
for(let i=0;i<45;i++){const f=document.createElement('i'),z=9+Math.random()*7;f.textContent=['❄\uFE0E','❅\uFE0E','❆\uFE0E'][i%3];f.style.cssText=`left:${Math.random()*100}%;font-size:${z}px;animation-duration:${7+Math.random()*9}s;animation-delay:-${Math.random()*16}s`;snow.append(f);}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){snow.hidden=true;toggle.textContent='Start snow';}
toggle.onclick=()=>{snow.hidden=!snow.hidden;toggle.textContent=snow.hidden?'Start snow':'Stop snow';};
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target);}}),{rootMargin:'0px 0px -60px'});
 document.querySelectorAll('section:not(.hero)').forEach(s=>{s.classList.add('wait');io.observe(s);});
}
if(list)for(const [type,titles] of Object.entries(data))for(const t of titles){
 const li=document.createElement('li');li.dataset.t=type;
 const a=document.createElement('a');a.textContent=t;a.target='_blank';a.rel='noopener';
 a.href='https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(t);
 li.append(a);list.append(li);
}
const buttons=document.querySelectorAll('[data-f]');
buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
 for(const li of list.children)li.hidden=b.dataset.f!=='all'&&li.dataset.t!==b.dataset.f;
});
