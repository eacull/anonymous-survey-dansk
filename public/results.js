const totalResponses = 11;

const safetyResults = [
  { code:"B1", label:{da:"Offentlige rum om dagen",en:"Public spaces during the day"}, average:4.64, n:11, dist:[0,0,0,4,7], na:0 },
  { code:"B2", label:{da:"Offentlige rum efter mørke",en:"Public spaces after dark"}, average:4.00, n:9, dist:[0,0,1,7,1], na:2 },
  { code:"B3", label:{da:"Gå alene efter mørke",en:"Walking alone after dark"}, average:3.70, n:10, dist:[0,1,2,6,1], na:1 },
  { code:"B4", label:{da:"Vente på kollektiv trafik",en:"Waiting for public transport"}, average:3.67, n:9, dist:[0,1,3,3,2], na:2 },
  { code:"B5", label:{da:"Bruge kollektiv trafik",en:"Using public transport"}, average:3.80, n:10, dist:[0,2,0,6,2], na:1 },
  { code:"B6", label:{da:"Cykle efter mørke",en:"Cycling after dark"}, average:4.50, n:8, dist:[0,0,0,4,4], na:3 },
  { code:"B7", label:{da:"Midtby eller natteliv efter mørke",en:"City centre or nightlife after dark"}, average:4.00, n:10, dist:[0,0,1,8,1], na:1 },
  { code:"B8", label:{da:"Parker efter mørke",en:"Parks after dark"}, average:2.50, n:10, dist:[2,3,3,2,0], na:1 }
];

const resultGroups = {
  sample: [
    {code:"A1",title:{da:"Aldersgruppe",en:"Age group"},items:[["18–24",7],["25–34",3],["45–54",1]]},
    {code:"A2",title:{da:"Køn",en:"Gender"},items:[[{da:"Kvinde",en:"Woman"},11]]},
    {code:"A3",title:{da:"Tilknytning til Aarhus",en:"Connection to Aarhus"},items:[[{da:"Bor i Aarhus",en:"Resident"},4],[{da:"Studerende/elev",en:"Student"},4],[{da:"Besøgende",en:"Visitor"},3]]},
    {code:"A4",title:{da:"Færden efter mørke",en:"Frequency after dark"},items:[[{da:"Dagligt",en:"Daily"},2],[{da:"Flere gange om ugen",en:"Several times a week"},1],[{da:"Ca. ugentligt",en:"About weekly"},4],[{da:"Sjældnere",en:"Less often"},2],[{da:"Aldrig",en:"Never"},2]]}
  ],
  concerns: [
    {code:"C1",title:{da:"Forhold der reducerer tryghed",en:"Factors reducing safety"},multi:true,items:[[{da:"Få mennesker / øde område",en:"Few people / isolated area"},10],[{da:"Chikane eller truende adfærd",en:"Harassment or threatening behaviour"},8],[{da:"Trængsel / berusede personer",en:"Crowding / intoxicated people"},6],[{da:"Dårlig belysning",en:"Poor lighting"},5],[{da:"Dårligt udsyn / skjulte hjørner",en:"Blocked sightlines / hidden corners"},2],[{da:"Lang ventetid på kollektiv trafik",en:"Long waits for public transport"},1]]},
    {code:"C2",title:{da:"Rejsevalg på grund af utryghed",en:"Travel choices due to safety concerns"},multi:true,items:[[{da:"Ingen af disse",en:"None of these"},5],[{da:"Ændret rute",en:"Changed route"},4],[{da:"Undgået et sted eller tidspunkt",en:"Avoided a place or time"},3],[{da:"Følges med nogen",en:"Travelled with someone"},3],[{da:"Ønsker ikke at svare",en:"Prefer not to say"},1]]}
  ],
  experience: [
    {code:"D1",title:{da:"Selv oplevet utryg adfærd",en:"Personally experienced unsafe behaviour"},items:[[{da:"Ja",en:"Yes"},4],[{da:"Nej",en:"No"},5],[{da:"Ikke sikker",en:"Not sure"},1],[{da:"Ønsker ikke at svare",en:"Prefer not to say"},1]]},
    {code:"D2",title:{da:"Set utryg adfærd mod andre",en:"Witnessed unsafe behaviour"},items:[[{da:"Ja",en:"Yes"},3],[{da:"Nej",en:"No"},4],[{da:"Ikke sikker",en:"Not sure"},3],[{da:"Ønsker ikke at svare",en:"Prefer not to say"},1]]},
    {code:"D3",title:{da:"Ved hvor hjælp kan søges",en:"Knows where to seek help"},items:[[{da:"Ja",en:"Yes"},3],[{da:"Nej",en:"No"},5],[{da:"Ikke sikker",en:"Not sure"},2],[{da:"Ønsker ikke at svare",en:"Prefer not to say"},1]]}
  ],
  solutions: [
    {code:"E1",title:{da:"Prioriterede forbedringer",en:"Priority improvements"},multi:true,items:[[{da:"Bedre belysning",en:"Better lighting"},4],[{da:"Mere personale / tryghedsværter",en:"More staff / trained stewards"},4],[{da:"Let adgang til anmeldelse og hjælp",en:"Easy reporting and help information"},4],[{da:"Tryggere gang- og cykelruter",en:"Safer walking and cycling routes"},3],[{da:"Træning mod chikane og for vidner",en:"Bystander and anti-harassment training"},3],[{da:"Bedre udsyn / vedligeholdelse",en:"Clearer sightlines / maintenance"},2],[{da:"Hyppigere nattransport",en:"More frequent night transport"},2],[{da:"Flere aktiviteter i byrummet",en:"More activity in public spaces"},2],[{da:"Oplysningskampagne",en:"Public awareness campaign"},1]]},
    {code:"E2",title:{da:"Tillid til lokale myndigheder",en:"Confidence in local authorities"},items:[[{da:"1 · Meget lav",en:"1 · Very low"},1],["2",0],[{da:"3 · Hverken/eller",en:"3 · Neither"},3],[{da:"4 · Høj",en:"4 · High"},2],[{da:"5 · Meget høj",en:"5 · Very high"},1],[{da:"Ikke sikker",en:"Not sure"},4]],note:{da:"Gennemsnit blandt 7 numeriske svar: 3,29 / 5",en:"Mean among 7 numeric responses: 3.29 / 5"}}
  ]
};

