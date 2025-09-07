/* ==========================================================
   WOULD YOU RATHER — HALLOWEEN (Beginner / Elementary / Teenagers)
   by Maria Khachatryan — Alma_English
   ========================================================== */

/* ---------- Elements ---------- */
const $menu = document.getElementById('menu');
const $select = document.getElementById('select');
const $game = document.getElementById('game');

const $playBtn = document.getElementById('playBtn');
const $begBtn = document.getElementById('begBtn');
const $elmBtn = document.getElementById('elmBtn');
const $teenBtn = document.getElementById('teenBtn');

const $backToMenu1 = document.getElementById('backToMenu1');
const $backToMenu2 = document.getElementById('backToMenu2');

const $spinBtn = document.getElementById('spinBtn');
const $leftEmoji = document.getElementById('leftEmoji');
const $leftText  = document.getElementById('leftText');
const $rightEmoji= document.getElementById('rightEmoji');
const $rightText = document.getElementById('rightText');

const $categoryTag = document.getElementById('categoryTag');
const $counter = document.getElementById('counter');
const $modeTag = document.getElementById('modeTag');

/* ---------- Emoji confetti ---------- */
const BG_EMOJIS = [
  // foods
  "🍬","🍫","🍭","🍪","🧁","🍰","🍎","🍊","🥤",
  // halloween
  "🎃","👻","🧙","🧛","🧟","🦇","🕷️","🕸️","💀","🌕","🕯️","🧪","🪄","🧻",
  // misc
  "📸","🎥","🎵","🎭","🎯","🏚️","🔦","🪄","🔮"
];
function scatterEmojis(sectionEl){
  const bg = sectionEl.querySelector('.emoji-bg');
  if(!bg) return;
  bg.innerHTML = '';
  const count = Math.min(80, Math.floor(window.innerWidth/12));
  for(let i=0;i<count;i++){
    const s = document.createElement('span');
    s.textContent = BG_EMOJIS[(Math.random()*BG_EMOJIS.length)|0];
    const x = Math.random()*100, y = Math.random()*100, r = (Math.random()*360)|0;
    s.style.left = x+'%'; s.style.top = y+'%'; s.style.setProperty('--r', r+'deg');
    bg.appendChild(s);
  }
}
[$menu,$select,$game].forEach(scatterEmojis);
addEventListener('resize', () => [$menu,$select,$game].forEach(scatterEmojis));

/* ---------- Helper ---------- */
const P = (category, lE, lT, rE, rT) => ({
  category,
  left:  {emoji:lE, text:lT},
  right: {emoji:rE, text:rT}
});

/* ==========================================================
   DATASETS — exactly 20 per level; verbs after “Would you rather …”
   Categories are topical (costume/food/visit/etc.) so SPIN avoids
   two in a row from the same topic.
   ========================================================== */

/* BEGINNER (A1–A2) — 20 */
const BEGINNER = [
  P('costume','👻','wear a ghost costume','🎃','wear a pumpkin costume'),
  P('pumpkin','🎃','carve a pumpkin face','🎨','paint a pumpkin'),
  P('food','🍬','eat candy','🍫','eat chocolate'),
  P('talk','👻','say “Boo!”','😂','tell a funny spooky joke'),
  P('media','📺','watch a cute Halloween cartoon','🎬','watch a slightly spooky movie'),
  P('visit','🏠','visit a house with friendly ghosts','🏠','visit a house with silly monsters'),
  P('trick','🧺','go trick-or-treating','🍬','give candy at home'),
  P('wear','🧙‍♀️','wear a witch hat','🧛‍♂️','wear vampire fangs'),
  P('draw','🦇','draw a bat','🕷️','draw a spider'),
  P('hold','🕷️','hold a plastic spider','🦇','hold a rubber bat'),
  P('decorate','🎃','decorate your room with pumpkins','🕸️','decorate it with webs'),
  P('drink','🥤','drink pumpkin juice','☕','drink hot chocolate'),
  P('light','🕯️','light a safe lantern','🌟','carry a glow stick'),
  P('clothes','💀','wear a skeleton T-shirt','🦹‍♂️','wear a black cape'),
  P('craft','😷','make a paper mask','🦇','make a paper bat'),
  P('game','🧟','play a monster dance game','🎯','play a pumpkin toss game'),
  P('listen','🎵','listen to a spooky song','📖','listen to a Halloween story'),
  P('collect','🟠','collect orange candies','🟣','collect purple candies'),
  P('event','🎪','visit a school Halloween fair','🏘️','visit a neighborhood party'),
  P('be','👻','be a friendly ghost','🧙‍♀️','be a friendly witch')
];

