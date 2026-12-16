#!/usr/bin/env python3
"""Add the Online physiotherapy section (#physio) to a built blog index.html or template.
Usage: python3 patch_physio.py path/to/index.html"""
import json, sys

CAL = "https://cal.com/jose-cerdan-wtvxef/fisio-consulta-gratis"
WA = "34614054978"

# Regional price list: [id, label_en, label_es, fmt, free-assessment value, single session, 1m, 3m, 7m, 12m]
REGIONS = [
 ["eu", "Worldwide", "Todo el mundo", "€{}", 89, 89, 329, 599, 849, 1099],
]

EN = {
 "phBuy": "Buy this programme", "phBuySingle": "Pay a single session →", "phPayNote": "Secure payment with Stripe: card, Apple Pay or Google Pay. You receive an invoice from Fysiolutions JC ApS.",
 "phCo": "Service provided by <b>Fysiolutions JC ApS</b> · CVR 32880010 · Nyelandsvej 24, 4. th, 2000 Frederiksberg, Denmark. We operate from Denmark for clients worldwide.",
 "navPhysio": "Online physio",
 "phKicker": "Online physiotherapy · first consultation free",
 "phH": "Physiotherapy online, with a physiotherapist who follows you all the way",
 "phLead": "I'm a physiotherapist and a researcher in telerehabilitation. I offer online physiotherapy for people with pain, after an injury or surgery, or living with a neurological, lung or heart condition. We meet by video call: I assess you, design your treatment and exercise programme and follow you up week by week.",
 "phLangs": "I speak with you in your language: <b>Español · English · Dansk · Svenska · Norsk</b>. Patients from Spain, Latin America, Scandinavia, the UK, the USA and Australia.",
 "phHomeH": "Online physiotherapy, first consultation free",
 "phHomeP": "Send me a voice message, book 30 minutes with me and let's see together how I can help. In Spanish, English, Danish, Swedish or Norwegian.",
 "phHomeBtn": "How it works",
 "phStepsH": "How it works",
 "phSteps": [
   ["1", "Book your free first consultation", "Pick a 30-minute slot in my calendar, at the earliest the next day. It's free and without obligation."],
   ["2", "First video call (30 min)", "We talk about what happens to you and I assess you on camera with simple reference tests: how you move, your strength, balance and pain. You only need your phone or computer and a little space."],
   ["3", "Your plan and follow-up", "I explain what I found and give you an exercise plan tailored to your goal, with videos and follow-up calls. I also tell you which programme fits and its price; you decide calmly. If online physio isn't right for you, I'll tell you honestly and where to go instead."],
 ],
 "phQH": "Before the appointment (optional): send me a voice message",
 "phQP": "Once you have booked, answer these 3 questions in a 2–3 minute voice message on WhatsApp (or record it here). That way I arrive at our call already knowing your story. Talk freely; there are no wrong answers.",
 "phQ": [
   "What is the problem, where do you feel it and what does it stop you doing?",
   "When and how did it start, and how has it changed since (better, worse, the same)?",
   "What have you tried so far (physio, medication, surgery, scans) and what would you like to get back to?",
 ],
 "phRec": "Record here", "phRecStop": "Stop recording", "phRecAgain": "Record again",
 "phRecSend": "Send via WhatsApp", "phRecDl": "Download the audio", "phRecMail": "Send by email",
 "phRecNo": "Your browser can't record here. Send me the voice message on WhatsApp instead.",
 "phRecHint": "The recording stays on your device until you choose to send it.",
 "phRecMailHint": "The audio has been downloaded: attach it to the email that just opened.",
 "phWa": "Send my voice message on WhatsApp",
 "phWaText": "Hi José, I have booked my free first consultation. Here is my voice message answering: 1) What is the problem, where do I feel it and what does it stop me doing? 2) When and how did it start and how has it changed? 3) What have I tried and what would I like to get back to?",
 "phBook": "Book my free first consultation",
 "phFree": "First consultation free · 30 min · no obligation",
 "phCardNote": "When booking we ask for a card only to confirm the appointment: nothing is charged. A €29 fee applies only if you miss the appointment without notice. You can cancel or change it free of charge.",
 "phWhatH": "What does online physiotherapy involve?",
 "phWhatP": "There is no massage: I don't treat you with my hands. I assess you through the camera, explain what is happening and guide you through exercises and strategies that you do yourself at home, with my follow-up. For most pain, post-injury, post-surgery and chronic conditions, active treatment is what works best in the long term.",
 "phTestiH": "What patients say",
 "phPlansH": "Programmes",
 "phLoc": "One price for everyone, wherever you live, in euros. If you pay in another currency, your bank converts it automatically.",
 "phPlansP": "Every programme includes video sessions of 30–45 minutes, your personal exercise programme with videos, written progress reports and messages with me between sessions (reply within 2 working days).",
 "phPlans": [
   ["1 month", "To get started", "4 sessions: one a week", 4],
   ["3 months", "Build momentum", "8 sessions: weekly in month 1, every 2 weeks in months 2–3", 8],
   ["7 months", "Make it last", "12 sessions: weekly, then every 2 weeks, then monthly from month 4", 12],
   ["12 months", "Best value · a full year with me", "17 sessions: weekly, then every 2 weeks, then monthly until month 12", 17],
 ],
 "phPer": "≈ {x} per session", "phMonth": "≈ {x} per month", "phSave": "you save {x} vs single sessions",
 "phSingle": "Single follow-up session: {single}. If you prefer to pay the 3, 7 or 12-month programme in instalments, just write to me.",
 "phSchedH": "Follow-up rhythm",
 "phSched": "Month 1: every week · Months 2–3: every 2 weeks · Months 4–12: once a month",
 "phForH": "What I can help with",
 "phFor": ["Back, neck and shoulder pain", "Knee, hip and ankle problems, sports injuries", "Rehabilitation after surgery or a fracture", "Neurological conditions (stroke, Parkinson's, MS)", "Lung and heart disease (COPD, pulmonary fibrosis, cardiac rehab)", "Persistent pain and getting active again"],
 "phSafe": "<b>Before you start:</b> online physiotherapy does not replace your doctor and is not an emergency service. If you have chest pain, sudden weakness or numbness, loss of bladder or bowel control, fever with back pain or unexplained weight loss, see a doctor or call your local emergency number first.",
 "phPriv": "Your voice message and health information are used only to assess and treat you, are treated confidentially and are deleted on request. Write to jose@optimov.com for any question.",
}

