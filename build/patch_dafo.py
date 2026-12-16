#!/usr/bin/env python3
"""Apply the SWOT (DAFO) improvements to the built index.html (run after patch_physio.py)."""
import json, sys

CAL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2Vq2IzK314k-DVfMRYRitfn2s5x9Khg9iRS__TFtIaPlmtP4c2D_hLar6VSBRiZ_jYzbGWW2iY"
OLDFORM = "https://docs.google.com/forms/d/e/1FAIpQLSfkBIV0WJc731HKVT08grPXTWtrszpaRaZjqKQm52VoVUjP1Q/viewform"

def sub(s, a, b, n=1):
    assert a in s, "not found: " + a[:80]
    return s.replace(a, b) if n == 0 else s.replace(a, b, n)

CSS = """
.aud{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:34px 0 0}
.aud a{display:block;border:1px solid #e4e0d6;border-radius:16px;padding:20px;background:#fff;color:inherit;text-decoration:none;transition:.15s}
.aud a:hover{border-color:var(--accent);transform:translateY(-2px)}
.aud .k{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.aud h4{margin:6px 0 6px;font-size:19px}.aud p{margin:0;font-size:15px}
.aud .go{display:inline-block;margin-top:10px;font-weight:600;color:var(--accent)}
.svc3{display:grid;grid-template-columns:1fr;gap:16px;margin:22px 0}
.svc3>div{border:1px solid #e4e0d6;border-radius:16px;padding:20px 22px;background:#fff}
.svc3 h4{margin:0 0 4px;font-size:20px}.svc3 .who{margin:0 0 10px;font-size:15px;color:#6b6457}
.svc3 ul{margin:0;padding-left:20px}.svc3 li{margin:4px 0}
.nlf{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.nlf input[type=email]{flex:1;min-width:220px;font:16px var(--sans);padding:11px 14px;border-radius:99px;border:1px solid #cfc8b8}
.cf{display:grid;gap:10px;margin:14px 0 6px;max-width:620px}
.cf input,.cf select,.cf textarea{font:15px var(--sans);padding:10px 12px;border-radius:10px;border:1px solid #cfc8b8;background:#fff;color:#1b1b1b}
.cf textarea{min-height:110px}
.okmsg{font-weight:600;color:#2e7d4f;margin-top:8px}
.hp{position:absolute;left:-5000px}
@media(max-width:760px){.aud{grid-template-columns:1fr}}
"""

AUD = """    <div class="aud">
      <a href="#work"><span class="k" data-t="audK1"></span><h4 data-t="audH1"></h4><p data-t="audP1"></p><span class="go" data-t="audGo1"></span></a>
      <a href="#work"><span class="k" data-t="audK2"></span><h4 data-t="audH2"></h4><p data-t="audP2"></p><span class="go" data-t="audGo2"></span></a>
      <a href="#physio"><span class="k" data-t="audK3"></span><h4 data-t="audH3"></h4><p data-t="audP3"></p><span class="go" data-t="audGo3"></span></a>
    </div>
"""

NEWS_FORM = """<form class="nlf" name="newsletter" method="POST" data-ok="newsOk"><input type="hidden" name="form-name" value="newsletter"><input type="hidden" name="lang" value=""><p class="hp"><label>Leave empty <input name="bot-field"></label></p><input type="email" name="email" required autocomplete="email" data-ph="newsPh"><button class="btn acc" type="submit" data-t="newsBtn"></button></form>"""

CONTACT_FORM = """<form class="cf" name="contact" method="POST" data-ok="cfOk"><input type="hidden" name="form-name" value="contact"><p class="hp"><label>Leave empty <input name="bot-field"></label></p>
          <input name="name" required autocomplete="name" data-ph="cfName"><input type="email" name="email" required autocomplete="email" data-ph="cfEmail">
          <select name="profile" required><option value="" data-t="cfProf0"></option><option value="startup" data-t="cfProf1"></option><option value="university-hospital" data-t="cfProf2"></option><option value="patient" data-t="cfProf3"></option><option value="other" data-t="cfProf4"></option></select>
          <textarea name="message" required data-ph="cfMsg"></textarea>
          <div><button class="btn cta" type="submit" data-t="cfSend"></button></div></form>"""

