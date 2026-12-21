let ctx=null,enabled=true;
export function setSound(v){enabled=!!v}
export function tone(freq=440,duration=.09,type='sine',volume=.045){if(!enabled)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,ctx.currentTime);g.gain.setValueAtTime(volume,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+duration);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+duration)}catch{}}
export const shootSound=()=>tone(720,.08,'sawtooth');export const hitSound=()=>tone(180,.13,'triangle');export const winSound=()=>{tone(520,.12);setTimeout(()=>tone(780,.18),120)};