ES = {
 "phBuy": "Contratar este programa", "phBuySingle": "Pagar una sesión suelta →", "phPayNote": "Pago seguro con Stripe: tarjeta, Apple Pay o Google Pay. Recibes factura de Fysiolutions JC ApS.",
 "phCo": "Servicio prestado por <b>Fysiolutions JC ApS</b> · CVR 32880010 · Nyelandsvej 24, 4. th, 2000 Frederiksberg, Dinamarca. Operamos desde Dinamarca para clientes de todo el mundo.",
 "navPhysio": "Fisio online",
 "phKicker": "Fisioterapia online · primera consulta gratis",
 "phH": "Fisioterapia online, con un fisioterapeuta que te acompaña de principio a fin",
 "phLead": "Soy fisioterapeuta e investigador en telerrehabilitación. Ofrezco fisioterapia online para personas con dolor, después de una lesión o una operación, o que viven con una enfermedad neurológica, pulmonar o cardiaca. Nos vemos por videollamada: te valoro, diseño tu tratamiento y tu programa de ejercicio y te hago seguimiento semana a semana.",
 "phLangs": "Te atiendo en tu idioma: <b>Español · English · Dansk · Svenska · Norsk</b>. Pacientes de España, Latinoamérica, Escandinavia, Reino Unido, EE. UU. y Australia.",
 "phHomeH": "Fisioterapia online, primera consulta gratis",
 "phHomeP": "Mándame un mensaje de voz, reserva 30 minutos conmigo y vemos juntos cómo puedo ayudarte. En español, inglés, danés, sueco o noruego.",
 "phHomeBtn": "Cómo funciona",
 "phStepsH": "Cómo funciona",
 "phSteps": [
   ["1", "Reserva tu primera consulta gratis", "Elige un hueco de 30 minutos en mi calendario, como pronto para el día siguiente. Es gratis y sin compromiso."],
   ["2", "Primera videollamada (30 min)", "Hablamos de lo que te pasa y te valoro por cámara con pruebas sencillas de referencia: cómo te mueves, tu fuerza, equilibrio y dolor. Solo necesitas el móvil u ordenador y un poco de espacio."],
   ["3", "Tu plan y seguimiento", "Te explico lo que he visto y te doy un plan de ejercicios adaptado a tu objetivo, con vídeos y llamadas de seguimiento. También te digo qué programa encaja y su precio; tú decides con calma. Si la fisio online no es lo tuyo, te lo digo con sinceridad y adónde acudir."],
 ],
 "phQH": "Antes de la cita (opcional): mándame una nota de voz",
 "phQP": "Cuando hayas reservado, responde a estas 3 preguntas en un audio de 2–3 minutos por WhatsApp (o grábalo aquí). Así llego a la llamada conociendo ya tu historia. Habla con libertad; no hay respuestas incorrectas.",
 "phQ": [
   "¿Qué te pasa, dónde lo notas y qué te impide hacer?",
   "¿Cuándo y cómo empezó, y cómo ha evolucionado (mejor, peor, igual)?",
   "¿Qué has probado ya (fisio, medicación, cirugía, pruebas) y qué te gustaría volver a hacer?",
 ],
 "phRec": "Grabar aquí", "phRecStop": "Parar la grabación", "phRecAgain": "Grabar de nuevo",
 "phRecSend": "Enviar por WhatsApp", "phRecDl": "Descargar el audio", "phRecMail": "Enviar por email",
 "phRecNo": "Tu navegador no permite grabar aquí. Mándame el audio por WhatsApp.",
 "phRecHint": "La grabación se queda en tu dispositivo hasta que decidas enviarla.",
 "phRecMailHint": "El audio se ha descargado: adjúntalo al email que se acaba de abrir.",
 "phWa": "Enviar mi nota de voz por WhatsApp",
 "phWaText": "Hola José, ya he reservado mi primera consulta gratis. Te mando un audio respondiendo: 1) ¿Qué me pasa, dónde lo noto y qué me impide hacer? 2) ¿Cuándo y cómo empezó y cómo ha evolucionado? 3) ¿Qué he probado ya y qué me gustaría volver a hacer?",
 "phBook": "Reservar mi primera consulta gratis",
 "phFree": "Primera consulta gratis · 30 min · sin compromiso",
 "phCardNote": "Al reservar te pedimos una tarjeta solo para confirmar la cita: no se cobra nada. Solo si no te presentas sin avisar se cobran 29 €. Puedes cancelarla o cambiarla gratis.",
 "phWhatH": "¿En qué consiste la fisioterapia online?",
 "phWhatP": "No hay masaje: no te trato con las manos. Te valoro a través de la cámara, te explico qué te pasa y te guío con ejercicios y pautas que haces tú en casa, con mi seguimiento. Para la mayoría de dolores, lesiones, postoperatorios y enfermedades crónicas, el tratamiento activo es lo que mejor funciona a largo plazo.",
 "phTestiH": "Lo que dicen los pacientes",
 "phPlansH": "Programas",
 "phLoc": "Un mismo precio para todo el mundo, vivas donde vivas, en euros. Si pagas en otra moneda, tu banco hace el cambio automáticamente.",
 "phPlansP": "Todos los programas incluyen sesiones por videollamada de 30–45 minutos, tu programa de ejercicios personalizado con vídeos, informes de progreso por escrito y mensajes conmigo entre sesiones (respuesta en 2 días laborables).",
 "phPlans": [
   ["1 mes", "Para arrancar", "4 sesiones: una por semana", 4],
   ["3 meses", "Coge ritmo", "8 sesiones: semanales el 1.er mes y cada 2 semanas los meses 2–3", 8],
   ["7 meses", "Para que dure", "12 sesiones: semanales, luego cada 2 semanas y mensuales desde el 4.º mes", 12],
   ["12 meses", "Mejor precio · un año conmigo", "17 sesiones: semanales, luego cada 2 semanas y mensuales hasta el mes 12", 17],
 ],
 "phPer": "≈ {x} por sesión", "phMonth": "≈ {x} al mes", "phSave": "ahorras {x} frente a sesiones sueltas",
 "phSingle": "Sesión de seguimiento suelta: {single}. Si prefieres pagar el programa de 3, 7 o 12 meses en cuotas, escríbeme.",
 "phSchedH": "Ritmo de seguimiento",
 "phSched": "Mes 1: cada semana · Meses 2–3: cada 2 semanas · Meses 4–12: una vez al mes",
 "phForH": "En qué te puedo ayudar",
 "phFor": ["Dolor de espalda, cuello y hombro", "Problemas de rodilla, cadera y tobillo, lesiones deportivas", "Rehabilitación tras una operación o fractura", "Enfermedades neurológicas (ictus, Parkinson, esclerosis múltiple)", "Enfermedades pulmonares y cardiacas (EPOC, fibrosis pulmonar, rehabilitación cardiaca)", "Dolor persistente y volver a moverte"],
 "phSafe": "<b>Antes de empezar:</b> la fisioterapia online no sustituye a tu médico ni es un servicio de urgencias. Si tienes dolor en el pecho, debilidad u hormigueo repentinos, pérdida de control de la orina o las heces, fiebre con dolor de espalda o pérdida de peso sin explicación, consulta antes a un médico o llama a urgencias.",
 "phPriv": "Tu mensaje de voz y tus datos de salud se usan solo para valorarte y tratarte, se tratan de forma confidencial y se borran cuando lo pidas. Escríbeme a jose@optimov.com para cualquier duda.",
}

