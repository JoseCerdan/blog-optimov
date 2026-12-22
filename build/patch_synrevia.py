#!/usr/bin/env python3
"""Adds the Synrevia announcement article (22 Dec 2026) to index.html.
Run after patch_dafo.py:  python3 build/patch_synrevia.py index.html"""
import sys

ARTICLE = r'''
/* ============ SYNREVIA LAUNCH ============ */
{
 id:"synrevia", date:"2026-12-22", tag:{en:"Startups & AI",es:"Startups e IA"}, read:5,
 title:{en:"Erudita.tech is back as Synrevia: systematic-review protocols in minutes, on a model that can last",
        es:"Erudita.tech vuelve como Synrevia: protocolos de revisión sistemática en minutos, con un modelo que se sostiene"},
 lede:{en:"We have rebuilt our old platform from scratch, with a new name, a new look and a cost structure that no longer depends on our own AI servers.",
       es:"Hemos reconstruido desde cero nuestra antigua plataforma, con nombre nuevo, imagen nueva y una estructura de costes que ya no depende de nuestros propios servidores de IA."},
 body:{
 en:`<h2>From Erudita.tech to Synrevia</h2>
<p>Many of you knew <strong>Erudita.tech</strong>, the platform we built to take systematic-review protocols from months to minutes. Today it returns under a new name: <a href="https://synrevia.com" target="_blank" rel="noopener"><strong>Synrevia</strong></a>. Same goal, a new product built from scratch, and a new brand.</p>
<h2>Why we rebuilt it</h2>
<p>Erudita worked for the people who used it, but the model behind it did not hold up. Three things weighed on us: the cost of running large AI models on our own servers, competitors with far more funding, and PubMed and other sources changing their APIs again and again. Synrevia is our answer to all three.</p>
<ul>
<li><strong>No AI servers of our own.</strong> Synrevia runs inside each user's Claude account. The computing is covered by their Claude plan, so our costs no longer grow with every new user, and people can draft as many protocols as they like.</li>
<li><strong>Maintained connections to the databases.</strong> PubMed and ClinicalTrials.gov are queried through maintained connectors instead of an integration we have to rebuild every time an API changes.</li>
<li><strong>Small and focused.</strong> We do one thing, the protocol, and we try to do it very well.</li>
</ul>
<h2>What is new compared with Erudita</h2>
<ul>
<li><strong>Duplicate check before you start:</strong> PROSPERO, OSF Registries, INPLASY and Cochrane are searched for protocols on the same question.</li>
<li><strong>Ideas ranked by how new they are:</strong> a 0–100 disruption index built from years since the last review, new studies and completed and ongoing trials, with the reasons shown.</li>
<li><strong>Citations you can check:</strong> every reference shows the sentence from the abstract that supports it.</li>
<li><strong>One strategy for every database:</strong> the PubMed search translated for Embase, CENTRAL, Scopus, Web of Science, CINAHL, PsycINFO, PEDro and Europe PMC.</li>
<li><strong>Teamwork:</strong> the coordinator invites co-authors, who add their own names and affiliations and comment on every step.</li>
<li><strong>Ready to register:</strong> PDF, Word and Markdown export, plus a PROSPERO draft that follows the form field by field.</li>
</ul>
<h2>A new brand</h2>
<p>The new name joins <em>synthesis</em> and <em>review</em>. The logo, three lines of text under a magnifying glass, sums up what the tool does: it reads the evidence for you and lets you check every step.</p>
<h2>Try it</h2>
<p>Synrevia is run by Fysiolutions JC ApS, my company in Denmark. There are two monthly plans, Starter at 29 € and Pro at 49 €, plus offers for teams and institutions. Everything is explained at <a href="https://synrevia.com" target="_blank" rel="noopener">synrevia.com</a>. If you work on systematic reviews, I'd love to hear what you think.</p>`,
 es:`<h2>De Erudita.tech a Synrevia</h2>
<p>Muchos conocisteis <strong>Erudita.tech</strong>, la plataforma que creamos para que un protocolo de revisión sistemática pasara de meses a minutos. Hoy vuelve con otro nombre: <a href="https://synrevia.com" target="_blank" rel="noopener"><strong>Synrevia</strong></a>. El mismo objetivo, un producto nuevo hecho desde cero y una marca nueva.</p>
<h2>Por qué la hemos reconstruido</h2>
<p>Erudita funcionaba para quienes la usaban, pero el modelo que había detrás no se sostenía. Nos pesaban tres cosas: el coste de mantener grandes modelos de IA en nuestros propios servidores, competidores con muchísima más financiación, y PubMed y otras fuentes cambiando sus APIs una y otra vez. Synrevia es nuestra respuesta a las tres.</p>
<ul>
<li><strong>Sin servidores de IA propios.</strong> Synrevia funciona dentro de la cuenta de Claude de cada usuario. El cálculo lo cubre su plan de Claude, así que nuestros costes ya no crecen con cada usuario nuevo y cada persona puede redactar tantos protocolos como quiera.</li>
<li><strong>Conexiones mantenidas con las bases de datos.</strong> PubMed y ClinicalTrials.gov se consultan mediante conectores mantenidos, no con una integración que tengamos que rehacer cada vez que cambia una API.</li>
<li><strong>Pequeña y centrada.</strong> Hacemos una cosa, el protocolo, e intentamos hacerla muy bien.</li>
</ul>
<h2>Qué hay de nuevo respecto a Erudita</h2>
<ul>
<li><strong>Comprobación de duplicados antes de empezar:</strong> busca en PROSPERO, OSF Registries, INPLASY y Cochrane protocolos sobre la misma pregunta.</li>
<li><strong>Ideas ordenadas por lo novedosas que son:</strong> un índice de disrupción de 0 a 100 calculado con los años desde la última revisión, los estudios nuevos y los ensayos terminados y en curso, con los motivos a la vista.</li>
<li><strong>Citas que se pueden comprobar:</strong> cada referencia muestra la frase del resumen que la respalda.</li>
<li><strong>Una estrategia para cada base de datos:</strong> la búsqueda de PubMed traducida para Embase, CENTRAL, Scopus, Web of Science, CINAHL, PsycINFO, PEDro y Europe PMC.</li>
<li><strong>Trabajo en equipo:</strong> quien coordina invita a los coautores, que ponen su nombre y afiliación y comentan cada paso.</li>
<li><strong>Listo para registrar:</strong> exportación a PDF, Word y Markdown, y un borrador de PROSPERO que sigue el formulario campo a campo.</li>
</ul>
<h2>Una marca nueva</h2>
<p>El nombre une <em>síntesis</em> y <em>revisión</em> (<em>synthesis</em> y <em>review</em>). El logo, tres líneas de texto bajo una lupa, resume lo que hace la herramienta: lee la evidencia por ti y te deja comprobar cada paso.</p>
<h2>Pruébala</h2>
<p>Synrevia la gestiona Fysiolutions JC ApS, mi empresa en Dinamarca. Hay dos planes mensuales, Starter a 29 € y Pro a 49 €, y ofertas para equipos e instituciones. Lo tienes todo en <a href="https://synrevia.com" target="_blank" rel="noopener">synrevia.com</a>. Si trabajas con revisiones sistemáticas, me encantará saber qué te parece.</p>`}
},
'''

