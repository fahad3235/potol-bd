"use strict";
const C=window.POTOL;
let lang=localStorage.getItem("potol-lang")||"en";
let tab="guide";
const T={
en:{title:"Potol BD — পটল",sub:"Offline bilingual guide to pointed gourd (পটল, Trichosanthes dioica) in Bangladesh — dioecious vines planted from cuttings not seed, BBS production, the yield gap kept apart, BARI and local varieties, ivy-gourd look-alike, disagreeing planting windows shown apart, planner, nutrition, harvest log and quiz. No live prices, no medical claims, no pesticide doses.",
tabs:{guide:"Guide",types:"Varieties & look-alikes",planner:"Planner",nutrition:"Nutrition",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All",bari:"BARI varieties",local:"Local types",lookalike:"Look-alike (not potol)",care:"Care (male vine)",favOnly:"Favourites only",fav:"Favourite",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner (labelled yield levels)",decimal:"Land (decimal / শতাংশ)",yieldLevel:"Expected yield level",calc:"Calculate",
estYield:"Estimated harvest at chosen level",range:"Full labelled range (national average → BARI reported high)",
ha:"hectares",estimate:"Yield levels are labelled and kept apart — they measure different things: national average ~13.4 t/ha (BBS 2024-25, calculated), FRG 2024 goal 25 ± 2.5 t/ha (BARC, a goal not an average), BARI Potol-1/-2 reported 30–38 t/ha (Financial Express Nov 2024). Estimates only, not a promise for your field. 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal.",
plant:"Planting date helper",plantDate:"Planting date (cuttings)",
pickGuide:"First-pick guidance: young fruit is picked 10–12 days after flowering (DAE via Barta24) or about 15 days after pollination (Financial Express, Keshabpur) — both shown, neither averaged. Harvest season runs April–October (Ishurdi paper). This app does not invent a days-to-first-harvest number.",
mainWin:"Main window: 15 October–15 November (Financial Express). BAMIS lists Ashwin–Kartik for this season.",
secondWin:"Second window: mid-February to mid-April (DAE advisory). BAMIS lists Falgun–Chaitra for this season.",
outWin:"Outside the main (15 Oct–15 Nov) and second (mid-Feb–mid-Apr) windows. Published windows differ by source — see the Guide — so check local practice before planting cuttings.",
err:"Please check the values — land and grams must be above 0 (land max 100,000 decimal, grams max 10,000), and the date must be a real date.",
nutT:"Nutrition calculator (raw pointed gourd, IFCT 2017 ICMR-NIN)",grams:"Raw pointed gourd (grams)",per:"Nutrient",amount:"Amount",
nutNote:"USDA FoodData Central has no pointed gourd entry — values here are IFCT 2017 per 100 g raw. Gopalan et al. 1989 differs (20 kcal/100 g) and is shown apart in the Guide, never averaged. Nutrient contents only — no medical claims.",
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Harvested (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",emptyLog:"No entries yet. Add your first harvest above.",badLog:"Entry rejected: a real date (not in the future) and kg above 0 are required.",
quizT:"Quiz — 8 questions",score:"Best score",check:"Check answers",again:"Try again",foot:"Potol BD · factory run #732 · works fully offline · facts web-checked 2026-12-24, sources on every card."},
bn:{title:"পটল BD — Potol",sub:"বাংলাদেশে পটলের (Trichosanthes dioica) অফলাইন দ্বিভাষিক গাইড — বীজ নয় কাটিংয়ে লাগানো দ্বিলিঙ্গ লতা, BBS উৎপাদন, আলাদা রাখা ফলনের ব্যবধান, বারি ও স্থানীয় জাত, তেলাকুচা মিল-ভুল, মতভেদ থাকা রোপণের সময় আলাদা করে দেখানো, প্ল্যানার, পুষ্টি, তোলার লগ ও কুইজ। লাইভ দাম নেই, চিকিৎসার দাবি নেই, কীটনাশকের মাত্রা নেই।",
tabs:{guide:"গাইড",types:"জাত ও মিল-ভুল",planner:"প্ল্যানার",nutrition:"পুষ্টি",log:"তোলার লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব",bari:"বারি জাত",local:"স্থানীয় ধরন",lookalike:"মিল-ভুল (পটল নয়)",care:"যত্ন (পুরুষ লতা)",favOnly:"শুধু প্রিয়",fav:"প্রিয়",empty:"কোনো জাত মেলেনি। অন্য শব্দে খুঁজুন।",
source:"সূত্র",field:"জমির প্ল্যানার (লেবেলযুক্ত ফলনের স্তর)",decimal:"জমি (শতাংশ / decimal)",yieldLevel:"প্রত্যাশিত ফলনের স্তর",calc:"হিসাব করুন",
estYield:"বেছে নেওয়া স্তরে আনুমানিক ফলন",range:"পূর্ণ লেবেলযুক্ত পরিসর (জাতীয় গড় → বারির জানানো উপরের ফলন)",
ha:"হেক্টর",estimate:"ফলনের স্তর লেবেলসহ আলাদা রাখা — এরা আলাদা জিনিস মাপে: জাতীয় গড় ~১৩.৪ টন/হেক্টর (BBS ২০২৪-২৫, হিসাব করা), FRG ২০২৪ লক্ষ্য ২৫ ± ২.৫ টন/হেক্টর (BARC, লক্ষ্য, গড় নয়), বারি পটল-১/-২ জানানো ফলন ৩০–৩৮ টন/হেক্টর (Financial Express নভেম্বর ২০২৪)। শুধু অনুমান, আপনার জমির প্রতিশ্রুতি নয়। ১ শতাংশ = ৪০.৪৬৮৬ বর্গমিটার; ১ হেক্টর = ২৪৭.১০৫ শতাংশ।",
plant:"রোপণের তারিখ সহায়ক",plantDate:"রোপণের তারিখ (কাটিং)",
pickGuide:"প্রথম তোলার নির্দেশনা: কচি ফল ফুল ফোটার ১০–১২ দিনে (Barta24-এ DAE) অথবা পরাগায়নের প্রায় ১৫ দিনে (Financial Express, কেশবপুর) তোলা হয় — দুটোই দেখানো, গড় করা হয়নি। তোলার মৌসুম এপ্রিল–অক্টোবর (ঈশ্বরদী গবেষণাপত্র)। এই অ্যাপ প্রথম তোলা পর্যন্ত দিনের সংখ্যা বানায় না।",
mainWin:"প্রধান সময়: ১৫ অক্টোবর–১৫ নভেম্বর (Financial Express)। BAMIS-এ এই মৌসুম আশ্বিন–কার্তিক।",
secondWin:"দ্বিতীয় সময়: ফেব্রুয়ারির মাঝামাঝি থেকে এপ্রিলের মাঝামাঝি (DAE পরামর্শ)। BAMIS-এ এই মৌসুম ফাল্গুন–চৈত্র।",
outWin:"প্রধান (১৫ অক্টোবর–১৫ নভেম্বর) ও দ্বিতীয় (ফেব্রুয়ারির মাঝামাঝি–এপ্রিলের মাঝামাঝি) সময়ের বাইরে। প্রকাশিত সময় সূত্রভেদে আলাদা — গাইড দেখুন — তাই কাটিং লাগানোর আগে স্থানীয় প্রচলন যাচাই করুন।",
err:"মান যাচাই করুন — জমি ও গ্রাম ০-এর বেশি হতে হবে (জমি সর্বোচ্চ ১,০০,০০০ শতাংশ, গ্রাম সর্বোচ্চ ১০,০০০), তারিখ হতে হবে আসল তারিখ।",
nutT:"পুষ্টি হিসাব (কাঁচা পটল, IFCT ২০১৭ ICMR-NIN)",grams:"কাঁচা পটল (গ্রাম)",per:"পুষ্টি উপাদান",amount:"পরিমাণ",
nutNote:"USDA FoodData Central-এ পটলের এন্ট্রি নেই — এখানকার মান IFCT ২০১৭, প্রতি ১০০ গ্রাম কাঁচা পটলে। Gopalan et al. ১৯৮৯-এ ভিন্ন (২০ কিলোক্যালরি/১০০ গ্রাম), গাইডে আলাদা দেখানো — গড় করা হয় না। শুধু পুষ্টির পরিমাণ — চিকিৎসার দাবি নয়।",
logT:"তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তুলেছেন (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"এন্ট্রি",emptyLog:"এখনো এন্ট্রি নেই। প্রথম তোলা উপরে যোগ করুন।",badLog:"এন্ট্রি বাতিল: আসল তারিখ (ভবিষ্যতের নয়) ও ০-এর বেশি কেজি লাগবে।",
quizT:"কুইজ — ৮ প্রশ্ন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",foot:"Potol BD · ফ্যাক্টরি রান #732 · সম্পূর্ণ অফলাইন · তথ্য যাচাই ২০২৬-১২-২৪, প্রতি কার্ডে সূত্র।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const fmt=v=>num(Number(v).toLocaleString("en-IN"));
function card(x){const d=x[lang];return `<article class="card"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    let favs=[];try{favs=JSON.parse(localStorage.getItem("potol-favs")||"[]");}catch(e){favs=[];}
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="bari">${t.bari}</option><option value="local">${t.local}</option><option value="lookalike">${t.lookalike}</option><option value="care">${t.care}</option></select>
    <label class="row"><input id="favOnly" type="checkbox"> ${t.favOnly}</label></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value,fo=$("favOnly").checked;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!fo||favs.includes(x.id))&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button type="button" class="fav${favs.includes(x.id)?" on":""}" data-fav="${x.id}" aria-pressed="${favs.includes(x.id)}">★ ${t.fav}</button><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;
      document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
        favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];
        localStorage.setItem("potol-favs",JSON.stringify(favs));draw();});};
    $("q").oninput=draw;$("kind").onchange=draw;$("favOnly").onchange=draw;draw();
  }
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <label>${t.yieldLevel}<select id="yLevel">${C.YIELD_LEVELS.map(y=>`<option value="${y.key}">${esc(y[lang])}</option>`).join("")}</select></label>
    <button id="fBtn" type="button">${t.calc}</button><div id="fOut" class="out"></div></section>
    <section class="card"><h3>${t.plant}</h3>
    <label>${t.plantDate}<input id="plantDate" type="date" value="2026-10-20"></label>
    <button id="sBtn" type="button">${t.calc}</button><div id="sOut" class="out"></div></section>
    <p class="src">${t.estimate}</p>`;
    $("fBtn").onclick=()=>{const r=C.planner(parseFloat($("dec").value),$("yLevel").value);
      $("fOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} (${fmt(r.m2)} m²)<br>
      ${t.estYield}: <b>${fmt(r.yieldKg)} kg</b><br>
      ${t.range}: <b>${fmt(r.rangeKg[0])}–${fmt(r.rangeKg[1])} kg</b></p>`;};
    $("sBtn").onclick=()=>{const r=C.plantingHelper($("plantDate").value);
      const note=r.season==="main"?t.mainWin:r.season==="second"?t.secondWin:t.outWin;
      $("sOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p><span class="${r.inWindow?"why good":"why bad"}">${note}</span><br>${t.pickGuide}</p>`;};
  }
  else if(tab==="nutrition"){
    app.innerHTML=`<section class="card"><h3>${t.nutT}</h3>
    <label>${t.grams}<input id="grams" type="number" min="0" step="any" value="200"></label>
    <button id="nBtn" type="button">${t.calc}</button><div id="nOut" class="out"></div>
    <p class="src">${t.nutNote}</p></section>`;
    $("nBtn").onclick=()=>{const r=C.nutrition(parseFloat($("grams").value));
      $("nOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<table><tr><th>${t.per}</th><th>${t.amount}</th></tr>${r.rows.map(x=>`<tr><td>${esc(x[lang])}</td><td><b>${num(x.amount)}</b> ${esc(x.unit)}</td></tr>`).join("")}</table>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("potol-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("potol-log",JSON.stringify(list));
    const today=new Date().toLocaleDateString("en-CA");
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date" max="${today}"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button">${t.add}</button><div id="lMsg" class="out"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button">${t.export}</button>
    <label class="file">${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button">${t.erase}</button></div></section>`;
    const draw=()=>{const tot=C.logTotals(list);
      $("lList").innerHTML=list.length?`<p><b>${num(tot.count)} ${t.total} · ${num(tot.kg)} kg</b></p>`+list.map((e,i)=>`<p class="row">${num(e.date)} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(C.validateLog(e,today).error){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="potol-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(C.validateImport(arr,today).error)throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("potol-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button">${t.check}</button> <button id="qAgain" type="button">${t.again}</button><div id="qOut" class="out"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;w.className="why "+(ok?"good":"bad");});
      const prev=Number(localStorage.getItem("potol-quiz-best")||-1);
      if(score>prev)localStorage.setItem("potol-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("potol-lang",lang);render();};
render();