CSS = """
.phhome{display:flex;gap:20px;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#0f2a44,#1d4a6e);color:#fff;border-radius:18px;padding:24px 28px;margin:34px 0 0;flex-wrap:wrap}
.phhome h3{margin:0 0 6px;font-size:22px;color:#fff}.phhome p{margin:0;color:#d5e0ec;max-width:640px}
.ph .kick{color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:.08em;font-size:13px}
.ph h1{margin:8px 0 12px;font-size:clamp(28px,4.5vw,42px);line-height:1.15}.ph .lead{font-size:19px;max-width:760px}
.langs{background:#f3efe6;border-radius:12px;padding:12px 16px;margin:14px 0 22px;font-size:15px}
.phfree{display:inline-block;background:#fff4e6;color:#8a4b0f;border-radius:99px;padding:6px 14px;font-weight:600;font-size:14px;margin:6px 0 0}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:16px 0}
.steps>div{border:1px solid #e4e0d6;border-radius:14px;padding:18px;background:#fff}
.steps .n{display:inline-flex;width:32px;height:32px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;align-items:center;justify-content:center}
.steps h4{margin:10px 0 6px}.steps p{margin:0;font-size:15px}
.qbox{border:1px solid #e4e0d6;border-radius:16px;padding:22px;background:#fff;margin:22px 0}
.qbox ol{margin:10px 0 16px;padding-left:22px}.qbox li{margin:6px 0}
.rec{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px}
.rec audio{max-width:100%}.rec .dot{width:10px;height:10px;border-radius:50%;background:#d33;animation:bl 1s infinite}
@keyframes bl{50%{opacity:.2}}
.btn.wa{background:#25d366;color:#fff;border:0}.btn.wa:hover{background:#1fb457}
.plans{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:16px 0}
.plan{border:1px solid #e4e0d6;border-radius:16px;padding:20px;background:#fff;display:flex;flex-direction:column;gap:6px;position:relative}
.plan.top{border:2px solid var(--accent);box-shadow:0 8px 24px rgba(0,0,0,.07)}
.plan .badge{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--accent)}
.plan h4{margin:0;font-size:20px}.plan .pr{font-size:30px;font-weight:700;font-family:var(--serif,inherit)}
.plan .meta{font-size:14px}.plan .sv{font-size:13px;color:#2e7d4f;font-weight:600}
.regsel{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0}
.regsel select{font:15px var(--sans);padding:6px 10px;border-radius:8px;border:1px solid #cfc8b8;background:#fff}
.forlist{columns:2;padding-left:20px}.forlist li{margin:4px 0;break-inside:avoid}
footer .co{flex-basis:100%;order:9;font-size:12px;color:#8396ad}
.cardnote{font-size:14.5px;color:var(--muted);margin:6px 0 0;max-width:640px}
.whatbox{background:#fff;border:1px solid var(--line);border-radius:12px;padding:18px 22px;margin:18px 0}.whatbox h3{font-family:var(--serif);margin:0 0 6px;font-size:19px}.whatbox p{margin:0;font-size:15.5px}
.testi{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}.testi blockquote{margin:0;background:#fff;border-left:3px solid var(--accent);border-radius:8px;padding:14px 18px;font-size:16px}.testi cite{display:block;margin-top:8px;font-size:13px;color:var(--muted);font-style:normal}
.safe{background:#fdeeee;border-left:4px solid #c94a4a;border-radius:8px;padding:12px 16px;font-size:15px;margin:20px 0}
@media(max-width:900px){.plans{grid-template-columns:1fr 1fr}}
@media(max-width:620px){.plans,.steps{grid-template-columns:1fr}.forlist{columns:1}}
"""

