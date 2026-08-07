import { Resend } from "resend";

const allowedFields = new Set([
  "consent","age_group","gender","aarhus_connection","after_dark_frequency",
  "b1_day","b2_dark","b3_walk_alone","b4_wait_transport","b5_use_transport","b6_cycle_dark","b7_nightlife","b8_parks",
  "unsafe_factors","travel_changes","d1_personal","d2_witnessed","d3_help_knowledge",
  "improvements","authority_confidence","one_change","language","elapsed_seconds","website"
]);

const questionLabels = {
  age_group:"A1 · Age group / Aldersgruppe",gender:"A2 · Gender / Køn",aarhus_connection:"A3 · Connection to Aarhus / Tilknytning",after_dark_frequency:"A4 · Frequency after dark / Hyppighed efter mørke",
  b1_day:"B1 · Public spaces by day",b2_dark:"B2 · Public spaces after dark",b3_walk_alone:"B3 · Walking alone after dark",b4_wait_transport:"B4 · Waiting for public transport",b5_use_transport:"B5 · Using public transport",b6_cycle_dark:"B6 · Cycling after dark",b7_nightlife:"B7 · City centre/nightlife after dark",b8_parks:"B8 · Parks after dark",
  unsafe_factors:"C1 · Factors reducing safety",travel_changes:"C2 · Travel choices caused by safety concerns",
  d1_personal:"D1 · Personally experienced unsafe behaviour",d2_witnessed:"D2 · Witnessed unsafe behaviour",d3_help_knowledge:"D3 · Knows where to seek help/report",
  improvements:"E1 · Priority improvements",authority_confidence:"E2 · Confidence in local authorities",one_change:"E3 · One suggested change"
};

const json = (body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const clean = value => String(value).replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim();

export async function onRequestPost(context){
  let body;
  try{body=await context.request.json();}catch{return json({error:"invalid_json"},400);}
  if(!body || typeof body!=="object" || Array.isArray(body)) return json({error:"invalid_submission"},400);
  if(body.website) return json({ok:true});
  if(body.consent!=="yes") return json({error:"consent_required"},400);
  if(Number(body.elapsed_seconds)<3) return json({error:"submission_too_fast"},429);
  if(!context.env.RESEND_API_KEY || !context.env.SURVEY_RECIPIENT || !context.env.SURVEY_FROM) return json({error:"service_not_configured"},503);

  for(const key of Object.keys(body)) if(!allowedFields.has(key)) return json({error:"unexpected_field"},400);
  for(const key of ["unsafe_factors","improvements"]){
    const values=body[key]===undefined?[]:(Array.isArray(body[key])?body[key]:[body[key]]);
    if(values.length>3) return json({error:"too_many_choices"},400);
  }
  if(body.one_change && clean(body.one_change).length>500) return json({error:"text_too_long"},400);

  const lines=[
    "New anonymous Aarhus women's safety survey response",
    `Submitted: ${new Date().toISOString()}`,
    `Form language: ${body.language==="en"?"English":"Dansk"}`,
    "",
    "No name, email address, IP address, or exact location is included by the survey application.",
    ""
  ];
  for(const [key,label] of Object.entries(questionLabels)){
    if(body[key]===undefined || body[key]==="") continue;
    const values=Array.isArray(body[key])?body[key]:[body[key]];
    lines.push(`${label}: ${values.map(clean).join(", ")}`);
  }

  try{
    const configuredKey=String(context.env.RESEND_API_KEY).trim();
    const apiKey=configuredKey.match(/\bre_[A-Za-z0-9_-]+\b/)?.[0] || configuredKey.replace(/^['"]|['"]$/g,"");
    const resend=new Resend(apiKey);
    const {error}=await resend.emails.send({
      from:context.env.SURVEY_FROM,
      to:[context.env.SURVEY_RECIPIENT],
      subject:"Anonymous Aarhus safety survey response",
      text:lines.join("\n")
    });
    if(error){
      const providerCode=clean(error.name || "unknown").slice(0,80);
      const providerMessage=clean(error.message || "Request rejected").slice(0,200);
      console.error("Resend rejected survey email",providerCode,providerMessage);
      return json({error:"email_failed"},502);
    }
    return json({ok:true});
  }catch(error){
    console.error("Survey email could not be sent through Resend",error instanceof Error?error.message:"unknown error");
    return json({error:"email_failed"},502);
  }
}

export function onRequestGet(){
  return json({error:"method_not_allowed"},405);
}