EN = {
 "kicker": "Digital health research · Funding · Medtech consulting",
 "heroTitle": "I turn real clinical problems into funded, tested health innovation",
 "heroText": "I'm José Cerdán, physiotherapist and PhD in telerehabilitation, with 30 years between Spain and Scandinavia, 51 publications and €6.7M raised for research and innovation. I help start-ups, universities and hospitals design, fund and validate digital health solutions, and I treat patients online.",
 "heroBtn1": "Work with me", "heroBtn2": "Online physiotherapy",
 "bookShort": "Contact",
 "aboutBlog": "<p>I write about <strong>health research</strong> and what happens when technology meets real life: telerehabilitation, home monitoring, AI for research, privacy and data ethics. Clear, but rigorous.</p>",
 "audK1": "Start-ups & investors", "audH1": "Clinical validation and CSO role", "audP1": "From the clinical need to a validated product, as CSO or sweat-equity partner.", "audGo1": "See how I can help →",
 "audK2": "Universities & hospitals", "audH2": "Consortia, grants and clinical trials", "audP2": "Horizon Europe and national calls, consortium coordination, trials and qualitative research.", "audGo2": "See how I can help →",
 "audK3": "Patients", "audH3": "Online physiotherapy", "audP3": "Video consultations and weekly follow-up, in five languages. First consultation free.", "audGo3": "Book your free consultation →",
 "seriesH": "Weekly series: my research, revisited",
 "seriesP": "Every Wednesday, one of my papers read again in the light of 2026. Published so far, and the next one:",
 "comingH": "Next article",
 "newsP": "One article a week on health research, digital health, AI and innovation. Just your email, nothing else.",
 "newsPh": "Your email", "newsOk": "Thank you! You're subscribed.", "newsBtn": "Subscribe",
 "workIntro": "<h2 class='s'>Work with me</h2><p>Over 20+ years I've coordinated international consortia, run clinical trials and raised €6.7M for research and innovation. Choose what fits you best:</p>",
 "svc3": [
   ["For start-ups & investors", "You're building a health product and need clinical credibility.", ["Chief Scientific Officer (CSO), ideally for the long run", "Sweat-equity partner in innovative health-tech start-ups", "From clinical need to validated product: study design and clinical validation", "Product design with patients and clinicians (focus groups, interviews)"], ""],
   ["For universities & hospitals", "You have a research idea and need funding, partners or a solid protocol.", ["Consortium design and coordination (Horizon Europe and national calls)", "Grant writing and fundraising", "Clinical trials and qualitative research", "AI-assisted systematic reviews and scientific publication", "Keynote speaker, panel moderator and PhD opponent in telemedicine and e-health"], ""],
   ["For patients", "You have pain, an injury or a chronic condition and want a physiotherapist by your side.", ["Online physiotherapy by video call, in Spanish, English, Danish, Swedish and Norwegian", "Weekly follow-up and a personal exercise programme", "First consultation free"], "#physio"]
 ],
 "svcGo": "See online physiotherapy →",
 "contactH": "Let's talk about your project",
 "contactP": "Tell me in a few lines what you're working on. I reply within 2 working days. If you prefer, book a video call directly.",
 "cfName": "Your name", "cfEmail": "Your email", "cfMsg": "What are you working on? How can I help?", "cfSend": "Send message",
 "cfProf0": "I am…", "cfProf1": "A start-up or investor", "cfProf2": "A university, hospital or research group", "cfProf3": "A patient", "cfProf4": "Other",
 "cfOk": "Thank you! I'll get back to you within 2 working days.",
 "bookBtn": "Book a video call", "notice": "",
 "beyondH": "Beyond the lab",
 "pageTitle": "José Cerdán · Digital health research, funding and online physiotherapy",
}
ES = {
 "kicker": "Investigación en salud digital · Financiación · Consultoría medtech",
 "heroTitle": "Convierto problemas clínicos reales en innovación sanitaria financiada y validada",
 "heroText": "Soy José Cerdán, fisioterapeuta y doctor en telerrehabilitación, con 30 años entre España y Escandinavia, 51 publicaciones y 6,7 M€ captados para investigación e innovación. Ayudo a startups, universidades y hospitales a diseñar, financiar y validar soluciones de salud digital, y atiendo a pacientes online.",
 "heroBtn1": "Trabaja conmigo", "heroBtn2": "Fisioterapia online",
 "bookShort": "Contacto",
 "aboutBlog": "<p>Escribo sobre <strong>investigación en salud</strong> y sobre lo que pasa cuando la tecnología se cruza con la vida real: telerrehabilitación, monitorización en casa, IA para investigar, privacidad y ética de los datos. Claro, pero con rigor.</p>",
 "audK1": "Startups e inversores", "audH1": "Validación clínica y rol de CSO", "audP1": "Del problema clínico al producto validado, como CSO o socio con sweat equity.", "audGo1": "Ver cómo te ayudo →",
 "audK2": "Universidades y hospitales", "audH2": "Consorcios, propuestas y ensayos clínicos", "audP2": "Horizonte Europa y convocatorias nacionales, coordinación de consorcios, ensayos e investigación cualitativa.", "audGo2": "Ver cómo te ayudo →",
 "audK3": "Pacientes", "audH3": "Fisioterapia online", "audP3": "Consultas por videollamada y seguimiento semanal, en cinco idiomas. Primera consulta gratis.", "audGo3": "Reserva tu consulta gratis →",
 "seriesH": "Serie semanal: mi investigación, revisitada",
 "seriesP": "Cada miércoles, uno de mis artículos releído a la luz de 2026. Los publicados hasta ahora y el próximo:",
 "comingH": "Próximo artículo",
 "newsP": "Un artículo a la semana sobre investigación en salud, salud digital, IA e innovación. Solo tu email, nada más.",
 "newsPh": "Tu email", "newsOk": "¡Gracias! Ya estás suscrito.", "newsBtn": "Suscribirme",
 "workIntro": "<h2 class='s'>Trabaja conmigo</h2><p>En más de 20 años he coordinado consorcios internacionales, dirigido ensayos clínicos y captado 6,7 M€ para investigación e innovación. Elige lo que mejor encaja contigo:</p>",
 "svc3": [
   ["Para startups e inversores", "Estás creando un producto de salud y necesitas credibilidad clínica.", ["Chief Scientific Officer (CSO), idealmente a largo plazo", "Socio con sweat equity en startups innovadoras de tecnología sanitaria", "Del problema clínico al producto validado: diseño de estudios y validación clínica", "Diseño de producto con pacientes y profesionales (grupos focales, entrevistas)"], ""],
   ["Para universidades y hospitales", "Tienes una idea de investigación y necesitas financiación, socios o un protocolo sólido.", ["Diseño y coordinación de consorcios (Horizonte Europa y convocatorias nacionales)", "Redacción de propuestas y captación de fondos", "Ensayos clínicos e investigación cualitativa", "Revisiones sistemáticas con apoyo de IA y publicación científica", "Ponente, moderador de mesas y oponente de tesis en telemedicina y e-health"], ""],
   ["Para pacientes", "Tienes dolor, una lesión o una enfermedad crónica y quieres un fisioterapeuta a tu lado.", ["Fisioterapia online por videollamada, en español, inglés, danés, sueco y noruego", "Seguimiento semanal y programa de ejercicios personalizado", "Primera consulta gratis"], "#physio"]
 ],
 "svcGo": "Ver fisioterapia online →",
 "contactH": "Hablemos de tu proyecto",
 "contactP": "Cuéntame en unas líneas en qué estás trabajando. Respondo en 2 días laborables. Si lo prefieres, reserva directamente una videollamada.",
 "cfName": "Tu nombre", "cfEmail": "Tu email", "cfMsg": "¿En qué estás trabajando? ¿Cómo te puedo ayudar?", "cfSend": "Enviar mensaje",
 "cfProf0": "Soy…", "cfProf1": "Una startup o inversor", "cfProf2": "Una universidad, hospital o grupo de investigación", "cfProf3": "Un paciente", "cfProf4": "Otro",
 "cfOk": "¡Gracias! Te respondo en 2 días laborables.",
 "bookBtn": "Reservar una videollamada", "notice": "",
 "beyondH": "Más allá del laboratorio",
 "pageTitle": "José Cerdán · Investigación en salud digital, financiación y fisioterapia online",
}

