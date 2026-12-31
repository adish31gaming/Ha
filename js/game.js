const $=s=>document.querySelector(s);
const Game=(()=>{let stage=0;const stages=[...document.querySelectorAll('.stage')];
const hearts=["Your smile can make an ordinary day special.","You are someone I genuinely appreciate.","Your presence makes things feel brighter.","You are special in ways words cannot explain.","And the biggest heart belongs to you. ❤️"];
const answers=[["A. Maybe a little?","Only a little? Then I have some lovely reminding to do, because it's so much more. 💕"],["B. Not really.","Then let this little world tell you: you matter to me, Nivvy. 🌸"],["C. More than words can explain?","Yes, exactly that. You already found the answer. ❤️"]];
const memories=["The little things about you matter to me.","Your happiness means a lot to me.","I appreciate every conversation we share.","You make ordinary moments feel special.","I'm grateful to have you in my life."];
const unlock=()=>{stages[stage].querySelector('.next').hidden=false};
function go(n){stage=n;stages.forEach((s,i)=>s.classList.toggle('active',i==n));$('#progress').textContent='♥'.repeat(n+1)+'♡'.repeat(4-n);$('#progress').setAttribute('aria-label',`Stage ${n+1} of 5`);scrollTo(0,0)}
function setup(){let got=0;const opened=new Set();
[[5,8],[68,4],[36,36],[8,66],[66,62]].forEach(([x,y],i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Collect heart '+(i+1));b.innerHTML='<img src="assets/heart.png" alt="">';
b.style.cssText=`left:${x}%;top:${y}%`;if(i==4)b.style.cssText+=';width:88px;height:88px';
b.onclick=()=>{if(b.classList.contains('got'))return;b.classList.add('got');Music.chime(600+got*120);$('#msg').textContent=hearts[got];$('#count').textContent=`${++got} of 5 hearts`;if(got==5){Effects.burst();unlock()}};$('#field').append(b)});
answers.forEach(([q,a])=>{const b=document.createElement('button');b.textContent=q;b.onclick=()=>{document.querySelectorAll('#options button').forEach(x=>x.classList.toggle('picked',x==b));$('#reply').textContent=a;Music.chime();unlock()};$('#options').append(b)});
memories.forEach((m,i)=>{const b=document.createElement('button');b.className='card';b.setAttribute('aria-label','Memory '+(i+1));
b.innerHTML=`<span><b><img src="assets/illustrations/memory${i+1}.svg" alt="">Memory ${i+1}</b><em aria-hidden="true"><img src="assets/flowers.png" alt="">${m}</em></span>`;
b.onclick=()=>{b.classList.add('open');b.setAttribute('aria-label',m);b.querySelector('em').removeAttribute('aria-hidden');opened.add(i);Music.chime(700);if(opened.size==5)unlock()};$('#cards').append(b)})}
return{setup,go,next:()=>go(stage+1)}})();