CAL_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>'

SECTION = f"""
  <section class="view" id="v-physio">
    <div class="sect ph" style="max-width:1000px;margin:0 auto">
      <div class="kick" data-t="phKicker"></div>
      <h1 data-t="phH"></h1>
      <p class="lead" data-t="phLead"></p>
      <div class="langs">🗣️ <span data-t="phLangs"></span></div>
      <div class="share"><a class="btn cta" href="{CAL}" target="_blank" rel="noopener">{CAL_ICON}<span data-t="phBook"></span></a></div>
      <div class="phfree" id="phFree"></div>
      <p class="cardnote" data-t="phCardNote"></p>

      <h2 class="s" style="margin-top:34px" data-t="phStepsH"></h2>
      <div class="steps" id="phSteps"></div>
      <div class="whatbox"><h3 data-t="phWhatH"></h3><p data-t="phWhatP"></p></div>
      <div id="phTesti"></div>

      <div class="qbox">
        <h3 data-t="phQH"></h3><p class="meta" data-t="phQP"></p>
        <ol id="phQ"></ol>
        <div class="rec" id="phRec">
          <a class="btn wa" id="phWa2" target="_blank" rel="noopener" href="#"><span data-t="phWa"></span></a>
          <button class="btn ghost" type="button" id="recBtn"></button>
          <span id="recState" class="meta"></span>
        </div>
        <div class="rec" id="recOut" style="display:none">
          <audio id="recAudio" controls></audio>
          <button class="btn wa" type="button" id="recShare"></button>
          <button class="btn ghost" type="button" id="recDl"></button>
          <button class="btn ghost" type="button" id="recMail"></button>
        </div>
        <p class="meta" id="recHint" style="margin-top:10px"></p>
      </div>

      <h2 class="s" data-t="phPlansH"></h2>
      
      <p data-t="phPlansP"></p>
      <div class="plans" id="phPlans"></div>
      <p class="meta" id="phSingle"></p>
      <p class="meta" data-t="phLoc"></p>
      <p class="meta" data-t="phPayNote"></p>
      <p><b data-t="phSchedH"></b>: <span data-t="phSched"></span></p>

      <h2 class="s" style="margin-top:30px" data-t="phForH"></h2>
      <ul class="forlist" id="phFor"></ul>

      <div class="share" style="margin-top:20px"><a class="btn cta" href="{CAL}" target="_blank" rel="noopener">{CAL_ICON}<span data-t="phBook"></span></a></div>
      <div class="safe" data-t="phSafe"></div>
      <p class="meta" data-t="phPriv"></p>
      <p class="meta" data-t="phCo"></p>
    </div>
  </section>
"""