JS = r"""
function phSubmit(f){f.addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(f);if(fd.get("bot-field"))return;
 const data={};for(const [k,v] of fd.entries()){if(!/form-name|bot-field/.test(k))data[k]=v;}
 data.lang=lang;data._subject=(f.name==="newsletter"?"Nueva suscripción a la newsletter":"Nuevo mensaje de contacto")+" · optimov.com";
 const g=new URLSearchParams();g.append("entry.1357137067",(f.name==="newsletter"?"Newsletter":"Contacto / Contact")+" · "+lang.toUpperCase());
 g.append("entry.1923848433",data.name||"");g.append("entry.804314507",data.email||"");g.append("entry.448674694",data.profile||"");g.append("entry.636688939",data.message||"");
 fetch("https://docs.google.com/forms/d/e/1FAIpQLSfRq92lMAtGo1S490pVfkAbg8f-mgugJtPIsziv2dJIBAQ7Rg/formResponse",{method:"POST",mode:"no-cors",body:g})
 .then(()=>{f.innerHTML=`<p class="okmsg">${T[lang][f.dataset.ok]}</p>`;})
 .catch(()=>{location.href="mailto:jose@optimov.com?subject="+encodeURIComponent(data._subject)+"&body="+encodeURIComponent(Object.entries(data).filter(x=>!x[0].startsWith("_")).map(x=>x[0]+": "+x[1]).join("\n"));});});}
document.querySelectorAll("form.nlf,form.cf").forEach(phSubmit);
function renderDafo(){const t=T[lang];
 document.title=t.pageTitle;
 document.querySelectorAll("[data-ph]").forEach(el=>el.placeholder=t[el.dataset.ph]);
 document.getElementById("svc").innerHTML="";
 document.getElementById("topics").innerHTML=t.topics.slice(0,5).map(x=>`<div class="topic"><div>${x[0]}</div><h4>${x[1]}</h4><p>${x[2]}</p></div>`).join("");
 document.getElementById("svc3").innerHTML=t.svc3.map(x=>`<div><h4>${x[0]}</h4><p class="who">${x[1]}</p><ul>${x[2].map(i=>`<li>${i}</li>`).join("")}</ul>${x[3]?`<p style="margin:12px 0 0"><a class="btn cta" href="${x[3]}">${t.svcGo}</a></p>`:""}</div>`).join("");
 const up=ARTICLES.filter(a=>!isLive(a)).sort((a,b)=>a.date.localeCompare(b.date));
 const next=up.slice(0,1);
 document.getElementById("schedHome").innerHTML=ARTICLES.filter(a=>a.series&&(isLive(a)||next.includes(a))).map(schedItem).join("");
 document.getElementById("schedAll").innerHTML=next.map(schedItem).join("")||`<li class="meta">—</li>`;
}
"""

