const $ = (id) => document.getElementById(id);

function showScreen(id){
  document.querySelectorAll('main > .screen').forEach(s=>s.classList.remove('active'));
  const target=$(id);
  if(target) target.classList.add('active');
  window.scrollTo(0,0);
}

document.querySelectorAll('[data-go]').forEach(btn=>{
  btn.addEventListener('click',()=>showScreen(btn.dataset.go));
});

function updateCountdown(){
  const target = new Date('2026-12-28T00:00:00+05:00').getTime();
  let remaining = Math.max(0,target-Date.now());
  const days=Math.floor(remaining/86400000); remaining%=86400000;
  const hours=Math.floor(remaining/3600000); remaining%=3600000;
  const minutes=Math.floor(remaining/60000);
  const seconds=Math.floor((remaining%60000)/1000);
  $('days').textContent=String(days).padStart(2,'0');
  $('hours').textContent=String(hours).padStart(2,'0');
  $('minutes').textContent=String(minutes).padStart(2,'0');
  $('seconds').textContent=String(seconds).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown,1000);

$('openLetter').addEventListener('click',()=>{
  $('envelopeArt').classList.add('open');
  $('openLetter').textContent='OPENED WITH CARE ♡';
  $('openLetter').disabled=true;
  setTimeout(()=>showScreen('letterPages'),850);
});