const text = {
  kpis:[
    {value:"11",label:{da:"anonyme svar",en:"anonymous responses"}},
    {value:"2.50",valueDa:"2,50",label:{da:"laveste score: parker efter mørke",en:"lowest score: parks after dark"}},
    {value:"10/11",label:{da:"valgte øde områder som en bekymring",en:"selected isolated areas as a concern"}},
    {value:"4",label:{da:"prioriterede bedre belysning",en:"prioritised better lighting"}}
  ],
  findings:[
    {value:"−2.14",valueDa:"−2,14",label:{da:"point mellem tryghed om dagen og i parker efter mørke.",en:"points between daytime safety and parks after dark."}},
    {value:"8/11",label:{da:"valgte chikane eller truende adfærd som en faktor.",en:"selected harassment or threatening behaviour as a factor."}},
    {value:"5/11",label:{da:"sagde, at de ikke ved, hvor de kan søge hjælp.",en:"said they do not know where to seek help."}}
  ]
};

const localLabel = (label, language) => typeof label === "string" ? label : label[language];
const pct = count => Math.round(count / totalResponses * 100);
const score = (value, language) => value.toFixed(2).replace(".", language === "da" ? "," : ".");

function renderKpis(language){
  document.querySelector("#kpi-grid").innerHTML=text.kpis.map(item=>`<div class="kpi"><strong>${language==="da"&&item.valueDa?item.valueDa:item.value}</strong><span>${localLabel(item.label,language)}</span></div>`).join("");
}

function renderFindings(language){
  document.querySelector("#findings-grid").innerHTML=text.findings.map(item=>`<article class="finding-card"><strong>${language==="da"&&item.valueDa?item.valueDa:item.value}</strong><p>${localLabel(item.label,language)}</p></article>`).join("");
}