def main(p):
    s = open(p, encoding="utf-8").read()
    if "renderDafo" in s:
        print("already patched"); return
    s = sub(s, "</style>", CSS + "</style>")
    # language default from browser when no saved choice; preview only via ?preview
    s = sub(s, 'let lang="en", preview=false;', 'let lang=/^es\\b/i.test(navigator.language||"")?"es":"en", preview=/[?&]preview\\b/.test(location.search);')
    s = sub(s, 'preview=localStorage.getItem("jc-preview")==="1";', '')
    s = sub(s, ' · <button type="button" id="previewBtn"></button>', '<button type="button" id="previewBtn" hidden></button>')
    # nav contact + hero CTAs
    s = sub(s, f'<a class="navbook" href="{CAL}" target="_blank" rel="noopener" data-t="bookShort"></a>', '<a class="navbook" href="#work" data-t="bookShort"></a>')
    i = s.index('<div class="herocta">'); j = s.index('</div>', i)
    s = s[:i] + '<div class="herocta"><a class="btn cta" href="#work" data-t="heroBtn1"></a><a class="btn ghost light" href="#physio" data-t="heroBtn2"></a>' + s[j:]
    # home: audiences block, email-only newsletter
    s = sub(s, '    <div class="news">', AUD + '    <div class="news">', 1)
    s = sub(s, f'<a class="btn acc" href="{OLDFORM}" target="_blank" rel="noopener" data-t="newsBtn"></a>', NEWS_FORM, 1)
    s = sub(s, f'<a href="{OLDFORM}" target="_blank" rel="noopener" data-t="newsBtn"></a>', '<a href="#home" data-t="newsBtn"></a>')
    # remove the separate physio banner on home (now one of the three audience cards)
    s = sub(s, '<div class="phhome"><div><h3 data-t="phHomeH"></h3><p data-t="phHomeP"></p></div><a class="btn cta" href="#physio" data-t="phHomeBtn"></a></div>\n', '')
    # work: three audience blocks + contact form
    s = sub(s, '<div class="svc" id="svc"></div>', '<div class="svc" id="svc" hidden></div><div class="svc3" id="svc3"></div>')
    s = sub(s, '<p data-t="contactP"></p>', '<p data-t="contactP"></p>\n        ' + CONTACT_FORM)
    # about: personal life under its own heading
    s = sub(s, '<div data-t="aboutP2"></div>', '<h3 data-t="beyondH" style="margin-top:34px"></h3><div data-t="aboutP2"></div>')
    js = JS + "Object.assign(T.en," + json.dumps(EN, ensure_ascii=False) + ");\nObject.assign(T.es," + json.dumps(ES, ensure_ascii=False) + ");\n"
    s = sub(s, "function render(){", js + "function render(){")
    s = sub(s, " renderPhysio();\n route(false);", " renderPhysio();\n renderDafo();\n route(false);")
    s = sub(s, '<title>José Cerdán · Salud, datos y estrellas</title>', '<title>José Cerdán · Digital health research, funding and online physiotherapy</title>')
    s = sub(s, 'content="José Cerdán · Digital health, data and the stars"', 'content="José Cerdán · Digital health research, funding and online physiotherapy"')
    open(p, "w", encoding="utf-8").write(s)
    print("patched", p)

if __name__ == "__main__":
    for p in sys.argv[1:]:
        main(p)
