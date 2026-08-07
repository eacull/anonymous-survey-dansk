const copy = {
  age: {name:"age_group", type:"radio", items:[["16_17","16–17","16–17"],["18_24","18–24","18–24"],["25_34","25–34","25–34"],["35_44","35–44","35–44"],["45_54","45–54","45–54"],["55_64","55–64","55–64"],["65_plus","65+","65+"],["prefer_not","Ønsker ikke at svare","Prefer not to say"]]},
  gender: {name:"gender",type:"radio",items:[["woman","Kvinde","Woman"],["man","Mand","Man"],["nonbinary_other","Nonbinær / en anden identitet","Non-binary / another identity"],["prefer_not","Ønsker ikke at svare","Prefer not to say"]]},
  connection: {name:"aarhus_connection",type:"radio",items:[["resident","Bor i Aarhus","Resident"],["student","Studerende/elev","Student"],["work","Arbejder her","Work here"],["visitor","Besøgende","Visitor"],["prefer_not","Ønsker ikke at svare","Prefer not to say"]]},
  frequency: {name:"after_dark_frequency",type:"radio",items:[["daily","Dagligt","Daily"],["several_week","Flere gange om ugen","Several times a week"],["weekly","Ca. ugentligt","About weekly"],["less_often","Sjældnere","Less often"],["never","Aldrig","Never"]]},
  factors: {name:"unsafe_factors",type:"checkbox",items:[["poor_lighting","Dårlig belysning","Poor lighting"],["isolated","Få mennesker / øde område","Few people / isolated area"],["blind_spots","Dårligt udsyn eller skjulte hjørner","Blocked sightlines or hidden corners"],["transport_wait","Lang ventetid på kollektiv trafik","Long waits for public transport"],["harassment","Chikane eller truende adfærd","Harassment or threatening behaviour"],["unsafe_routes","Utrygge kryds eller ruter","Unsafe crossings or routes"],["no_help","Intet personale eller synlig hjælp","No staff or visible help"],["crowding_intoxication","Trængsel / berusede personer","Crowding / intoxicated people"],["none","Ingen af disse","None of these"]]},
  travel: {name:"travel_changes",type:"checkbox",items:[["changed_route","Ændret rute","Changed route"],["avoided","Undgået et sted eller tidspunkt","Avoided a place or time"],["with_someone","Følges med nogen","Travelled with someone"],["taxi_car","Valgt taxa/bil i stedet","Used taxi/car instead"],["shared_journey","Delt rejse / kontaktet nogen","Shared journey / contacted someone"],["none","Ingen af disse","None of these"],["prefer_not","Ønsker ikke at svare","Prefer not to say"]]},
  improvements: {name:"improvements",type:"checkbox",items:[["lighting","Bedre belysning","Better lighting"],["sightlines","Bedre udsyn / vedligeholdelse","Clearer sightlines / maintenance"],["night_transport","Hyppigere nattransport","More frequent night transport"],["staff_stewards","Mere personale / uddannede tryghedsværter","More staff or trained stewards"],["walking_cycling","Tryggere gang- og cykelruter","Safer walking and cycling routes"],["reporting_info","Let adgang til anmeldelse og hjælp","Easy reporting and help information"],["bystander_training","Træning mod chikane og for vidner","Bystander and anti-harassment training"],["active_spaces","Flere mennesker og aktiviteter i byrummet","More people and activities in public spaces"],["awareness","Oplysningskampagne","Public awareness campaign"]]},
  confidence: {name:"authority_confidence",type:"radio",items:[["1","1 Meget lav","1 Very low"],["2","2 Lav","2 Low"],["3","3 Hverken/eller","3 Neither"],["4","4 Høj","4 High"],["5","5 Meget høj","5 Very high"],["not_sure","Ikke sikker","Not sure"]]}
};

