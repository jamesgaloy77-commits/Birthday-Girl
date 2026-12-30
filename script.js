const chapters=[
["A sweet morning","Let’s start your birthday with something warm and cozy.",[["☕","Coffee date","Starbucks, coffee and conversations"],["🥞","Breakfast date","A lovely breakfast together"]]],
["Let’s have some fun","Time to make memories.",[["🎬","Movie date","A movie, popcorn and cuddly seats"],["🕹️","Arcade date","Games and playful competition"],["📸","Photobooth","Little pictures to remember the day"],["🌿","Sightseeing","Enjoy Tagaytay together"]]],
["A little food adventure","A birthday date isn’t complete without good food.",[["🌋","View dining","A meal with a beautiful view"],["🕯️","Cozy restaurant","Good food, just us"]]],
["Your special birthday night","The last chapter, extra special.",[["🍝","Romantic dinner","A special dinner for the birthday girl"],["🌅","Sunset together","A peaceful moment before going home"]]]];
const KEY="bday-date";
let step=-1,picks=[[],[],[],[]],done=false;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.picks){picks=s.picks;done=s.done}}catch(e){}
if(done)step=4;
const app=document.getElementById("app");
function save(){try{localStorage.setItem(KEY,JSON.stringify({picks,done}))}catch(e){}}
function chosen(i){return chapters[i][2].filter(o=>picks[i].includes(o[1]))}
function plan(){return "Babi’s birthday date, January 15, 2027\n\n"+chapters.map((c,i)=>c[0]+": "+chosen(i).map(o=>o[1]).join(", ")).join("\n")+"\n\nPlus your surprise ♡"}
const say={"Coffee date":"Coffee for you, and I get to stare at you over the cup ☕","Breakfast date":"Good morning, birthday girl. First bite is yours 🥞","Movie date":"I’ll hold the popcorn. You hold my hand 🎬","Arcade date":"Ohh, competitive? Loser gives the winner a hug 🕹️","Photobooth":"Proof that I’m with the prettiest girl 📸","Sightseeing":"Nice view… and Tagaytay’s okay too 🌿","View dining":"Taal on one side, my favorite view across the table 🌋","Cozy restaurant":"Just you, me and way too much food 🕯️","Romantic dinner":"Dress pretty. Not that you need to try 🍝","Sunset together":"Stay close, it gets chilly up there 🌅"};
const EMAIL="Jamesgaloy77@gmail.com";
let opened=false,dodges=0,mail="",blown=[];
const greet=new Date()<new Date(2027,0,15)?"Advance happy birthday":"Happy birthday";
const status={sending:"Sending your picks to me… 💌",sent:"Sent! Your picks are on their way to me 💗",fail:"It didn’t send yet. Tap to try again 🥺"};
function send(){mail="sending";render();
fetch("https://formsubmit.co/ajax/"+EMAIL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"Babi picked your date! 💗",message:plan()})}).then(r=>r.json()).then(d=>{mail=String(d.success)==="true"?"sent":"fail"}).catch(()=>{mail="fail"}).finally(()=>{if(step===4&&done)render()})}
function cake(){return `<h2>${blown.length<5?"Make a wish, Babi":"Yay! I hope it comes true ✨"}</h2><p>${blown.length<5?"Tap each candle to blow it out.":greet+", my love 🎂"}</p><div>${[0,1,2,3,4].map(i=>`<button class="candle" data-candle="${i}" aria-label="Candle ${i+1}">${blown.includes(i)?"💨":"🕯️"}</button>`).join("")}</div><div style="font-size:5rem">🎂</div>`}
function hearts(x,y,n){for(let i=0;i<n;i++){const h=document.createElement("span");h.className="fly";h.textContent=["💗","💕","🌸","✨"][i%4];h.style.cssText=`left:${x}px;top:${y}px;--x:${Math.random()*220-110}px;--y:${-60-Math.random()*180}px`;document.body.append(h);setTimeout(()=>h.remove(),1400)}}
function go(n){step=n;render();scrollTo(0,0)}
function render(){
if(step<0){app.innerHTML=opened?`<div class="letter"><h2>Babi,</h2><p>Another year of you, and I’m so grateful I get to be here for it. I don’t just want to greet you. I want to give you a whole day where you feel as loved as you are.</p><h2>Will you go on a birthday date with me?</h2></div><button class="btn" data-go="0">Yes, I will 💗</button><button class="btn alt" id="no">No</button>`:`<h1>${greet}, Babi 🎂</h1><p>Something is waiting for you.</p><button class="env" id="open" aria-label="Open the letter">💌</button><p>Tap to open</p>`;return}
if(step<4){const c=chapters[step];
app.innerHTML=`<div class="hearts" aria-label="Chapter ${step+1} of 4">${"♥".repeat(step+1)+"♡".repeat(3-step)}</div><h2>${c[0]}</h2><p>${c[1]} Pick as many as your heart wants.</p><div class="grid">${c[2].map(o=>`<button class="pick" data-pick="${o[1]}" aria-pressed="${picks[step].includes(o[1])}"><span aria-hidden="true">${o[0]}</span><b>${o[1]}</b><small>${o[2]}</small></button>`).join("")}</div><p id="say"></p><button class="btn alt" id="rand">🎲 Can’t decide? Let fate choose</button><br><button class="btn alt" data-go="${step-1}">Back</button><button class="btn" id="next" data-go="${step+1}" ${picks[step].length?"":"disabled"}>${step<3?"Next chapter":"See our day"}</button>`;return}
app.innerHTML=`<h2>${done?"It’s a date, Babi! 💗":"Our day, your way"}</h2><p>January 15, 2027, in Tagaytay</p><ol>${chapters.map((c,i)=>`<li><small>${c[0]}</small>${chosen(i).map(o=>o[0]+" "+o[1]).join("<br>")}</li>`).join("")}<li><small>And one more thing</small><button class="btn alt" id="peek">🎁 Secret surprise (locked)</button></li></ol><p id="say"></p>`+(done?`<div class="letter love"><p>My Babi,</p><p>Happy birthday. Thank you for being born, and for letting me be someone who gets to celebrate you.</p><p>You make ordinary days softer and happier just by being in them. I may not always say it well, but I notice you, I appreciate you, and I’m proud of you.</p><p>Whatever we picked, my favorite part of the day will still be you. I hope this year is as kind to you as you deserve, and I hope I’m beside you for all of it.</p><p>I love you, today and on every ordinary day after.</p><p>Yours always ♡</p></div><p><b>${status[mail]||""}</b></p>${mail===""||mail==="fail"?`<button class="btn" id="resend">Send my picks to you 💌</button>`:""}${cake()}`:`<p>Press and hold the heart to seal our date.</p><button class="hold" id="hold">Hold me 💗</button><br>`)+`<button class="btn alt" data-go="0">Change choices</button>`}
function choose(name,el){const p=picks[step],i=p.indexOf(name);i<0?p.push(name):p.splice(i,1);el.setAttribute("aria-pressed",i<0);document.getElementById("next").disabled=!p.length;document.getElementById("say").textContent=i<0?say[name]:"Changed your mind? That’s allowed, birthday girl.";if(i<0){const r=el.getBoundingClientRect();hearts(r.left+r.width/2,r.top+40,10)}save()}
function dodge(b){if(dodges>3){b.textContent="Okay, yes 💗";b.dataset.go="0";return}b.style.transform=`translate(${[-90,70,-50,40][dodges]}px,${[60,90,40,70][dodges]}px)`;b.textContent=["Are you sure?","Think again 🥺","Nice try","Last chance!"][dodges++]}
app.addEventListener("pointerover",e=>{if(e.target.id==="no"&&e.pointerType==="mouse"&&dodges<4)dodge(e.target)});
let timer;
function seal(){done=true;blown=[];save();go(4);send();for(let i=0;i<3;i++)setTimeout(()=>hearts(innerWidth*(i+1)/4,innerHeight*.6,16),i*250)}
app.addEventListener("pointerdown",e=>{if(e.target.id==="hold"){e.target.classList.add("on");timer=setTimeout(seal,1500)}});
["pointerup","pointercancel"].forEach(t=>addEventListener(t,()=>{clearTimeout(timer);document.getElementById("hold")?.classList.remove("on")}));
app.addEventListener("contextmenu",e=>{if(e.target.id==="hold")e.preventDefault()});
app.addEventListener("click",e=>{
const b=e.target.closest("button");if(!b)return;
if(b.dataset.candle!==undefined){const i=+b.dataset.candle;if(!blown.includes(i)){blown.push(i);const y=scrollY;const r=b.getBoundingClientRect();hearts(r.left+20,r.top,blown.length===5?40:5);render();scrollTo(0,y)}}
else if(b.id==="resend")send();
else if(b.dataset.pick)choose(b.dataset.pick,b);
else if(b.dataset.go!==undefined){const n=+b.dataset.go;if(n<4){done=false;save()}go(n)}
else if(b.id==="open"){opened=true;render();hearts(innerWidth/2,300,18)}
else if(b.id==="no")dodge(b);
else if(b.id==="rand"){const left=[...app.querySelectorAll('.pick[aria-pressed="false"]')];if(!left.length){document.getElementById("say").textContent="You already picked everything. I love the energy.";return}const el=left[Math.random()*left.length|0];choose(el.dataset.pick,el)}
else if(b.id==="peek")document.getElementById("say").textContent="No peeking, Babi 🤫 You’ll see it on your birthday.";
else if(b.id==="hold"&&e.detail===0)seal();
else if(b.id==="copy"){const t=document.getElementById("out");const fail=()=>{t.select();b.textContent="Selected, now press copy"};
try{navigator.clipboard.writeText(t.value).then(()=>b.textContent="Copied! Send it to me 💗",fail)}catch(x){fail()}}
});
render();
for(let i=0;i<14;i++){const p=document.createElement("span");p.className="petal";p.setAttribute("aria-hidden","true");p.textContent=["🌸","🌹","💗"][i%3];p.style.cssText=`left:${Math.random()*95}%;animation-duration:${8+Math.random()*8}s;animation-delay:-${Math.random()*12}s`;document.body.append(p)}
