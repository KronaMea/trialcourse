<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Goal-Setting Lab</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#eef4f2;--card:#fff;--ink:#14324a;--line:#b9cfca;--hi:#f2b134;color-scheme:light}
@media(prefers-color-scheme:dark){:root{--bg:#0f1f2c;--card:#17303f;--ink:#e8f1ef;--line:#3c5a68;color-scheme:dark}}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 'Atkinson Hyperlegible',Verdana,sans-serif}
main{max-width:820px;margin:auto;padding:20px}
h1,h2{font-family:'Bricolage Grotesque','Trebuchet MS',sans-serif;line-height:1.1}
h1{font-size:clamp(2.4rem,8vw,4.2rem);margin:.6em 0 .2em}
h2{margin-top:2em;border-top:6px solid var(--hi);padding-top:.5em}
a{color:inherit}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:4px 18px;margin:12px 0}
label{display:block;font-weight:700;margin:14px 0 4px}
textarea,input,select{box-sizing:border-box;width:100%;font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:8px}
textarea{min-height:80px}
button{font:inherit;font-weight:700;background:var(--hi);color:#14324a;border:0;border-radius:6px;padding:10px 18px;margin:12px 0;cursor:pointer}
.days{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.ok{border:3px solid #2e9e6b}.no{border:3px solid #d0574f}
</style>
</head>
<body><main>
<h1>The Goal-Setting Lab</h1>
<p>Can you turn an ambition into an achievable goal in 90 days?</p>

<h2>Your task</h2>
<p>You are goal-setting consultants. Investigate, then design a 90-day plan that works in real life, not just on paper.</p>
<p>Roles: <b>Researcher</b> finds information, <b>Analyst</b> checks and summarises it, <b>Consultant</b> presents and defends it. In a pair, share the Consultant role.</p>
<div class="card"><p><b>Your client: Alex, 23</b>, linguistics graduate with good English but no professional translation experience.</p>
<p>“I want to become a successful freelance translator, build a strong portfolio and start earning money within three months.”</p>
<p>Has: 10 hours a week, €150 a month, a laptop. Challenges: full-time job, procrastination, trouble prioritising, over-ambitious deadlines.</p></div>

<h2>Mission 1. Investigate (7 min)</h2>
<p>Team A reads <a target="_blank" href="https://www.colorado.edu/artssciences-advising/resource-library/life-skills/SMART-goals-action-plans">University of Colorado Boulder</a>. Team B reads <a target="_blank" href="https://success.oregonstate.edu/learning-corner/procrastination-motivation/goal-setting-101">Oregon State University</a>. Then swap findings.</p>
<div id="m1"></div>

<h2>Mission 2. Decode the language (8 min)</h2>
<div id="match"></div>
<p>Now complete the sentences. Change the form if necessary.</p>
<div id="gaps"></div>
<button id="check">Check answers</button> <span id="score" role="status"></span>

<h2>Mission 3. Goal makeover (8 min)</h2>
<div class="card"><p>“I will become a professional freelance translator, earn €3,000 a month, build a portfolio of 20 projects and find 10 regular clients within 90 days. I will work on this every evening after my full-time job.”</p></div>
<div id="m3"></div>

<h2>Mission 4. The 90-day strategy (15 min)</h2>
<p>Negotiate before you type: “Wouldn’t that be too ambitious?” “I see your point, but…” “What if Alex doesn’t have enough time?”</p>
<p>Include 3 measurable milestones, 2 setbacks with solutions and at least 4 target expressions.</p>
<div id="goal"></div><div class="days" id="days"></div><div id="rest"></div>
<p id="used" role="status"></p>
<button id="copy">Copy our plan</button> <span id="copied" role="status"></span>
<textarea id="out" hidden aria-label="Your plan as text"></textarea>

<h2>Present and reflect</h2>
<p>3 minutes to present. The other team asks two questions, e.g. “How will Alex maintain momentum?”</p>
<p>You will be assessed on: a realistic plan, reasons for your decisions, natural use of the target language and answers to questions.</p>
<p>Exit ticket (Zoom chat): one sentence about your own goal using a new expression.</p>
</main>
<script>
const $=id=>document.getElementById(id);
const field=(box,id,text)=>$(box).insertAdjacentHTML('beforeend',`<div><label for="${id}">${text}</label><textarea id="${id}" data-save></textarea></div>`);
field('m1','q1','Why is a big ambition not enough?');
field('m1','q2','Three features of an achievable goal');
field('m1','q3','How can you handle obstacles and track progress?');
field('m3','p','Four problems with this plan');
field('m3','g','Our realistic version, and why it is better');
field('goal','main','Main goal for Day 90');
['1–30','31–60','61–90'].forEach((d,i)=>field('days','d'+i,'Days '+d));
field('rest','res','How we use 10 hours a week and €150 a month');
field('rest','risk','Setbacks and solutions');
field('rest','acc','How Alex stays accountable');

const words=['overestimate one’s capacity','allocate resources','prioritise competing demands','anticipate potential setbacks','establish measurable milestones','maintain momentum','fall short of expectations','hold oneself accountable'];
const defs=[['to keep making progress',5],['to accept responsibility for keeping your commitments',7],['to expect more of yourself than is realistic',0],['to divide time, money or energy',1],['to identify possible problems in advance',3],['to set clear intermediate targets',4],['to fail to reach the expected standard',6],['to decide which of several demands comes first',2]];
defs.forEach(([d,a],i)=>$('match').insertAdjacentHTML('beforeend',`<label for="m${i}">${d}</label><select id="m${i}" data-save data-a="^${words[a]}$"><option value="">Choose an expression</option>${words.map(w=>`<option>${w}</option>`).join('')}</select>`));

const gaps=[
['If you forget about your full-time job when planning, you may end up ___.','^overestimating (your|my|their|one.?s) capacity$'],
['With only €150 and 10 hours, Alex must ___ carefully so every euro and hour has a purpose.','^allocate (the |their )?resources$'],
['When work, a translation sample and a course all need attention tonight, you have to ___.','^priorit[is]se competing demands$'],
['“Improve my portfolio” is vague. “One sample by Day 14, three by Day 45” helps you ___.','^establish measurable milestones$'],
['A client may reply late or your laptop may break, so ___ before you start.','^anticipate potential setbacks$'],
['Week 7 feels slow. A small weekly win helps you ___.','^maintain (your )?momentum$']];
gaps.forEach(([s,a],i)=>$('gaps').insertAdjacentHTML('beforeend',`<label for="f${i}">${i+1}. ${s}</label><input id="f${i}" data-save data-a="${a}" autocomplete="off">`));

$('check').onclick=()=>{let n=0,all=document.querySelectorAll('[data-a]');
all.forEach(e=>{const ok=new RegExp(e.dataset.a,'i').test(e.value.trim());e.className=ok?'ok':'no';e.setAttribute('aria-invalid',!ok);n+=ok});
$('score').textContent=`${n} of ${all.length} correct. Fix the red ones and check again.`};

const plan=['main','d0','d1','d2','res','risk','acc'];
const stems=[/overestimat\w* .{0,12}capacity/i,/allocat\w* .{0,12}resources/i,/priorit\w* .{0,12}competing demands/i,/anticipat\w* .{0,12}setbacks?/i,/establish\w* .{0,12}milestones?/i,/(maintain|keep)\w* .{0,12}momentum/i,/(fall|falls|fell|fallen|falling) short of/i,/(hold|holds|held|holding) \w+ accountable/i];
function count(){const t=plan.map(i=>$(i).value).join(' ');$('used').textContent=`Target expressions in your plan: ${stems.filter(r=>r.test(t)).length} of 8`}

document.querySelectorAll('[data-save]').forEach(e=>{
try{e.value=localStorage.getItem('gsl-'+e.id)||''}catch(x){}
e.addEventListener('input',()=>{e.className='';count();try{localStorage.setItem('gsl-'+e.id,e.value)}catch(x){}})});
count();

$('copy').onclick=async()=>{const t=plan.map(i=>document.querySelector(`label[for=${i}]`).textContent+':\n'+$(i).value).join('\n\n');
try{await navigator.clipboard.writeText(t);$('copied').textContent='Copied. Paste it into the Zoom chat.'}
catch(x){$('out').hidden=false;$('out').value=t;$('out').select();$('copied').textContent='Select the text below and copy it.'}};
</script>
</body>
</html>