function renderSafety(language){
  document.querySelector("#safety-chart").innerHTML=safetyResults.map(item=>{
    const tone=item.average<3?" concern":item.average<4?" caution":"";
    return `<div class="bar-row"><span class="bar-label">${item.code} · ${localLabel(item.label,language)}</span><span class="bar-track" role="img" aria-label="${localLabel(item.label,language)}: ${score(item.average,language)} ${language==="da"?"ud af":"out of"} 5"><span class="bar-fill${tone}" data-width="${item.average/5*100}"></span></span><span class="bar-value">${score(item.average,language)} / 5 · n=${item.n}</span></div>`;
  }).join("");
  document.querySelectorAll(".bar-fill[data-width]").forEach(bar=>bar.style.width=`${bar.dataset.width}%`);

  document.querySelector("#safety-table-head").innerHTML=`<tr><th>${language==="da"?"Situation":"Situation"}</th><th>${language==="da"?"Gns.":"Mean"}</th><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>N/A</th></tr>`;
  document.querySelector("#safety-table-body").innerHTML=safetyResults.map(item=>`<tr><td>${item.code} · ${localLabel(item.label,language)}</td><td>${score(item.average,language)}</td><td>${item.n}</td>${item.dist.map(value=>`<td>${value}</td>`).join("")}<td>${item.na}</td></tr>`).join("");
}

function resultCard(group, language){
  const rows=group.items.map(([label,count])=>`<div class="mini-row"><span class="mini-label">${localLabel(label,language)}</span><span class="mini-track" aria-hidden="true"><span class="mini-fill" data-width="${pct(count)}"></span></span><span class="mini-value">${count} · ${pct(count)}%</span></div>`).join("");
  const multi=group.multi?`<p class="section-note">${language==="da"?"Flere valg var mulige.":"Multiple selections were allowed."}</p>`:"";
  const note=group.note?`<p class="section-note"><strong>${localLabel(group.note,language)}</strong></p>`:"";
  return `<article class="result-card"><h3><span class="q-code">${group.code}</span>${localLabel(group.title,language)}</h3><div class="mini-bars">${rows}</div>${multi}${note}</article>`;
}

function renderGroups(language){
  [["sample-grid",resultGroups.sample],["concerns-grid",resultGroups.concerns],["experience-grid",resultGroups.experience],["solutions-grid",resultGroups.solutions]].forEach(([id,groups])=>{
    document.querySelector(`#${id}`).innerHTML=groups.map(group=>resultCard(group,language)).join("");
  });
  document.querySelectorAll(".mini-fill[data-width]").forEach(bar=>bar.style.width=`${bar.dataset.width}%`);
}

function renderSuggestion(language){
  const quote=language==="da"?"Nød- eller tryghedsknapper på utrygge steder samt tydelig visuel vejledning om, hvad man kan gøre og hvor man kan få hjælp.":"Emergency or safety buttons in places that feel unsafe, plus clear visual guidance explaining what to do and where to get help.";
  document.querySelector("#suggestions").innerHTML=`<article class="suggestion-card"><span class="privacy-badge">${language==="da"?"1 unikt fritekstforslag · afidentificeret":"1 unique free-text suggestion · de-identified"}</span><blockquote>“${quote}”</blockquote><small>${language==="da"?"Kort, kurateret omskrivning. Sted- og hændelsesoplysninger er udeladt for at beskytte anonymiteten.":"Concise curated paraphrase. Location and incident details were omitted to protect anonymity."}</small></article>`;
}

function setLanguage(language){
  document.documentElement.lang=language;
  document.querySelectorAll("[data-language]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.language===language)));
  document.title=language==="da"?"Tryg i Aarhus · Resultater":"Safe in Aarhus · Results";
  localStorage.setItem("survey-language",language);
  renderKpis(language); renderFindings(language); renderSafety(language); renderGroups(language); renderSuggestion(language);
}

document.querySelectorAll("[data-language]").forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.language)));
setLanguage(localStorage.getItem("survey-language")==="en"?"en":"da");
