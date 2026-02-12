/* ================= GLOBAL NAVIGATION ================= */
function nextScreen(n){
  document.querySelectorAll('.screen').forEach(s=>{
    s.classList.remove('active');
  });

  const target = document.getElementById('scene'+n);
  if(target){
    target.classList.add('active');
  }
}

/* ================= SCENE 4 LETTER ================= */
function openLetter(){
  const overlay = document.getElementById('overlay');
  const letter = document.getElementById('letter');
  overlay.classList.add('show');
  letter.classList.add('show');
}

function closeLetter(){
  const overlay = document.getElementById('overlay');
  const letter = document.getElementById('letter');
  overlay.classList.remove('show');
  letter.classList.remove('show');
}

/* ================= SCENE 5 FIREWORKS ================= */
const fwColors = ['#ff8fab','#ffd166','#9bf6ff','#cdb4db','#ffafcc'];
let fwInterval = null;

function createFirework(x, y){
  const container = document.getElementById('fireworks');
  if(!container) return;

  for(let i=0;i<30;i++){
    const p = document.createElement('div');
    p.className = 'firework';

    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 120;

    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.setProperty('--x', Math.cos(angle)*distance + 'px');
    p.style.setProperty('--y', Math.sin(angle)*distance + 'px');
    p.style.background =
      fwColors[Math.floor(Math.random()*fwColors.length)];

    container.appendChild(p);
    setTimeout(()=>p.remove(),1300);
  }
}

function startFireworks(){
  if(fwInterval) return;
  fwInterval = setInterval(()=>{
    createFirework(
      Math.random()*window.innerWidth,
      Math.random()*window.innerHeight*0.7
    );
  }, 320);
}

function stopFireworks(){
  clearInterval(fwInterval);
  fwInterval = null;
}

function forgive(){
  document.getElementById('overlayDark').classList.add('show');
  document.getElementById('message').classList.add('show');
  startFireworks();
}

/* ================= SCENE 6 ENTRY ================= */
function goToScene6(){
  stopFireworks();
  document.getElementById('overlayDark').classList.remove('show');
  document.getElementById('message').classList.remove('show');

  nextScreen(6);
  enterScene6();
}

function enterScene6(){
  const popup = document.getElementById('scene6Popup');
  const env = document.getElementById('scene6Env');

  popup.classList.add('show');

  setTimeout(()=>{
    popup.classList.remove('show');
    env.style.display = 'block';
  }, 3000);
}

/* ================= ENVELOPE INTERACTION ================= */
document.addEventListener('DOMContentLoaded',()=>{
  const env = document.getElementById('scene6Env');
  if(!env) return;

  env.addEventListener('click',()=>{
    if(env.classList.contains('open')) return;
    env.classList.add('open');
  });
});
/* =====================================================
   SCENE 7 — REVEAL + YES / NO INTERACTION (FULL LOGIC)
   ===================================================== */

/* ---------- REVEAL TIMING ---------- */
function startScene7(){
  const lines = document.querySelectorAll("#scene7 .line");
  const question = document.querySelector("#scene7 .question");
  const buttons = document.querySelector("#scene7 .buttons");

  let delay = 0;

  lines.forEach(line=>{
    setTimeout(()=>{
      line.classList.add("show");
    }, delay += 2000);
  });

  setTimeout(()=>{
    question.classList.add("show");
  }, delay += 2000);

  setTimeout(()=>{
    buttons.classList.add("show");
  }, delay += 2000);
}

/* ---------- YES / NO INTERACTION ---------- */
let noCount = 0;
let yesBtn, noBtn;

function initScene8Buttons(){
  yesBtn = document.getElementById("yesBtn");
  noBtn = document.getElementById("noBtn");

  if(!yesBtn || !noBtn) return;

  noBtn.addEventListener("click", handleNoClick);
}

/* Move NO randomly (first phase) */
function moveNoRandomly(){

    const card = document.querySelector("#scene8 .valentine-card");
    const cardRect = card.getBoundingClientRect();

    const maxX = cardRect.width - noBtn.offsetWidth - 20;
    const maxY = cardRect.height - noBtn.offsetHeight - 20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}


/* Reset NO beside YES */
function resetNoPosition(){
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
}

/* Grow YES */
function growYes(scale, duration){
  yesBtn.style.transition =
    `transform ${duration}ms cubic-bezier(0.25,1,0.5,1)`;
  yesBtn.style.transform = `scale(${scale})`;
}

/* NO button behavior */
function handleNoClick(){
  noCount++;

  // Phase 1: playful evasion (1–5)
  if(noCount <= 5){
    moveNoRandomly();
    return;
  }

  // Phase 2: emotional shift
  if(noCount === 6){
    resetNoPosition();
    noBtn.textContent = "please babyy";
    growYes(1.15, 420);
    return;
  }

  if(noCount === 7){
    noBtn.textContent = "i really love you babyy";
    growYes(1.45, 480);
    return;
  }

  // Phase 3: confident growth
  if(noCount === 8){
  noBtn.textContent = "Kasto haw. Na gara na esto";
    growYes(1.75, 520);
    return;
  }

  if(noCount === 9){
  noBtn.textContent = "Yes click gara na haww";
    growYes(2.1, 560);
    return;
  }

  if(noCount === 10){
  noBtn.textContent = "Lu Lu garnu ta abo";
    growYes(2.6, 600);
    return;
  }

  // Final takeover
  if(noCount >= 11){
    yesBtn.style.position = "fixed";
    yesBtn.style.inset = "0";
    yesBtn.style.borderRadius = "0";
    yesBtn.style.fontSize = "2rem";
    yesBtn.style.transform = "scale(1)";
    yesBtn.textContent = "Yes ❤️";
    noBtn.style.opacity = "0.3";
  }
}
function goToScene7(){
nextScreen(7);

setTimeout(()=>{
startScene7();
}, 100);
}
 function goToScene8(){
 nextScreen(8);
 initScene8Buttons();
 }
 function showLoveCard(){
 const loveCard = document.getElementById("loveCard");
 if(loveCard){
 loveCard.classList.add("show");
 }
 }