HOME = """    <div class="phhome"><div><h3 data-t="phHomeH"></h3><p data-t="phHomeP"></p></div><a class="btn cta" href="#physio" data-t="phHomeBtn"></a></div>
"""

JS = """
const PH_REG=__REG__, PH_WA="__WA__", PH_PAY=["https://buy.stripe.com/aFacN53Xggk22TW4wF8IU01","https://buy.stripe.com/8x27sLdxQ3xggKM4wF8IU02","https://buy.stripe.com/eVq5kD2TcaZIcuw0gp8IU03","https://buy.stripe.com/8x26oHbpIaZIamo1kt8IU04"], PH_SINGLE="https://buy.stripe.com/7sYfZh1P8ebUamo2ox8IU00";
let phRegion="eu";
// Testimonios reales de pacientes (con su permiso). Formato: {es:"…", en:"…", who:"Nombre, ciudad"}
const PH_TESTI=[];
let phBlob=null,phRecorder=null;
function renderPhysio(){
 const t=T[lang],R=PH_REG.find(r=>r[0]===phRegion)||PH_REG[0],f=n=>R[3].replace("{}",n.toLocaleString(lang==="es"?"es-ES":"en-GB"));
 const free=f(R[4]),wa="https://wa.me/"+PH_WA+"?text="+encodeURIComponent(t.phWaText);
 document.getElementById("phWa2").href=wa;
 const te=document.getElementById("phTesti");te.innerHTML=PH_TESTI.length?`<h2 class="s">${t.phTestiH}</h2><div class="testi">`+PH_TESTI.map(x=>`<blockquote>«${x[lang]||x.es}»<cite>— ${x.who}</cite></blockquote>`).join("")+`</div>`:"";
 document.getElementById("phFree").textContent=t.phFree.replace("{free}",free);
 document.getElementById("phSteps").innerHTML=t.phSteps.map(s=>`<div><span class="n">${s[0]}</span><h4>${s[1]}</h4><p>${s[2].replace("{free}",free)}</p></div>`).join("");
 document.getElementById("phQ").innerHTML=t.phQ.map(q=>`<li>${q}</li>`).join("");
  document.getElementById("phPlans").innerHTML=t.phPlans.map((p,i)=>{const pr=R[6+i],n=p[3],full=n*R[5],sv=full-pr;
  return `<div class="plan${i===3?" top":""}"><span class="badge">${p[1]}</span><h4>${p[0]}</h4><div class="pr">${f(pr)}</div><span class="meta">${p[2]}</span><span class="meta">${t.phPer.replace("{x}",f(Math.round(pr/n)))} · ${t.phMonth.replace("{x}",f(Math.round(pr/[1,3,7,12][i])))}</span>${sv>0?`<span class="sv">${t.phSave.replace("{x}",f(sv))}</span>`:""}<a class="btn ${i===3?"cta":"ghost"}" style="margin-top:auto;text-align:center" href="${PH_PAY[i]}" target="_blank" rel="noopener">${t.phBuy}</a></div>`;}).join("");
 document.getElementById("phSingle").innerHTML=t.phSingle.replace("{single}",f(R[5]))+` <a href="${PH_SINGLE}" target="_blank" rel="noopener">${t.phBuySingle}</a>`;
 document.getElementById("phFor").innerHTML=t.phFor.map(x=>`<li>${x}</li>`).join("");
 const rb=document.getElementById("recBtn"),st=document.getElementById("recState"),hint=document.getElementById("recHint");
 const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
 if(!canRec){rb.style.display="none";hint.textContent=t.phRecNo;return;}
 rb.textContent=phRecorder&&phRecorder.state==="recording"?t.phRecStop:(phBlob?t.phRecAgain:t.phRec);
 hint.textContent=t.phRecHint;
 document.getElementById("recShare").textContent=t.phRecSend;document.getElementById("recDl").textContent=t.phRecDl;document.getElementById("recMail").textContent=t.phRecMail;
 const ext=()=>phBlob&&phBlob.type.includes("mp4")?"m4a":(phBlob&&phBlob.type.includes("ogg")?"ogg":"webm");
 const fname=()=>"voice-message-physio."+ext();
 const dl=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(phBlob);a.download=fname();document.body.appendChild(a);a.click();a.remove();};
 rb.onclick=async()=>{
  if(phRecorder&&phRecorder.state==="recording"){phRecorder.stop();return;}
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const chunks=[];phRecorder=new MediaRecorder(stream);
   phRecorder.ondataavailable=e=>e.data.size&&chunks.push(e.data);
   phRecorder.onstop=()=>{stream.getTracks().forEach(k=>k.stop());phBlob=new Blob(chunks,{type:phRecorder.mimeType||"audio/webm"});
    document.getElementById("recAudio").src=URL.createObjectURL(phBlob);document.getElementById("recOut").style.display="flex";st.innerHTML="";renderPhysio();};
   phRecorder.start();st.innerHTML='<span class="dot"></span>';const t0=Date.now();const tick=()=>{if(phRecorder.state!=="recording")return;const s=Math.floor((Date.now()-t0)/1000);st.innerHTML='<span class="dot" style="display:inline-block"></span> '+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");setTimeout(tick,500);};tick();renderPhysio();
  }catch(e){hint.textContent=T[lang].phRecNo;}
 };
 document.getElementById("recDl").onclick=dl;
 document.getElementById("recShare").onclick=async()=>{const file=new File([phBlob],fname(),{type:phBlob.type});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text:T[lang].phWaText});return;}catch(e){if(e&&e.name==="AbortError")return;}}
  dl();window.open("https://wa.me/"+PH_WA+"?text="+encodeURIComponent(T[lang].phWaText),"_blank");};
 document.getElementById("recMail").onclick=()=>{dl();hint.textContent=T[lang].phRecMailHint;location.href="mailto:jose@optimov.com?subject="+encodeURIComponent(T[lang].phHomeH)+"&body="+encodeURIComponent(T[lang].phWaText);};
}
"""

