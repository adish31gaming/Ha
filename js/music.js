const Music=(()=>{let ctx,gain,timer,on=false,vol=.45,i=0;
const chords=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];
function tone(f,dur,peak,out){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=f;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(out);o.start(t);o.stop(t+dur)}
function step(){const c=chords[Math.floor(i/8)%4];if(i%8==0)tone(c[0]/2,4,.12,gain);tone(c[[0,1,2,3,2,1,2,1][i%8]]*2,1.4,.1,gain);i++}
function init(){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=vol;gain.connect(ctx.destination)}ctx.resume()}
return{toggle(){init();on=!on;clearInterval(timer);if(on){gain.gain.value=vol;timer=setInterval(step,450)}else gain.gain.value=0;return on},
volume(v){vol=v;if(gain&&on)gain.gain.value=v},chime(f=880){init();tone(f,.5,.15,ctx.destination)}}})();
