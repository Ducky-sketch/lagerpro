const fields = [
"Güter annehmen und kontrollieren","Güter lagern","Güter bearbeiten","Güter transportieren",
"Güter kommissionieren","Güter verpacken","Touren planen","Güter verladen",
"Güter versenden","Logistische Prozesse optimieren","Güter beschaffen","Kennzahlen ermitteln und auswerten"
];
const KEY="lagerpro-state-v1";
const defaults={year:null,done:{},exams:{},xp:0,level:1};
let state;
try{state={...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{state={...defaults}}
const app=document.getElementById("app");
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function totalDone(){return Object.values(state.done).filter(Boolean).length}
function render(){
 document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 if(!state.year){renderOnboarding();return}
 ({home:renderHome,fields:renderFields,exams:renderExams,profile:renderProfile}[tab]||renderHome)();
}
let tab="home";
function renderOnboarding(){
 app.innerHTML=`<section class="card hero"><div class="eyebrow">Willkommen bei</div><h1>LagerPro 📦</h1><p>Deine Ausbildung. Deine Lernziele. Und ein Maskottchen, das garantiert nicht die Klappe hält.</p></section>
 <h2>In welchem Ausbildungsjahr bist du?</h2><p>Wir setzen deinen Schwerpunkt auf dieses Jahr. Alle anderen Lernjahre und Lernfelder bleiben zugänglich.</p>
 ${[1,2,3].map(n=>`<button class="choice" data-year="${n}"><strong>${n}. Ausbildungsjahr</strong><div class="muted">${["Grundlagen aufbauen","Wissen vertiefen","Prüfungswissen festigen"][n-1]}</div></button>`).join("")}
 <div class="notice">Deine Auswahl kannst du später in deinem Profil ändern.</div>`;
 app.querySelectorAll("[data-year]").forEach(b=>b.onclick=()=>{state.year=+b.dataset.year;save();render()});
}
function renderHome(){
 const pct=Math.round((totalDone()/fields.length)*100);
 app.innerHTML=`<section class="card hero"><div class="eyebrow">Dein Lern-Dashboard</div><h1>Na, Lagerlegende! 😈</h1><p>Bereit, heute ein paar Paletten Wissen zu bewegen? Dein Gabelstapler wartet schon.</p><div class="row"><span class="muted">${state.year}. Ausbildungsjahr ausgewählt</span><span class="pill">Level ${state.level}</span></div></section>
 <section class="card"><div class="row"><strong>Dein Lernfortschritt</strong><span class="big">${pct}%</span></div><div class="progress"><span style="width:${pct}%"></span></div><div class="muted">${totalDone()} von ${fields.length} Lernfeldern als begonnen markiert</div></section>
 <div class="grid"><button class="field" data-go="fields">📚<strong>Lernfelder</strong><small>Alle 12 Lernfelder</small></button><button class="field" data-go="exams">📝<strong>Klausuren</strong><small>Selbst starten, wenn bereit</small></button></div>
 <section class="card"><div class="row"><strong>Spruch des Lager-Chaoten</strong><span>📦</span></div><p>„Ordnung ist das halbe Leben. Die andere Hälfte ist die Palette, die du gerade falsch herum abgestellt hast.“ 😂</p></section>`;
 app.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{tab=b.dataset.go;render()});
}
function renderFields(){
 app.innerHTML=`<div class="eyebrow">Lernzentrum</div><h1>Deine 12 Lernfelder</h1><p>Wähle ein Lernfeld. Inhalte für alle drei Ausbildungsjahre sind vorgesehen; dein ${state.year}. Jahr wird hervorgehoben.</p><div class="grid">${fields.map((f,i)=>`<button class="field" data-field="${i}"><span class="num">Lernfeld ${i+1}</span><strong>${f}</strong><small>${state.done[i]?"✓ Als begonnen markiert":"Noch nicht begonnen"}</small></button>`).join("")}</div>`;
 app.querySelectorAll("[data-field]").forEach(b=>b.onclick=()=>openField(+b.dataset.field));
}
function openField(i){
 app.innerHTML=`<button class="btn secondary" id="back">← Lernfelder</button><div class="eyebrow">Lernfeld ${i+1}</div><h1>${fields[i]}</h1><p>Hier entsteht dein vollständiger Lernbereich mit Kapiteln, Erklärungen, Übungen, Karteikarten, Rechenaufgaben und Klausuren für alle drei Ausbildungsjahre.</p>
 <section class="card"><div class="row"><strong>Dein Lernbereich</strong><span class="pill">${state.year}. Jahr im Fokus</span></div><div class="list-item">📖 Lernkapitel <span class="muted">Inhalte werden ergänzt</span></div><div class="list-item">🧠 Quiz & Übungen <span class="muted">In Vorbereitung</span></div><div class="list-item">🃏 Karteikarten <span class="muted">In Vorbereitung</span></div><div class="list-item">📝 Klausur <span class="muted">Selbst startbar</span></div></section>
 <div class="notice">Der Lernstoff wird fachlich geprüft und schrittweise ergänzt. Diese Startversion enthält noch keine vollständigen Lehrinhalte oder echten IHK-Klausuren.</div><button class="btn full" id="mark">Lernfeld als begonnen markieren</button>`;
 document.getElementById("back").onclick=()=>{tab="fields";render()};
 document.getElementById("mark").onclick=()=>{state.done[i]=true;save();openField(i)};
}
function renderExams(){
 const completed=Object.values(state.exams).filter(Boolean).length;
 app.innerHTML=`<div class="eyebrow">Prüfungstrainer</div><h1>Klausuren</h1><p>Du bestimmst, wann du eine Klausur startest. Für den vollständigen Abschluss müssen alle vorgesehenen Klausuren absolviert werden.</p><section class="card"><div class="row"><strong>Abgeschlossene Klausuren</strong><span class="big">${completed}</span></div><div class="notice">Klausuren mit Zeitlimit, Bewertung und ausführlichen Lösungen werden im nächsten Ausbauschritt ergänzt.</div></section>${fields.map((f,i)=>`<div class="list-item row"><div><strong>${f}</strong><div class="muted">Lernfeld ${i+1}</div></div><span class="pill">${state.exams[i]?"Abgeschlossen":"Offen"}</span></div>`).join("")}`;
}
function renderProfile(){
 app.innerHTML=`<div class="eyebrow">Dein Profil</div><h1>Dein LagerPro</h1><section class="card"><div class="row"><strong>Ausbildungsjahr</strong><span class="pill">${state.year}. Jahr</span></div><label for="year">Schwerpunkt ändern</label><select id="year"><option value="1">1. Ausbildungsjahr</option><option value="2">2. Ausbildungsjahr</option><option value="3">3. Ausbildungsjahr</option></select><button class="btn full" id="saveYear">Speichern</button></section><section class="card"><div class="row"><strong>Level</strong><span class="big">${state.level}</span></div><div class="muted">${state.xp} XP gesammelt</div></section><button class="btn secondary full" id="reset">Fortschritt zurücksetzen</button><p class="muted">Dein Lernstand wird lokal auf diesem Gerät gespeichert. Diese Startversion synchronisiert noch nicht zwischen mehreren Geräten.</p>`;
 document.getElementById("year").value=state.year;
 document.getElementById("saveYear").onclick=()=>{state.year=+document.getElementById("year").value;save();tab="home";render()};
 document.getElementById("reset").onclick=()=>{if(confirm("Wirklich den lokalen Lernfortschritt löschen?")){state={...defaults};save();render()}};
}
document.querySelectorAll(".bottom-nav button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
document.getElementById("settingsBtn").onclick=()=>{tab="profile";render()};
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();