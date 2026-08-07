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
const escapeHtml = value => clean(value).replace(/[&<>"']/g,character=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);
const csvCell = value => `"${clean(value).replace(/"/g,'""')}"`;

export async function onRequestPost(context){
  let body;
  try{body=await context.request.json();}catch{return json({error:"invalid_json"},400);}
  if(!body || typeof body!=="object" || Array.isArray(body)) return json({error:"invalid_submission"},400);
  if(body.website) return json({ok:true});
  if(body.consent!=="yes") return json({error:"consent_required"},400);
  if(Number(body.elapsed_seconds)<3) return json({error:"submission_too_fast"},429);
  if(!context.env.EMAIL || !context.env.SURVEY_RECIPIENT || !context.env.SURVEY_FROM) return json({error:"service_not_configured"},503);

  for(const key of Object.keys(body)) if(!allowedFields.has(key)) return json({error:"unexpected_field"},400);
  for(const key of ["unsafe_factors","improvements"]){
    const values=body[key]===undefined?[]:(Array.isArray(body[key])?body[key]:[body[key]]);
    if(values.length>3) return json({error:"too_many_choices"},400);
  }
  if(body.one_change && clean(body.one_change).length>500) return json({error:"text_too_long"},400);

  const submittedAt=new Date().toISOString();
  const rows=[];
  const lines=[
    "New anonymous Aarhus women's safety survey response",
    `Submitted: ${submittedAt}`,
    `Form language: ${body.language==="en"?"English":"Dansk"}`,
    "",
    "No name, email address, IP address, or exact location is included by the survey application.",
    ""
  ];
  for(const [key,label] of Object.entries(questionLabels)){
    if(body[key]===undefined || body[key]==="") continue;
    const values=Array.isArray(body[key])?body[key]:[body[key]];
    const answer=values.map(clean).join(", ");
    rows.push({key,label,answer});
    lines.push(`${label}: ${answer}`);
  }

  const htmlRows=rows.map(({label,answer})=>`<tr><th style="padding:10px;border:1px solid #dce5df;text-align:left;vertical-align:top;background:#eef8f3;color:#0d3f30">${escapeHtml(label)}</th><td style="padding:10px;border:1px solid #dce5df;vertical-align:top">${escapeHtml(answer)}</td></tr>`).join("");
  const html=`<!doctype html><html><body style="margin:0;padding:24px;background:#f7faf8;color:#17211d;font-family:Arial,sans-serif"><main style="max-width:760px;margin:auto;background:#fff;padding:24px;border-top:6px solid #176b4d"><h1 style="margin:0 0 8px;color:#0d3f30;font-size:24px">Anonymous Aarhus safety survey response</h1><p style="margin:0 0 6px"><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p><p style="margin:0 0 20px"><strong>Form language:</strong> ${body.language==="en"?"English":"Dansk"}</p><p style="padding:12px;background:#fff6df;border-left:4px solid #d69b2d">No name, email address, IP address, or exact location is included by the survey application.</p><table style="width:100%;border-collapse:collapse;font-size:14px">${htmlRows}</table><p style="margin:20px 0 0;color:#5f6c66;font-size:12px">A CSV copy is attached for easy aggregation in Excel.</p></main></body></html>`;
  const csv=[["submitted_at","language","question_code","question","answer"],...rows.map(({key,label,answer})=>[submittedAt,body.language==="en"?"English":"Dansk",key,label,answer])].map(row=>row.map(csvCell).join(",")).join("\r\n");

  try{
    await context.env.EMAIL.send({
      from:{email:context.env.SURVEY_FROM,name:"Aarhus Safety Survey"},
      to:context.env.SURVEY_RECIPIENT,
      subject:"Anonymous Aarhus safety survey response",
      html,
      text:lines.join("\n"),
      attachments:[{content:csv,filename:`aarhus-safety-survey-${submittedAt.replace(/[:.]/g,"-")}.csv`,type:"text/csv",disposition:"attachment"}]
    });
    return json({ok:true});
  }catch(error){
    console.error("Survey email could not be sent through Cloudflare",error instanceof Error?error.message:"unknown error");
    return json({error:"email_failed"},502);
  }
}

export function onRequestGet(){
  return json({error:"method_not_allowed"},405);
}