def sub(s, old, new, count=1):
    assert s.count(old) >= 1, f"not found: {old[:60]}"
    return s.replace(old, new) if count == 0 else s.replace(old, new, count)

def main(p):
    s = open(p, encoding="utf-8").read()
    if 'id="v-physio"' in s:
        print("already patched"); return
    s = sub(s, "</style>", CSS + "</style>")
    s = sub(s, '<span data-t="foot"></span>', '<span data-t="foot"></span><span class="co" data-t="phCo"></span>')
    nav_old = '<a href="#work" data-nav="work" data-t="navWork"></a>'
    s = sub(s, nav_old, '<a href="#physio" data-nav="physio" data-t="navPhysio"></a>\n        ' + nav_old)
    s = sub(s, ' · <a href="#work" data-t="navWork"></a>', ' · <a href="#physio" data-t="navPhysio"></a> · <a href="#work" data-t="navWork"></a>')
    s = sub(s, '  <section class="view" id="v-about">', SECTION + '\n  <section class="view" id="v-about">')
    home_anchor = '    <div class="sect"><h2 class="s" data-t="topicsH"></h2>'
    s = sub(s, home_anchor, HOME + home_anchor)
    js = JS.replace("__REG__", json.dumps(REGIONS, ensure_ascii=False)).replace("__WA__", WA)
    js += "Object.assign(T.en," + json.dumps(EN, ensure_ascii=False) + ");\n"
    js += "Object.assign(T.es," + json.dumps(ES, ensure_ascii=False) + ");\n"
    s = sub(s, "function render(){", js + "function render(){")
    s = sub(s, ' route(false);\n}', ' renderPhysio();\n route(false);\n}')
    s = sub(s, '["home","articles","about","work"].includes(h)', '["home","articles","about","work","physio"].includes(h)')
    if '"sobre-mi":"about"}' in s: s = sub(s, '"inicio":"home","sobre-mi":"about"}', '"inicio":"home","sobre-mi":"about","fisio":"physio","fisio-online":"physio","fisioterapia":"physio","online-physio":"physio"}')
    open(p, "w", encoding="utf-8").write(s)
    print("patched", p)

if __name__ == "__main__":
    for p in sys.argv[1:]:
        main(p)
