export const $=id=>document.getElementById(id);
export function showScreen(id){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));$(id)?.classList.add('active')}
export function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2300)}
export function showHud(v){$('hud').classList.toggle('hidden',!v)}
export function updateHud(s){$('health').textContent=Math.max(0,Math.ceil(s.health));$('energy').textContent=Math.floor(s.energy);$('score').textContent=s.score;$('timer').textContent=Math.max(0,Math.ceil(s.time));$('waveLabel').textContent=`WAVE ${s.wave} · ENEMIES ${s.enemies}`}
export function result(win,score){$('resultTitle').textContent=win?'VICTORY':'MISSION FAILED';$('resultText').textContent=`Final score: ${score}`;$('nextBtn').classList.toggle('hidden',!win);$('result').classList.remove('hidden')}