/* ELEMENTARY (A2) — 20 */
const ELEMENTARY = [
  P('costume','🧵','wear a DIY costume you make at home','🛒','wear a store costume you buy'),
  P('pumpkin','🎃','carve a classic pumpkin face','🐱','carve a cat face on a pumpkin'),
  P('visit','🏚️','visit a not-too-scary haunted house','🌙','walk a night pumpkin trail'),
  P('media','🎬','watch two short spooky stories','🎥','watch one long Halloween movie'),
  P('bake','🍪','bake spider-web cookies','🧁','bake bat-shaped cupcakes'),
  P('game','🔎','play “find the hidden pumpkin”','🎁','play a “mystery box” game'),
  P('learn','🪄','learn a simple magic trick','💃','learn a monster dance'),
  P('makeup','✨','wear glow-in-the-dark makeup','💀','wear face paint like a skeleton'),
  P('decorate','🕸️','decorate your door with a big spider web','👻','decorate your window with ghosts'),
  P('collect','🍫','collect only chocolate candies','🍋','collect only sour candies'),
  P('carry','🎃','carry a pumpkin bucket','🎒','carry a bat backpack'),
  P('visit','🚜','visit a pumpkin farm','🛍️','visit a costume shop'),
  P('party','🏠','join a small home party','🏫','join a big school party'),
  P('media','📸','take spooky photos','🎥','make a short spooky video'),
  P('game','🎯','play witch-hat ring toss','🧻','play a mummy-wrap game'),
  P('drink','🍎','drink apple cider','🍊','drink orange punch'),
  P('wear','🐱','wear cat ears','😈','wear devil horns'),
  P('read','😂','read ghost jokes','📘','read vampire facts'),
  P('listen','⚡','listen to thunder sounds','🐺','listen to wolf howls'),
  P('trade','🔁','trade your candy with friends','🔒','keep all your candy')
];

/* TEENAGERS (B1) — 20 */
const TEENAGERS = [
  P('event','🎬','host a Halloween movie night at home','🏚️','join a haunted-house tour with friends'),
  P('craft','🖨️','design and 3D-print a mask','♻️','thrift and upcycle a costume'),
  P('content','🎥','shoot a spooky short video with effects','📸','make a photo set with creative lighting'),
  P('cook','🎂','bake and decorate a pumpkin cake','🍱','cook a “monster” snack board'),
  P('perform','🪄','learn and perform a magic routine','🧛','learn and lead a group dance'),
  P('visit','🌽','visit a corn maze at night','🕯️','walk a lantern trail with friends'),
  P('style','💀','wear pro skull face paint','💡','wear LED makeup and glow accessories'),
  P('music','🎵','create a spooky playlist','🎧','DJ at a small party'),
  P('help','🧺','help younger kids go trick-or-treating','🍬','run a candy station at home'),
  P('story','✍️','write and tell a 2-minute horror story','🎭','improvise a funny spooky scene'),
  P('local','📜','explore local Halloween history','🗺️','map the best decorated streets'),
  P('pumpkin','🧰','carve an advanced pumpkin design','🎨','paint a neon pumpkin set'),
  P('costume','👥','wear a team costume with friends','🧍','wear a unique solo costume'),
  P('eco','♻️','plan a zero-waste Halloween','🎁','plan a charity candy drive'),
  P('puzzle','🔐','play an escape-room style puzzle','🔎','play a live-action clue hunt'),
  P('bar','🍹','mix a signature non-alcoholic “potion” drink','🍮','prepare a spooky dessert bar'),
  P('fx','🧪','learn a safe special-effects trick','🛠️','build a mini haunted set with lights'),
  P('share','📲','stream your costume reveal to friends','🏆','enter a local costume contest'),
  P('collect','🏷️','collect only limited-edition candies','🔁','trade for favorite flavors only'),
  P('vol','🤝','spend Halloween volunteering at a community event','📚','spend it creating content for a class project')
];