const safety = [
  ["b1_day","I offentlige rum om dagen","In public spaces during the day"],
  ["b2_dark","I offentlige rum efter mørkets frembrud","In public spaces after dark"],
  ["b3_walk_alone","Når du går alene efter mørkets frembrud","Walking alone after dark"],
  ["b4_wait_transport","Når du venter ved et bus- eller letbanestop","Waiting at a bus stop or light-rail station"],
  ["b5_use_transport","Når du bruger bus eller letbane","Using a bus or light rail"],
  ["b6_cycle_dark","Når du cykler efter mørkets frembrud","Cycling after dark"],
  ["b7_nightlife","I midtbyen eller nattelivet efter mørkets frembrud","In city-centre or nightlife areas after dark"],
  ["b8_parks","I parker eller grønne områder efter mørkets frembrud","In parks or green spaces after dark"]
];
const scale = [["1","Meget utryg","Very unsafe"],["2","Utryg","Unsafe"],["3","Hverken/eller","Neither"],["4","Tryg","Safe"],["5","Meget tryg","Very safe"],["na","Ikke relevant","N/A"]];
const experiences = [
  ["d1_personal","Har du inden for de seneste 12 måneder i et offentligt rum i Aarhus selv oplevet adfærd, der gjorde dig utryg?","In the past 12 months in an Aarhus public space, have you personally experienced behaviour that made you feel unsafe?"],
  ["d2_witnessed","Har du i samme periode set adfærd, som så ud til at gøre en anden person utryg?","In the same period, have you witnessed behaviour that appeared to make someone else unsafe?"],
  ["d3_help_knowledge","Ved du, hvor du kan søge hjælp eller anmelde en hændelse?","Would you know where to seek help or report a safety incident?"]
];
const yesNo = [["yes","Ja","Yes"],["no","Nej","No"],["not_sure","Ikke sikker","Not sure"],["prefer_not","Ønsker ikke at svare","Prefer not to say"]];
const startedAt = Date.now();

function labelFor(name, type, value, da, en) {
  const label = document.createElement("label"); label.className = "choice";
  const input = document.createElement("input"); input.type = type; input.name = name; input.value = value;
  const text = document.createElement("span"); text.innerHTML = `<span class="lang-da">${da}</span><span class="lang-en">${en}</span>`;
  label.append(input,text); return label;
}

document.querySelectorAll("[data-options]").forEach(container => {
  const group = copy[container.dataset.options];
  group.items.forEach(([value,da,en]) => container.append(labelFor(group.name,group.type,value,da,en)));
});

const safetyRoot = document.querySelector("#safety-questions");
safety.forEach(([name,da,en],index) => {
  const fs=document.createElement("fieldset"); fs.className="scale-question";
  const legend=document.createElement("legend"); legend.innerHTML=`<span class="q-code">B${index+1}</span><span class="lang-da">${da}</span><span class="lang-en">${en}</span>`;
  const options=document.createElement("div"); options.className="scale-options";
  scale.forEach(([value,labelDa,labelEn])=>options.append(labelFor(name,"radio",value,labelDa,labelEn)));
  fs.append(legend,options); safetyRoot.append(fs);
});

const experienceRoot=document.querySelector("#experience-questions");
experiences.forEach(([name,da,en],index)=>{
  const fs=document.createElement("fieldset");
  const legend=document.createElement("legend"); legend.innerHTML=`<span class="q-code">D${index+1}</span><span class="lang-da">${da}</span><span class="lang-en">${en}</span>`;
  const options=document.createElement("div"); options.className="option-grid";
  yesNo.forEach(([value,labelDa,labelEn])=>options.append(labelFor(name,"radio",value,labelDa,labelEn)));
  fs.append(legend,options); experienceRoot.append(fs);
});

function setLanguage(language){
  document.documentElement.lang=language;
  document.querySelectorAll("[data-language]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.language===language)));
  document.title=language==="da"?"Tryg i Aarhus · Anonym undersøgelse":"Safe in Aarhus · Anonymous survey";
  localStorage.setItem("survey-language",language);
}
document.querySelectorAll("[data-language]").forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.language)));
setLanguage(localStorage.getItem("survey-language")==="en"?"en":"da");

document.querySelectorAll("fieldset[data-limit]").forEach(fieldset=>{
  fieldset.addEventListener("change",event=>{
    if(event.target.type!=="checkbox") return;
    const checked=[...fieldset.querySelectorAll("input:checked")]; const limit=Number(fieldset.dataset.limit);
    if(checked.length>limit){event.target.checked=false; const en=document.documentElement.lang==="en"; fieldset.querySelector(".limit-message").textContent=en?`Choose no more than ${limit}.`:`Vælg højst ${limit}.`;}
    else fieldset.querySelector(".limit-message").textContent="";
  });
});

