const Effects={
sky(){const s=document.getElementById('sky');for(let i=0;i<18;i++){const e=document.createElement('span');e.className='float';e.textContent=['💗','✨','🌸','☁️'][i%4];
e.style.cssText=`left:${Math.random()*95}%;animation-duration:${12+Math.random()*14}s;animation-delay:-${Math.random()*20}s`;s.append(e)}},
burst(n=24){for(let i=0;i<n;i++){const e=document.createElement('span');e.className='burst';e.textContent=['💖','✨','🌸'][i%3];
e.style.cssText=`left:50%;top:50%;--x:${(Math.random()-.5)*90}vw;--y:${(Math.random()-.5)*90}vh`;document.body.append(e);setTimeout(()=>e.remove(),1500)}}};