/* ---------- Data registry ---------- */
const dataSets = {
  beginner: BEGINNER,
  elementary: ELEMENTARY,
  teenagers: TEENAGERS
};

/* ---------- State ---------- */
let mode = 'beginner';
let questions = dataSets[mode];
let lastCategory = null;
let lastIndex = -1;
let unused = new Set(questions.map((_,i)=>i));

/* ---------- Helpers ---------- */
function randPick(arr){ return arr[(Math.random()*arr.length)|0]; }

function resetDeck(){
  questions = dataSets[mode];
  lastCategory = null;
  lastIndex = -1;
  unused = new Set(questions.map((_,i)=>i));
  $modeTag.textContent = mode.toUpperCase();
  $counter.textContent = `0/${questions.length}`;
}

function nextIndex(){
  // Prefer items not from the previous topical category
  let candidates = Array.from(unused).filter(i => questions[i].category !== lastCategory);
  if(candidates.length === 0){
    if(unused.size === 0){
      // full reshuffle; avoid immediate repeat of the exact same card
      unused = new Set(questions.map((_,i)=>i));
      if(lastIndex >= 0) unused.delete(lastIndex);
    }
    candidates = Array.from(unused).filter(i => i !== lastIndex && questions[i].category !== lastCategory);
    if(candidates.length === 0){
      candidates = Array.from(unused).filter(i => i !== lastIndex);
    }
  }
  const pick = randPick(candidates);
  unused.delete(pick);
  return pick;
}

function renderCard(idx){
  const q = questions[idx];
  $leftEmoji.textContent = q.left.emoji;
  $leftText.textContent  = q.left.text;
  $rightEmoji.textContent= q.right.emoji;
  $rightText.textContent = q.right.text;
  $categoryTag.textContent = q.category;
  $counter.textContent = `${questions.length - unused.size}/${questions.length}`;
  lastCategory = q.category;
  lastIndex = idx;
}

/* ---------- Navigation ---------- */
function show(id){
  [$menu,$select,$game].forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
$playBtn.addEventListener('click', ()=> show('select'));
$backToMenu1.addEventListener('click', ()=> show('menu'));
$backToMenu2.addEventListener('click', ()=> show('menu'));

$begBtn.addEventListener('click', ()=>{
  mode = 'beginner'; resetDeck(); show('game'); renderCard(nextIndex());
});
$elmBtn.addEventListener('click', ()=>{
  mode = 'elementary'; resetDeck(); show('game'); renderCard(nextIndex());
});
$teenBtn.addEventListener('click', ()=>{
  mode = 'teenagers'; resetDeck(); show('game'); renderCard(nextIndex());
});

/* ---------- Spin ---------- */
let spinning = false;
$spinBtn.addEventListener('click', () => {
  if(spinning) return;
  spinning = true;
  $spinBtn.disabled = true;

  const spinTime = 600;
  const start = performance.now();
  const tick = (t)=>{
    const p = (t - start)/spinTime;
    const phase = Math.min(1, p);
    const scale = 1 + 0.05*Math.sin(phase*6.283*2);
    document.querySelectorAll('.option .emoji').forEach(el=>{
      el.style.transform = `scale(${scale})`;
    });
    if(phase<1) requestAnimationFrame(tick);
    else {
      if(unused.size === 0){
        unused = new Set(questions.map((_,i)=>i));
        if(lastIndex >= 0) unused.delete(lastIndex);
      }
      const idx = nextIndex();
      renderCard(idx);
      document.querySelectorAll('.option .emoji').forEach(el=>{ el.style.transform=''; });
      spinning = false;
      $spinBtn.disabled = false;
    }
  };
  requestAnimationFrame(tick);
});

/* ---------- Keyboard shortcut ---------- */
addEventListener('keydown', (e)=>{
  if($game.classList.contains('active') && (e.code === 'Space' || e.key === ' ')){
    e.preventDefault();
    $spinBtn.click();
  }
});

/* ---------- Init ---------- */
resetDeck();