document.querySelector("#one-change").addEventListener("input",event=>document.querySelector("#char-count").textContent=event.target.value.length);
const stepNames = [
  ["Samtykke","Consent"],
  ["Om dig","About you"],
  ["Oplevet tryghed","Perceived safety"],
  ["Transportvalg","Travel choices"],
  ["Oplevet utryghed","Safety experience"],
  ["Prioriteter","Priorities"]
];
const sections=[...document.querySelectorAll(".form-section[data-step]")];
const previousButton=document.querySelector("#previous-step");
const nextButton=document.querySelector("#next-step");
const submitPanel=document.querySelector(".submit-panel");
let currentStep=0;

function showStep(step,{focus=true}={}){
  currentStep=Math.max(0,Math.min(step,sections.length-1));
  sections.forEach((section,index)=>section.hidden=index!==currentStep);
  previousButton.hidden=currentStep===0;
  nextButton.hidden=currentStep===sections.length-1;
  submitPanel.hidden=currentStep!==sections.length-1;
  document.querySelector("#step-count").textContent=`${currentStep+1} / ${sections.length}`;
  const [da,en]=stepNames[currentStep];
  document.querySelector("#step-name").innerHTML=`<span class="lang-da">${da}</span><span class="lang-en">${en}</span>`;
  document.querySelector("#progress-bar").style.width=`${((currentStep+1)/sections.length)*100}%`;
  if(focus){
    const heading=sections[currentStep].querySelector("h2");
    if(heading){
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    scrollTo({top:document.querySelector("#survey-form").offsetTop-70,behavior:"smooth"});
  }
}

previousButton.addEventListener("click",()=>showStep(currentStep-1));
nextButton.addEventListener("click",()=>{
  if(currentStep===0 && !document.querySelector("#survey-form").elements.consent.checked){
    document.querySelector(".consent-card").classList.add("invalid");
    status.textContent=document.documentElement.lang==="en"?"Please confirm that you are aged 16 or older and consent to participate.":"Bekræft, at du er fyldt 16 år og giver samtykke til at deltage.";
    document.querySelector("#survey-form").elements.consent.focus();
    return;
  }
  document.querySelector(".consent-card").classList.remove("invalid");
  status.textContent="";
  showStep(currentStep+1);
});
showStep(0,{focus:false});

function formObject(form){
  const result={};
  for(const [key,value] of new FormData(form)){
    if(key==="website") continue;
    if(Object.hasOwn(result,key)) result[key]=Array.isArray(result[key])?[...result[key],value]:[result[key],value]; else result[key]=value;
  }
  result.language=document.documentElement.lang;
  result.elapsed_seconds=Math.round((Date.now()-startedAt)/1000);
  result.website=form.elements.website.value;
  return result;
}

const form=document.querySelector("#survey-form"), status=document.querySelector("#form-status"), submit=form.querySelector("button[type=submit]");
form.addEventListener("submit",async event=>{
  event.preventDefault();
  document.querySelector(".consent-card").classList.remove("invalid");
  if(!form.elements.consent.checked){
    document.querySelector(".consent-card").classList.add("invalid");
    status.textContent=document.documentElement.lang==="en"?"Please confirm that you are aged 16 or older and consent to participate.":"Bekræft, at du er fyldt 16 år og giver samtykke til at deltage.";
    form.elements.consent.focus(); return;
  }
  submit.disabled=true; status.textContent=document.documentElement.lang==="en"?"Submitting…":"Sender…";
  try{
    const response=await fetch("/api/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(formObject(form))});
    const data=await response.json().catch(()=>({})); if(!response.ok) throw new Error(data.error||"submit_failed");
    form.reset(); document.querySelector("#char-count").textContent="0";
    status.textContent=document.documentElement.lang==="en"?"Thank you. Your anonymous response has been submitted.":"Tak. Dit anonyme svar er sendt.";
    status.focus(); scrollTo({top:document.querySelector(".submit-panel").offsetTop-100,behavior:"smooth"});
  }catch(error){
    status.textContent=document.documentElement.lang==="en"?"Your response could not be sent. Please wait a moment and try again.":"Dit svar kunne ikke sendes. Vent et øjeblik, og prøv igen.";
  }finally{submit.disabled=false;}
});