REPLACE = [
 ("<p>AI for evidence synthesis is now a crowded, well-funded field, which in a way proves we were looking in the right direction. Erudita didn't survive as a company, but the experience was the best thing we got out of that exciting adventure, and I take it into everything I do next.</p>",
  "<p>AI for evidence synthesis is now a crowded, well-funded field, which in a way proves we were looking in the right direction. Erudita didn't survive in its original form, but these lessons are exactly what we built on next: in December 2026 we relaunched the platform as <a href=\"#synrevia\">Synrevia</a>, with no AI servers of our own and maintained connections to PubMed and ClinicalTrials.gov. The experience was the best thing we got out of that exciting adventure, and I take it into everything I do next.</p>"),
 ("<p>La IA para síntesis de evidencia es hoy un campo concurrido y con mucha financiación, lo que de alguna manera demuestra que mirábamos en la dirección correcta. Erudita no sobrevivió como empresa, pero la experiencia fue lo mejor que sacamos de aquella aventura tan emocionante, y me la llevo a todo lo que haga a partir de ahora.</p>",
  "<p>La IA para síntesis de evidencia es hoy un campo concurrido y con mucha financiación, lo que de alguna manera demuestra que mirábamos en la dirección correcta. Erudita no sobrevivió en su forma original, pero estas lecciones son justo sobre lo que construimos después: en diciembre de 2026 relanzamos la plataforma como <a href=\"#synrevia\">Synrevia</a>, sin servidores de IA propios y con conexiones mantenidas a PubMed y ClinicalTrials.gov. La experiencia fue lo mejor que sacamos de aquella aventura tan emocionante, y me la llevo a todo lo que haga a partir de ahora.</p>"),
]

def main(p):
    s = open(p, encoding="utf-8").read()
    if 'id:"synrevia"' in s:
        print("already patched", p); return
    anchor = "const ARTICLES = ["
    assert s.count(anchor) == 1, "ARTICLES anchor not found once"
    s = s.replace(anchor, anchor + ARTICLE, 1)
    # Erudita post-mortem (20 Jan 2027): its ending now points to Synrevia
    for a, b in REPLACE:
        assert s.count(a) == 1, "post-mortem text not found: " + a[:60]
        s = s.replace(a, b, 1)
    open(p, "w", encoding="utf-8").write(s)
    print("patched", p)

if __name__ == "__main__":
    for p in sys.argv[1:]:
        main(p)
