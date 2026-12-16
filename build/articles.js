const ARTICLES = [
/* ============ 0. VIRAL VIDEO ============ */
{
 id:"viral-video", date:"2026-11-18", tag:{en:"Privacy & biometrics",es:"Privacidad y biometría"}, read:6,
 title:{
  en:"How a 2013 physiotherapy video ended up “verifying the age” of thousands of accounts",
  es:"Cómo un vídeo de fisioterapia de 2013 acabó «verificando la edad» de miles de cuentas"},
 lede:{
  en:"A 15-second clip recorded to teach neck rotation has become one of the internet's skeleton keys. That says a lot about how we are protecting children online.",
  es:"Un clip de 15 segundos, grabado para enseñar la rotación del cuello, se ha convertido en una de las llaves maestras de internet. Y eso dice mucho de cómo estamos protegiendo a los menores."},
 video:true,
 body:{
 en:`
<h2>A forgotten video</h2>
<p>In October 2013 I uploaded a very simple video to YouTube: my then colleague Dorthea slowly turns her head to the left, back to the centre and to the right. It was physiotherapy teaching material, a demonstration of cervical rotation. For years it got the views you would expect: almost none.</p>
<p>Today it has passed <strong>1.5 million views</strong> and more than a thousand comments. Almost none of them are about physiotherapy.</p>
<h2>What happened</h2>
<p>Since 2025, more and more platforms ask users to prove their age before they can chat, join certain spaces or watch some content: games such as Roblox, networks such as Discord and YouTube, AI chat apps… Partly because of laws like the UK's <em>Online Safety Act</em>, partly because of social pressure to protect minors.</p>
<p>Many of them use <strong>facial age estimation</strong>: you open the camera, turn your head from side to side, and an algorithm estimates whether you look like an adult. Fast and, in theory, with no need to show an ID document.</p>
<p>The problem becomes obvious when you read the comments under my video. Many users hold it up to the camera instead of their own face. The person in the video is an adult, well lit, against a neutral background, doing exactly the movement the system asks for.</p>
<blockquote>The comments joke that “she predicted the future”. What they really reveal is that many systems do not check whether a real person is in front of the camera.</blockquote>
<h2>Why it matters</h2>
<p>Biometrics has a key concept: <strong>liveness detection</strong>, the ability to tell a real face, present right now, from a photo, a video or a mask. If a clip filmed thirteen years ago with a modest camera can get through, that protection is patchy at best.</p>
<p>And here is the uncomfortable part: judging by the comments, many of the people using the video seem to be <strong>children trying to get into spaces designed for adults</strong>. Exactly what age verification was meant to prevent.</p>
<div class="callout"><h3>Three lessons from digital health research</h3><ul>
<li><strong>Validate outside the lab.</strong> In health we know this well: a technology that works in ideal conditions can fail with real, creative users. Age verification needs the same real-world validation.</li>
<li><strong>Privacy cuts both ways.</strong> Many adults do not want to hand their face to a company, and say so openly. If a system does not earn trust, people look for shortcuts.</li>
<li><strong>Other people's data are not ours.</strong> A face belongs to a real person. Images and biometrics deserve the same care as any health data.</li></ul></div>
<h2>Thank you, Dorthea</h2>
<p>This article exists because <strong>Dorthea Bendtsen</strong>, my former partner and colleague in physiotherapy, kindly allowed me to publish it, together with the video I recorded of her back in 2013. It is her face that has unexpectedly travelled around the world, and the decision to tell this story was as much hers as mine.</p>
<p>Dorthea works as a physiotherapist at <strong>Copenhagen Pilates Studio</strong> and at the gym at <strong>Waterfront in Hellerup</strong>, Copenhagen. In my view she is one of the most experienced pilates physiotherapists in the region: precise, patient and with a rare eye for movement. Thirteen years after that recording, she is still teaching people how to move better; only now in person, and not to age-verification cameras. Tak, Dorthea.</p>
<div class="callout"><h3>Want to train with Dorthea?</h3><ul>
<li><a href="https://copenhagenpilatesstudio.dk/the-team/dorthea-bendtsen/" target="_blank" rel="noopener">Book her at Copenhagen Pilates Studio</a></li>
<li><a href="https://wellcome.dk/koncepter/personlig-traening/" target="_blank" rel="noopener">Book personal training at Wellcome, Waterfront Hellerup</a></li>
<li><a href="https://www.linkedin.com/in/dorthea-bendtsen-131b171a/" target="_blank" rel="noopener">Dorthea Bendtsen on LinkedIn</a></li></ul></div>
<h2>What now</h2>
<p>Protecting children online is necessary. But if we rely on systems that can be fooled by a video from 2013, we are offering a false sense of security, and asking millions of people to hand over their biometric data for very little in return.</p>
<p>Do you work in biometrics, identity verification or child protection? I would love to hear your view.</p>`,
 es:`
<h2>Un vídeo olvidado</h2>
<p>En octubre de 2013 subí a YouTube un vídeo muy sencillo: mi entonces compañera Dorthea gira la cabeza despacio hacia la izquierda, vuelve al centro y gira hacia la derecha. Era material docente de fisioterapia, una demostración de la rotación cervical. Durante años tuvo las visitas que cabe esperar: casi ninguna.</p>
<p>Hoy supera el <strong>millón y medio de visualizaciones</strong> y más de mil comentarios. Y casi ninguno habla de fisioterapia.</p>
<h2>Qué ha pasado</h2>
<p>Desde 2025, cada vez más plataformas piden comprobar la edad antes de dejarte chatear, entrar en ciertos espacios o ver determinado contenido: videojuegos como Roblox, redes como Discord o YouTube, aplicaciones de chat con IA… En parte por leyes como la <em>Online Safety Act</em> del Reino Unido y en parte por presión social para proteger a los menores.</p>
<p>Muchas usan <strong>estimación de edad por reconocimiento facial</strong>: abres la cámara, giras la cabeza a un lado y a otro, y un algoritmo calcula si pareces mayor de edad. Rápido y, en teoría, sin enseñar un documento.</p>
<p>El problema es evidente cuando uno lee los comentarios de mi vídeo. Muchos usuarios lo ponen delante de la cámara en lugar de su propia cara. La persona del vídeo es adulta, está bien iluminada, sobre un fondo neutro y hace exactamente el movimiento que el sistema pide.</p>
<blockquote>Los comentarios bromean con que «ella predijo el futuro». Lo que de verdad revelan es que muchos sistemas no comprueban si delante de la cámara hay una persona real.</blockquote>
<h2>Por qué importa</h2>
<p>En biometría existe un concepto clave: la <strong>detección de vida</strong> (<em>liveness detection</em>), la capacidad de distinguir una cara real, presente en ese momento, de una foto, un vídeo o una máscara. Si un clip grabado hace trece años con una cámara modesta pasa el filtro, esa protección es, como mínimo, irregular.</p>
<p>Y aquí está lo incómodo: por lo que se lee en los comentarios, muchos de quienes usan el vídeo parecen ser <strong>menores intentando entrar en espacios pensados para adultos</strong>. Justo lo que la verificación debía evitar.</p>
<div class="callout"><h3>Tres lecciones desde la investigación en salud digital</h3><ul>
<li><strong>Validar fuera del laboratorio.</strong> En salud lo sabemos bien: una tecnología que funciona en condiciones ideales puede fallar con usuarios reales y creativos. La verificación de edad necesita esa misma validación en el mundo real.</li>
<li><strong>La privacidad tiene dos caras.</strong> Muchos adultos no quieren entregar su cara a una empresa, y lo dicen abiertamente. Si el sistema no inspira confianza, la gente busca atajos.</li>
<li><strong>Los datos de otros no son nuestros.</strong> Una cara pertenece a una persona real. La imagen y la biometría merecen el mismo cuidado que cualquier dato de salud.</li></ul></div>
<h2>Gracias, Dorthea</h2>
<p>Este artículo existe porque <strong>Dorthea Bendtsen</strong>, mi antigua compañera y colega en fisioterapia, me ha permitido publicarlo junto con el vídeo que le grabé en 2013. Es su cara la que, sin esperarlo, ha dado la vuelta al mundo, y la decisión de contar esta historia ha sido tan suya como mía.</p>
<p>Dorthea trabaja como fisioterapeuta en <strong>Copenhagen Pilates Studio</strong> y en el gimnasio de <strong>Waterfront, en Hellerup</strong> (Copenhague). Para mí es una de las fisioterapeutas más expertas en pilates de la región: precisa, paciente y con un ojo poco común para el movimiento. Trece años después de aquella grabación sigue enseñando a la gente a moverse mejor; ahora en persona, y no a las cámaras de verificación de edad. Tak, Dorthea.</p>
<div class="callout"><h3>¿Quieres entrenar con Dorthea?</h3><ul>
<li><a href="https://copenhagenpilatesstudio.dk/the-team/dorthea-bendtsen/" target="_blank" rel="noopener">Reserva con ella en Copenhagen Pilates Studio</a></li>
<li><a href="https://wellcome.dk/koncepter/personlig-traening/" target="_blank" rel="noopener">Reserva entrenamiento personal en Wellcome, Waterfront Hellerup</a></li>
<li><a href="https://www.linkedin.com/in/dorthea-bendtsen-131b171a/" target="_blank" rel="noopener">Dorthea Bendtsen en LinkedIn</a></li></ul></div>
<h2>¿Y ahora qué?</h2>
<p>Proteger a los menores en internet es necesario. Pero si lo confiamos a sistemas que se engañan con un vídeo de 2013, estamos regalando una falsa sensación de seguridad y pidiendo a millones de personas que entreguen sus datos biométricos a cambio de muy poco.</p>
<p>¿Trabajas en biometría, verificación de identidad o protección de menores? Me encantaría conocer tu punto de vista.</p>`}
},

/* ============ 1. 2017 WEB PORTAL ============ */
{
 id:"web-portal-2017", date:"2026-11-25", tag:{en:"Telerehabilitation",es:"Telerrehabilitación"}, read:5, series:1,
 title:{en:"When patients told us our web portal wasn't good enough (and why they were right)",
        es:"Cuando los pacientes nos dijeron que nuestro portal web no era suficiente (y por qué tenían razón)"},
 lede:{en:"Revisiting my 2017 paper on online rehabilitation for people with chronic conditions, nine years and one pandemic later.",
       es:"Repaso mi artículo de 2017 sobre rehabilitación online para personas con enfermedades crónicas, nueve años y una pandemia después."},
 ref:{cite:"Cerdan J, Catalan-Matamoros D, Berg SW. Online communication in a rehabilitation setting: Experiences of patients with chronic conditions using a web portal in Denmark. Patient Educ Couns. 2017;100(12):2283-2289.",doi:"10.1016/j.pec.2017.06.023"},
 body:{
 en:`<p class="series-note">This is the first post in a series where I look back at my published research, from oldest to newest, and put each paper in the context of today.</p>
<h2>The study</h2>
<p>At Hvidovre Hospital we gave outpatients with long-term conditions access to a web portal: key information, clinical advice and self-management activities, all online. After two weeks, fourteen participants aged 42 to 72 joined three focus groups to tell us how it went.</p>
<p>The honest answer: <strong>mostly badly</strong>. Their experiences clustered into four themes (their own experiences, technical aspects, areas for improvement and the added value of digitalisation) and most of what they said was negative. What they asked for was not “more digital” but a <strong>combination of face-to-face consultations and a genuinely user-friendly portal</strong>.</p>
<h2>Why I'm proud of a “negative” paper</h2>
<p>Publishing a study where users criticise your solution is not glamorous. But it taught me the lesson that has shaped everything I have done since: <em>patients' experiences must be designed in, not bolted on</em>. Every later project, from the virtual physiotherapist to home hospitalisation, started with focus groups and interviews precisely because of this one.</p>
<h2>Reading it in 2026</h2>
<p>Since then, the COVID-19 pandemic pushed video consultations and patient portals into everyday care almost overnight. Yet the core message of the paper still holds: technology does not replace the human relationship, it should extend it. Hybrid care, the mix of in-person and digital that our participants asked for in 2017, is what many health systems are now trying to build.</p>
<h2>Connecting the dots</h2>
<p>Next week I'll move on to 2020 and a slightly crazier idea: <strong>augmented-reality glasses</strong> for exercising at home. You'll see the same principle at work, starting from what patients say they need.</p>`,
 es:`<p class="series-note">Este es el primer artículo de una serie en la que repaso mi investigación publicada, de la más antigua a la más reciente, y la pongo en el contexto de hoy.</p>
<h2>El estudio</h2>
<p>En el Hospital de Hvidovre dimos a pacientes ambulatorios con enfermedades crónicas acceso a un portal web: información clave, consejo clínico y actividades de autogestión, todo online. Tras dos semanas, catorce participantes de entre 42 y 72 años participaron en tres grupos focales para contarnos su experiencia.</p>
<p>La respuesta sincera: <strong>sobre todo, mala</strong>. Sus experiencias se agruparon en cuatro temas (sus propias vivencias, aspectos técnicos, áreas de mejora y el valor añadido de la digitalización) y la mayoría de lo que dijeron fue negativo. Lo que pedían no era «más digital», sino <strong>combinar consultas presenciales con un portal realmente fácil de usar</strong>.</p>
<h2>Por qué estoy orgulloso de un artículo «negativo»</h2>
<p>Publicar un estudio en el que los usuarios critican tu solución no es glamuroso. Pero me enseñó la lección que ha marcado todo lo que he hecho después: <em>la experiencia del paciente se diseña desde el principio, no se añade al final</em>. Todos mis proyectos posteriores, del fisioterapeuta virtual a la hospitalización en casa, empezaron con grupos focales y entrevistas precisamente por este.</p>
<h2>Leído en 2026</h2>
<p>Desde entonces, la pandemia de COVID-19 metió las videoconsultas y los portales del paciente en la atención diaria casi de la noche a la mañana. Aun así, el mensaje central sigue en pie: la tecnología no sustituye la relación humana, debería ampliarla. La atención híbrida, la mezcla de presencial y digital que nuestros participantes pedían en 2017, es lo que muchos sistemas sanitarios intentan construir hoy.</p>
<h2>Uniendo los puntos</h2>
<p>La semana que viene paso a 2020 y a una idea algo más loca: <strong>gafas de realidad aumentada</strong> para hacer ejercicio en casa. Verás el mismo principio en acción: empezar por lo que los pacientes dicen que necesitan.</p>`}
},

/* ============ 2. 2020 AR GLASSES ============ */
{
 id:"ar-glasses-2020", date:"2026-12-02", tag:{en:"Telerehabilitation",es:"Telerrehabilitación"}, read:5, series:2,
 title:{en:"Augmented-reality glasses for rehabilitation at home: what patients told us in 2020",
        es:"Gafas de realidad aumentada para rehabilitarse en casa: lo que nos dijeron los pacientes en 2020"},
 lede:{en:"Before the metaverse hype, we put AR glasses on people with heart and lung disease in Denmark and Finland, and asked them what they thought.",
       es:"Antes del bombo del metaverso, pusimos gafas de realidad aumentada a personas con enfermedades cardiacas y pulmonares en Dinamarca y Finlandia, y les preguntamos qué les parecían."},
 ref:{cite:"Cerdán de Las Heras J, Tulppo M, Kiviniemi AM, et al. Augmented reality glasses as a new tele-rehabilitation tool for home use: patients' perception and expectations. Disabil Rehabil Assist Technol. 2022;17(4):480-486 (online 2020).",doi:"10.1080/17483107.2020.1800111"},
 body:{
 en:`<h2>The problem we were trying to solve</h2>
<p>Rehabilitation programmes improve quality of life and exercise capacity in people with chronic lung and heart disease. But many patients never attend: they are too frail, or the hospital is simply too far away. Telerehabilitation looked like a way to bring the programme to them.</p>
<h2>The study</h2>
<p>We invited outpatients with COPD, idiopathic pulmonary fibrosis (IPF) and myocardial infarction from Denmark and Finland to try an augmented-reality glasses prototype. Thirteen patients aged 56 to 75 joined a focus group or in-depth interviews.</p>
<p><strong>Twelve of the thirteen saw real added value</strong> in the glasses. And they were very concrete about what to fix: adjustable screen brightness, a firmer head fixation for exercising, a simpler interface and feedback based on how well they performed each exercise.</p>
<h2>What happened next</h2>
<p>Here is a confession: the glasses themselves did not become the final product. Patients' feedback pushed us towards something more practical, a <strong>virtual autonomous physiotherapist agent (VAPA)</strong> running on everyday screens, which is the protagonist of the next few posts in this series.</p>
<h2>Reading it in 2026</h2>
<p>Mixed-reality headsets are now consumer products and virtual coaches are everywhere. The lesson from 2020 still applies to all of them: older people with chronic disease will happily adopt new technology <em>if it fits their bodies and their homes</em>. Comfort, simplicity and meaningful feedback beat novelty every time.</p>
<p>Next week: the first randomised trial of VAPA, in people with idiopathic pulmonary fibrosis.</p>`,
 es:`<h2>El problema que queríamos resolver</h2>
<p>Los programas de rehabilitación mejoran la calidad de vida y la capacidad de ejercicio en personas con enfermedades pulmonares y cardiacas crónicas. Pero muchos pacientes no llegan a ir: están demasiado frágiles o el hospital les queda lejos. La telerrehabilitación parecía una forma de llevarles el programa a casa.</p>
<h2>El estudio</h2>
<p>Invitamos a pacientes con EPOC, fibrosis pulmonar idiopática (FPI) e infarto de miocardio de Dinamarca y Finlandia a probar un prototipo de gafas de realidad aumentada. Trece pacientes de entre 56 y 75 años participaron en un grupo focal o en entrevistas en profundidad.</p>
<p><strong>Doce de los trece vieron un valor añadido real</strong> en las gafas. Y fueron muy concretos sobre qué mejorar: brillo de pantalla ajustable, una sujeción a la cabeza más firme para hacer ejercicio, una interfaz más sencilla y feedback según cómo hacían cada ejercicio.</p>
<h2>Qué pasó después</h2>
<p>Una confesión: las gafas en sí no llegaron a ser el producto final. Lo que dijeron los pacientes nos llevó hacia algo más práctico, un <strong>agente fisioterapeuta virtual autónomo (VAPA)</strong> en pantallas de uso diario, que es el protagonista de los próximos artículos de esta serie.</p>
<h2>Leído en 2026</h2>
<p>Hoy las gafas de realidad mixta son productos de consumo y los entrenadores virtuales están por todas partes. La lección de 2020 sigue valiendo para todos ellos: las personas mayores con enfermedades crónicas adoptan la tecnología nueva <em>si se adapta a su cuerpo y a su casa</em>. Comodidad, sencillez y feedback útil ganan siempre a la novedad.</p>
<p>La semana que viene: el primer ensayo aleatorizado con VAPA, en personas con fibrosis pulmonar idiopática.</p>`}
},

/* ============ 3. 2021 IPF RCT ============ */
{
 id:"ipf-trial-2021", date:"2026-12-09", tag:{en:"Clinical trials",es:"Ensayos clínicos"}, read:5, series:3,
 title:{en:"A virtual physiotherapist for pulmonary fibrosis: our first randomised trial",
        es:"Un fisioterapeuta virtual para la fibrosis pulmonar: nuestro primer ensayo aleatorizado"},
 lede:{en:"In 2021 we tested whether three months of telerehabilitation with a virtual agent could help people with idiopathic pulmonary fibrosis walk further.",
       es:"En 2021 probamos si tres meses de telerrehabilitación con un agente virtual podían ayudar a personas con fibrosis pulmonar idiopática a caminar más."},
 ref:{cite:"Cerdán-de-Las-Heras J, Balbino F, Løkke A, Catalán-Matamoros D, Hilberg O, Bendstrup E. Tele-Rehabilitation Program in Idiopathic Pulmonary Fibrosis—A Single-Center Randomized Trial. Int J Environ Res Public Health. 2021;18(19):10016.",doi:"10.3390/ijerph181910016"},
 body:{
 en:`<h2>Why IPF</h2>
<p>Idiopathic pulmonary fibrosis is a progressive, scarring lung disease. Breathlessness makes everyday activity hard, and travelling to hospital-based rehabilitation can be exhausting. If any group needed rehabilitation at home, it was this one.</p>
<h2>The trial</h2>
<p>At the Center for Rare Lung Diseases at Aarhus University Hospital, 29 stable patients (mean age around 71) were randomised: 15 to three months of telerehabilitation, with video and chat consultations with a physiotherapist plus workouts guided by our <strong>virtual autonomous physiotherapist agent (VAPA)</strong>, and 14 to a control group.</p>
<h2>What we found</h2>
<ul>
<li>The telerehabilitation group walked further in the six-minute walk test at follow-up: about <strong>40 metres more after 3 months</strong> and <strong>34 metres more after 6 months</strong> than the control group, both statistically significant.</li>
<li>Adherence was <strong>above 63%</strong> and patient satisfaction was high.</li>
<li>We did not see differences in quality of life or daily step counts.</li>
</ul>
<p>A small, single-centre trial, so the results needed confirming. But for a progressive disease, holding on to walking capacity matters.</p>
<h2>Reading it in 2026</h2>
<p>Telerehabilitation is now part of the conversation in respiratory guidelines and clinics in a way it was not in 2021. What I'd emphasise today is the honest part of the result: functional capacity improved, but quality of life did not move. Digital programmes still need to work on what matters most to patients day to day, not just on what we can measure.</p>
<p>Next week: the larger trial in COPD, the one that won the Danish Lung Association's article of the year.</p>`,
 es:`<h2>Por qué la FPI</h2>
<p>La fibrosis pulmonar idiopática es una enfermedad pulmonar progresiva que deja cicatrices en el pulmón. La falta de aire dificulta la actividad diaria y desplazarse a la rehabilitación hospitalaria puede ser agotador. Si algún grupo necesitaba rehabilitarse en casa, era este.</p>
<h2>El ensayo</h2>
<p>En el Centro de Enfermedades Pulmonares Raras del Hospital Universitario de Aarhus, 29 pacientes estables (edad media en torno a 71 años) se asignaron al azar: 15 a tres meses de telerrehabilitación, con videoconsultas y chat con un fisioterapeuta más entrenamientos guiados por nuestro <strong>agente fisioterapeuta virtual autónomo (VAPA)</strong>, y 14 a un grupo control.</p>
<h2>Qué encontramos</h2>
<ul>
<li>El grupo de telerrehabilitación caminó más en la prueba de marcha de seis minutos durante el seguimiento: unos <strong>40 metros más a los 3 meses</strong> y <strong>34 metros más a los 6 meses</strong> que el grupo control, ambas diferencias estadísticamente significativas.</li>
<li>La adherencia fue <strong>superior al 63%</strong> y la satisfacción de los pacientes, alta.</li>
<li>No vimos diferencias en calidad de vida ni en pasos diarios.</li>
</ul>
<p>Era un ensayo pequeño y de un solo centro, así que había que confirmar los resultados. Pero en una enfermedad progresiva, mantener la capacidad de caminar importa.</p>
<h2>Leído en 2026</h2>
<p>La telerrehabilitación forma parte hoy de la conversación en guías y consultas respiratorias como no lo hacía en 2021. Lo que destacaría ahora es la parte honesta del resultado: mejoró la capacidad funcional, pero no la calidad de vida. Los programas digitales todavía tienen que trabajar en lo que más importa a los pacientes en su día a día, no solo en lo que podemos medir.</p>
<p>La semana que viene: el ensayo más grande, en EPOC, el que ganó el premio al artículo del año de la Asociación Danesa del Pulmón.</p>`}
},

/* ============ 4. 2021 COPD RCT ============ */
{
 id:"copd-trial-2021", date:"2026-12-16", tag:{en:"Clinical trials",es:"Ensayos clínicos"}, read:6, series:4,
 title:{en:"Telerehabilitation vs. hospital rehabilitation in COPD: as good, and people kept going",
        es:"Telerrehabilitación frente a rehabilitación en el hospital en la EPOC: igual de eficaz, y la gente siguió entrenando"},
 lede:{en:"Our non-inferiority trial in COPD, named the Danish Lung Association's best COPD article of 2022, and what it means four years on.",
       es:"Nuestro ensayo de no inferioridad en EPOC, elegido mejor artículo sobre EPOC de 2022 por la Asociación Danesa del Pulmón, y lo que significa cuatro años después."},
 ref:{cite:"Cerdán-de-Las-Heras J, Balbino F, Løkke A, Catalán-Matamoros D, Hilberg O, Bendstrup E. Effect of a New Tele-Rehabilitation Program versus Standard Rehabilitation in Patients with Chronic Obstructive Pulmonary Disease. J Clin Med. 2021;11(1):11.",doi:"10.3390/jcm11010011"},
 body:{
 en:`<h2>The attendance problem</h2>
<p>Pulmonary rehabilitation is one of the most effective treatments in COPD, yet attendance rates are low. The question was not “does rehabilitation work?” but “can we make it reachable without losing effect?”</p>
<h2>The trial</h2>
<p>We randomised 54 people with stable COPD (mean age 70, with severe airflow limitation on average) to either eight weeks of telerehabilitation, combining physiotherapist video and chat consultations with workouts guided by the virtual agent VAPA, or standard hospital-based rehabilitation. We followed them for six months.</p>
<h2>What we found</h2>
<ul>
<li><strong>Telerehabilitation was non-inferior</strong> to standard rehabilitation for six-minute walk distance at 8 weeks, 3 months and 6 months.</li>
<li>In the telerehabilitation group, walking distance increased by <strong>25% at 3 months and 66% at 6 months</strong>.</li>
<li>Adherence was <strong>81%</strong>, satisfaction 4.3 out of 5, and the programme was safe.</li>
</ul>
<p>In November 2022, the Danish Lung Association named it the <strong>best COPD scientific article of the year</strong>. That recognition meant a lot to the whole team in Aarhus and Vejle.</p>
<h2>Reading it in 2026</h2>
<p>What strikes me most today is not the walking distance but the follow-up. Improvements kept growing after the programme ended. When people learn to train at home, the habit can outlive the intervention. That is the real promise of telerehabilitation: not replacing the hospital, but helping exercise become part of normal life.</p>
<p>It is also the foundation of much of what I bring today to the research teams I help design new projects. More on that at the end of this series.</p>`,
 es:`<h2>El problema de la asistencia</h2>
<p>La rehabilitación pulmonar es uno de los tratamientos más eficaces en la EPOC y, sin embargo, la asistencia es baja. La pregunta no era «¿funciona la rehabilitación?», sino «¿podemos hacerla accesible sin perder efecto?».</p>
<h2>El ensayo</h2>
<p>Asignamos al azar a 54 personas con EPOC estable (edad media de 70 años y, de media, una obstrucción grave al flujo aéreo) a ocho semanas de telerrehabilitación, con videoconsultas y chat con un fisioterapeuta más entrenamientos guiados por el agente virtual VAPA, o a rehabilitación estándar en el hospital. Las seguimos durante seis meses.</p>
<h2>Qué encontramos</h2>
<ul>
<li><strong>La telerrehabilitación no fue inferior</strong> a la rehabilitación estándar en la distancia de la prueba de marcha de seis minutos a las 8 semanas, 3 meses y 6 meses.</li>
<li>En el grupo de telerrehabilitación, la distancia caminada aumentó un <strong>25% a los 3 meses y un 66% a los 6 meses</strong>.</li>
<li>La adherencia fue del <strong>81%</strong>, la satisfacción de 4,3 sobre 5 y el programa fue seguro.</li>
</ul>
<p>En noviembre de 2022, la Asociación Danesa del Pulmón lo eligió <strong>mejor artículo científico sobre EPOC del año</strong>. Ese reconocimiento significó mucho para todo el equipo de Aarhus y Vejle.</p>
<h2>Leído en 2026</h2>
<p>Lo que más me llama la atención hoy no son los metros, sino el seguimiento. Las mejoras siguieron creciendo después de terminar el programa. Cuando las personas aprenden a entrenar en casa, el hábito puede sobrevivir a la intervención. Esa es la verdadera promesa de la telerrehabilitación: no sustituir al hospital, sino ayudar a que el ejercicio forme parte de la vida normal.</p>
<p>Es también la base de mucho de lo que aporto hoy a los equipos de investigación a los que ayudo a diseñar nuevos proyectos. Hablaré de ello al final de esta serie.</p>`}
},

/* ============ 5. 2022 SARCOIDOSIS ============ */
{
 id:"sarcoidosis-2022", date:"2026-12-23", tag:{en:"Clinical trials",es:"Ensayos clínicos"}, read:5, series:5,
 title:{en:"The trial that didn't “work”: telerehabilitation in sarcoidosis",
        es:"El ensayo que «no funcionó»: telerrehabilitación en sarcoidosis"},
 lede:{en:"A pilot study with no significant effect on exercise capacity, and why I think null results deserve their own blog post.",
       es:"Un estudio piloto sin efecto significativo en la capacidad de ejercicio, y por qué creo que los resultados nulos merecen su propio artículo."},
 ref:{cite:"Cerdan de Las Heras J, Balbino F, Catalán-Matamoros D, Løkke A, Hilberg O, Bendstrup E. Effect of a Telerehabilitation program in sarcoidosis. Sarcoidosis Vasc Diffuse Lung Dis. 2022;39(1):e2022003.",doi:"10.36141/svdld.v39i1.12526"},
 body:{
 en:`<h2>A different kind of patient</h2>
<p>People with sarcoidosis are often younger and still working. Long sick leaves and unemployment are a real risk, so rehabilitation needs to be flexible enough to fit around a job. Telerehabilitation seemed an obvious fit.</p>
<h2>The study</h2>
<p>We randomised 30 stable patients (mean age 54) to three months of telerehabilitation with VAPA plus physiotherapist video and chat consultations, or to usual care without rehabilitation.</p>
<h2>What we found</h2>
<ul>
<li><strong>No significant change</strong> in exercise capacity or patient-reported outcomes.</li>
<li>A <strong>non-significant trend</strong> in favour of telerehabilitation in walking distance during follow-up (up to +77 metres at 9 months).</li>
<li>The programme was safe, with no adverse events, an average of 28 minutes per session, 64% adherence and good satisfaction.</li>
</ul>
<h2>Why publish it?</h2>
<p>Because science needs negative and inconclusive results as much as positive ones. A pilot study with 30 people tells us what is feasible, safe and acceptable, and gives the next team the numbers to plan a properly sized trial. Hiding it would have been a disservice to patients and researchers alike.</p>
<h2>Reading it in 2026</h2>
<p>Publication bias is still one of the big problems in health research, and one I later tried to tackle from another angle with Erudita.tech, our AI platform for systematic reviews. If only positive studies get published, the evidence that reviews summarise is skewed from the start. More on that story in a few weeks.</p>`,
 es:`<h2>Otro tipo de paciente</h2>
<p>Las personas con sarcoidosis suelen ser más jóvenes y seguir trabajando. Las bajas largas y el desempleo son un riesgo real, así que la rehabilitación tiene que ser lo bastante flexible para encajar con un trabajo. La telerrehabilitación parecía ideal.</p>
<h2>El estudio</h2>
<p>Asignamos al azar a 30 pacientes estables (edad media de 54 años) a tres meses de telerrehabilitación con VAPA más videoconsultas y chat con un fisioterapeuta, o a la atención habitual sin rehabilitación.</p>
<h2>Qué encontramos</h2>
<ul>
<li><strong>Ningún cambio significativo</strong> en capacidad de ejercicio ni en los resultados referidos por los pacientes.</li>
<li>Una <strong>tendencia no significativa</strong> a favor de la telerrehabilitación en la distancia caminada durante el seguimiento (hasta +77 metros a los 9 meses).</li>
<li>El programa fue seguro, sin efectos adversos, con 28 minutos de media por sesión, un 64% de adherencia y buena satisfacción.</li>
</ul>
<h2>¿Por qué publicarlo?</h2>
<p>Porque la ciencia necesita los resultados negativos y no concluyentes tanto como los positivos. Un estudio piloto con 30 personas nos dice qué es factible, seguro y aceptable, y da al siguiente equipo los números para diseñar un ensayo del tamaño adecuado. Esconderlo habría sido un flaco favor a pacientes e investigadores.</p>
<h2>Leído en 2026</h2>
<p>El sesgo de publicación sigue siendo uno de los grandes problemas de la investigación en salud, y uno que después intenté abordar desde otro ángulo con Erudita.tech, nuestra plataforma de IA para revisiones sistemáticas. Si solo se publican los estudios positivos, la evidencia que resumen las revisiones está sesgada desde el principio. Contaré esa historia dentro de unas semanas.</p>`}
},

/* ============ 6. PhD / VAPA -> ALIX ============ */
{
 id:"phd-vapa-alix", date:"2026-12-30", tag:{en:"Innovation",es:"Innovación"}, read:7, series:6,
 title:{en:"Ten years building VAPA: from PhD thesis to a product I'm no longer part of",
        es:"Diez años construyendo VAPA: de la tesis doctoral a un producto del que ya no formo parte"},
 lede:{en:"Closing the year with the story behind my PhD: a virtual physiotherapist that went from focus groups to clinical trials to the market, and the hardest lesson of my career.",
       es:"Cierro el año con la historia detrás de mi doctorado: un fisioterapeuta virtual que pasó de los grupos focales a los ensayos clínicos y al mercado, y la lección más dura de mi carrera."},
 ref:{cite:"Cerdán de las Heras J. Tele-Rehabilitation With A Virtual Autonomous Agent In Chronic Lung Diseases. PhD thesis, Aarhus University, 2022. Available on Zenodo: <a href=\"https://zenodo.org/records/24086138\" target=\"_blank\" rel=\"noopener\">zenodo.org/records/24086138</a>"},
 body:{
 en:`<h2>A decade in one sentence</h2>
<p>For about ten years, from the first Optimov prototypes to the VAPA project (Virtual Autonomous Physiotherapist Agent, 2016–2022), I worked to turn one idea into a clinically validated platform: a virtual physiotherapist that helps people with chronic disease train at home. It was tested with patients in Denmark and Finland, and it was the core of my PhD at Aarhus University, defended in October 2022.</p>
<h2>What the thesis put together</h2>
<p>Looking back at the previous posts in this series, you can see the arc: patients' criticism of a web portal (2017) taught us to start with users; their feedback on AR glasses (2020) pushed us to a simpler, screen-based agent; and the trials in IPF, COPD and sarcoidosis (2021–2022) tested it honestly, wins and null results included.</p>
<p>The thesis received the Kølendorf Foundation's prize for <strong>Best Entrepreneurial PhD Thesis</strong> in 2022, and in 2019 the project won the Medical Innovation Day Challenge Track at Aarhus University Hospital with Roche. Both recognitions belong to a large team.</p>
<h2>The part that is hard to write</h2>
<p>Today the platform is on the market under the name <strong>ALIX</strong>, sold by the company <strong>BookBeo</strong>. I am not part of it.</p>
<p>From my point of view, what happened was this: the consortium agreement we had signed was not respected. The platform was rebuilt in another programming language and brought to market by BookBeo, leaving me and the other consortium partners out of the business. The brand changed from Optimov VAPA to ALIX without my consent and without my participation, while the clinical field work I carried out to prove the design and reliability of the platform continues to be referenced.</p>
<p>Taking legal action was, in practice, out of reach: the costs of fighting it would have been enormous for a researcher and a small consortium. So the fruit of ten years of my work now benefits others.</p>
<h2>What I learned</h2>
<ul>
<li><strong>Protect IP before you need to.</strong> Clear ownership of code, data, brand and results, written down and registered, from the first day, not when the product is ready.</li>
<li><strong>Consortium agreements need teeth.</strong> Exit clauses, licensing terms and what happens if a partner rebuilds the technology elsewhere must be explicit, and someone must be able to enforce them.</li>
<li><strong>Budget for legal protection</strong> the same way you budget for servers or salaries. Rights you cannot afford to defend are only rights on paper.</li>
<li><strong>Trust, but document.</strong> Research runs on trust between people; business sometimes does not.</li>
</ul>
<p>I would not wish what I went through on any other researcher. Ten years of my life were devoted entirely to this idea and this business, and it will always be a thorn in my side. But it is also the reason why, today, when I help other teams design projects and consortia, intellectual property and partner agreements are among the first things we talk about.</p>`,
 es:`<h2>Una década en una frase</h2>
<p>Durante unos diez años, desde los primeros prototipos de Optimov hasta el proyecto VAPA (Virtual Autonomous Physiotherapist Agent, 2016–2022), trabajé para convertir una idea en una plataforma validada clínicamente: un fisioterapeuta virtual que ayuda a personas con enfermedades crónicas a entrenar en casa. Se probó con pacientes en Dinamarca y Finlandia y fue el núcleo de mi doctorado en la Universidad de Aarhus, defendido en octubre de 2022.</p>
<h2>Lo que la tesis unió</h2>
<p>Si miras los artículos anteriores de esta serie, verás el hilo: las críticas de los pacientes a un portal web (2017) nos enseñaron a empezar por los usuarios; sus comentarios sobre las gafas de realidad aumentada (2020) nos llevaron a un agente más sencillo en pantalla; y los ensayos en FPI, EPOC y sarcoidosis (2021–2022) lo pusieron a prueba con honestidad, incluidos éxitos y resultados nulos.</p>
<p>La tesis recibió el premio de la Fundación Kølendorf a la <strong>Mejor Tesis Doctoral Emprendedora</strong> en 2022, y en 2019 el proyecto ganó el Medical Innovation Day Challenge Track del Hospital Universitario de Aarhus con Roche. Ambos reconocimientos son de un equipo grande.</p>
<h2>La parte difícil de escribir</h2>
<p>Hoy la plataforma está en el mercado con el nombre <strong>ALIX</strong>, comercializada por la empresa <strong>BookBeo</strong>. Yo no formo parte de ella.</p>
<p>Desde mi punto de vista, lo que pasó fue esto: el acuerdo de consorcio que habíamos firmado no se respetó. La plataforma se rehízo en otro lenguaje de programación y BookBeo la sacó al mercado, dejándonos fuera del negocio a mí y al resto de socios del consorcio. La marca pasó de Optimov VAPA a ALIX sin mi consentimiento ni mi participación, mientras se sigue haciendo referencia al trabajo de campo clínico que hice para demostrar el diseño y la fiabilidad de la plataforma.</p>
<p>Emprender acciones legales estaba, en la práctica, fuera de nuestro alcance: los costes habrían sido enormes para un investigador y un consorcio pequeño. Así que el fruto de diez años de mi trabajo beneficia hoy a otros.</p>
<h2>Lo que aprendí</h2>
<ul>
<li><strong>Proteger la propiedad intelectual antes de necesitarlo.</strong> Titularidad clara del código, los datos, la marca y los resultados, por escrito y registrada, desde el primer día y no cuando el producto ya está listo.</li>
<li><strong>Los acuerdos de consorcio necesitan dientes.</strong> Cláusulas de salida, condiciones de licencia y qué pasa si un socio rehace la tecnología por su cuenta deben estar explícitos, y alguien tiene que poder hacerlos cumplir.</li>
<li><strong>Presupuestar la protección legal</strong> igual que se presupuestan servidores o salarios. Un derecho que no puedes permitirte defender solo existe sobre el papel.</li>
<li><strong>Confiar, pero documentar.</strong> La investigación funciona con confianza entre personas; los negocios, a veces no.</li>
</ul>
<p>No le deseo a ningún otro investigador lo que viví. Diez años de mi vida estuvieron dedicados por completo a esta idea y a este negocio, y siempre me quedará como una espinita clavada. Pero también es la razón por la que hoy, cuando ayudo a otros equipos a diseñar proyectos y consorcios, la propiedad intelectual y los acuerdos entre socios son de lo primero que hablamos.</p>`}
},

/* ============ 7. 2023 COVID HaH ============ */
{
 id:"hospital-at-home-2023", date:"2027-01-06", tag:{en:"Hospital at home",es:"Hospital en casa"}, read:5, series:7,
 title:{en:"Hospitalised in your own bed: what COVID-19 patients and clinicians taught us",
        es:"Hospitalizado en tu propia cama: lo que nos enseñaron pacientes con COVID-19 y profesionales"},
 lede:{en:"A qualitative study on hospital-level care at home, and the surprising challenge nobody planned for: night-time vitals.",
       es:"Un estudio cualitativo sobre atención de nivel hospitalario en casa, y el reto que nadie había previsto: tomar constantes de noche."},
 ref:{cite:"Cerdan de Las Heras J, Andersen SL, Matthies S, et al. Hospitalisation at Home of Patients with COVID-19: A Qualitative Study of User Experiences. Int J Environ Res Public Health. 2023;20(2):1287.",doi:"10.3390/ijerph20021287"},
 body:{
 en:`<h2>The model</h2>
<p>Hospitalisation at Home (HaH) provides hospital-level care at home instead of on a ward. It depends on biometric self-monitoring and digital communication. At Nordsjællands Hospital we tested it with patients admitted with severe COVID-19.</p>
<h2>The study</h2>
<p>We interviewed eight clinicians and six patients during the early development phase.</p>
<ul>
<li><strong>Clinicians</strong> talked about staff fear and concerns, changes in workflow, “virtual closeness”, the role of relatives and the future of HaH.</li>
<li><strong>Patients</strong> talked about the transition home, shared responsibility, the acceptability of the technology and their relatives.</li>
</ul>
<p>Despite technical problems, <strong>both groups were enthusiastic</strong> about the idea. Self-monitoring and remote communication were acceptable if introduced properly. But one thing was overwhelming: <strong>taking vital signs at night</strong>.</p>
<h2>The lesson</h2>
<p>HaH changes clinical routines, roles and job satisfaction, not just devices. So training programmes need to cover much more than how to use the equipment. The 2017 lesson again: the human side decides whether technology succeeds.</p>
<h2>Reading it in 2026</h2>
<p>Hospital-at-home models have kept expanding well beyond COVID-19, and remote monitoring has matured. The night-time problem is a good reminder for anyone designing these services: <em>a protocol that looks reasonable on paper has to survive 3 a.m. in a real home</em>.</p>`,
 es:`<h2>El modelo</h2>
<p>La hospitalización en casa (HaH) ofrece atención de nivel hospitalario en el domicilio en lugar de en planta. Depende del automonitoreo biométrico y la comunicación digital. En el Hospital de Nordsjælland lo probamos con pacientes ingresados por COVID-19 grave.</p>
<h2>El estudio</h2>
<p>Entrevistamos a ocho profesionales y seis pacientes durante la fase inicial de desarrollo.</p>
<ul>
<li><strong>Los profesionales</strong> hablaron del miedo y las preocupaciones del personal, los cambios en el flujo de trabajo, la «cercanía virtual», el papel de los familiares y el futuro de la HaH.</li>
<li><strong>Los pacientes</strong> hablaron de la transición a casa, la responsabilidad compartida, la aceptabilidad de la tecnología y sus familiares.</li>
</ul>
<p>Pese a los problemas técnicos, <strong>ambos grupos se mostraron entusiasmados</strong> con la idea. El automonitoreo y la comunicación a distancia fueron aceptables si se introducían bien. Pero hubo algo abrumador: <strong>tomar las constantes de noche</strong>.</p>
<h2>La lección</h2>
<p>La HaH cambia rutinas clínicas, roles y satisfacción laboral, no solo dispositivos. Por eso la formación tiene que ir mucho más allá de cómo usar el equipo. Otra vez la lección de 2017: el lado humano decide si la tecnología funciona.</p>
<h2>Leído en 2026</h2>
<p>Los modelos de hospital en casa han seguido creciendo mucho más allá de la COVID-19 y la monitorización remota ha madurado. El problema nocturno es un buen recordatorio para quien diseñe estos servicios: <em>un protocolo que parece razonable sobre el papel tiene que sobrevivir a las 3 de la madrugada en una casa real</em>.</p>`}
},

/* ============ 8. 2024 ACS ADHERENCE ============ */
{
 id:"cardiac-adherence-2024", date:"2027-01-13", tag:{en:"Cardiology",es:"Cardiología"}, read:5, series:8,
 title:{en:"After a heart attack, a virtual physiotherapist tripled strength-training adherence",
        es:"Tras un infarto, un fisioterapeuta virtual triplicó la adherencia al entrenamiento de fuerza"},
 lede:{en:"Our collaboration with Oulu University Hospital took VAPA from the lungs to the heart, with a striking result on resistance training.",
       es:"Nuestra colaboración con el Hospital Universitario de Oulu llevó VAPA de los pulmones al corazón, con un resultado llamativo en el entrenamiento de fuerza."},
 ref:{cite:"Saarikoski EO, Roiha ETM, Kiviniemi AM, Cerdán-De-Las-Heras J, Perkiömäki J, Kaikkonen KS, Tulppo MP. Adherence to exercise after an acute coronary syndrome: a 6-month randomized controlled trial. Front Physiol. 2024;15:1319907.",doi:"10.3389/fphys.2024.1319907"},
 body:{
 en:`<h2>The problem</h2>
<p>Guidelines recommend daily exercise after coronary artery disease, but most patients don't follow them. Could a technology used at home change that?</p>
<h2>The trial</h2>
<p>Led by our colleagues in Oulu, Finland, the trial randomised 50 patients one to three weeks after a percutaneous coronary intervention for acute coronary syndrome. One group received traditional rehabilitation (exercise prescriptions, phone calls and diaries); the other got a tablet at home with the virtual physiotherapist agent VAPA guiding training time, volume and intensity, for six months.</p>
<h2>What they found</h2>
<ul>
<li><strong>Nobody dropped out</strong> of the VAPA group; three did in the control group.</li>
<li>Adherence to <strong>resistance training was 141% vs. 50%</strong>: patients with VAPA did more than prescribed, while the control group did half.</li>
<li>Aerobic training adherence was high in both groups, with no significant difference.</li>
<li>Exercise capacity improved in both, and the VAPA group showed better <strong>cardiac vagal regulation</strong> (heart rate variability).</li>
</ul>
<h2>Why strength training?</h2>
<p>My reading: walking is easy to do on your own; strength exercises are not. You need to know what to do, how many repetitions and whether you're doing it right. That's exactly where a guide on the screen helps most.</p>
<h2>Reading it in 2026</h2>
<p>This is the paper in the series where I was a co-author rather than the lead, and I like that. It shows a tool travelling beyond its original team and disease. That's what validation should look like.</p>`,
 es:`<h2>El problema</h2>
<p>Las guías recomiendan ejercicio diario tras una enfermedad coronaria, pero la mayoría de los pacientes no las siguen. ¿Podía cambiarlo una tecnología usada en casa?</p>
<h2>El ensayo</h2>
<p>Dirigido por nuestros colegas de Oulu (Finlandia), el ensayo asignó al azar a 50 pacientes entre una y tres semanas después de una intervención coronaria percutánea por síndrome coronario agudo. Un grupo hizo rehabilitación tradicional (prescripción de ejercicio, llamadas y diarios); el otro recibió una tableta en casa con el fisioterapeuta virtual VAPA, que guiaba el tiempo, el volumen y la intensidad del entrenamiento durante seis meses.</p>
<h2>Qué encontraron</h2>
<ul>
<li><strong>Nadie abandonó</strong> el grupo VAPA; en el grupo control abandonaron tres.</li>
<li>La adherencia al <strong>entrenamiento de fuerza fue del 141% frente al 50%</strong>: los pacientes con VAPA hicieron más de lo prescrito y el grupo control, la mitad.</li>
<li>La adherencia al ejercicio aeróbico fue alta en ambos grupos, sin diferencias significativas.</li>
<li>La capacidad de ejercicio mejoró en ambos y el grupo VAPA mostró una mejor <strong>regulación vagal cardiaca</strong> (variabilidad de la frecuencia cardiaca).</li>
</ul>
<h2>¿Por qué la fuerza?</h2>
<p>Mi lectura: caminar es fácil de hacer solo; los ejercicios de fuerza no. Necesitas saber qué hacer, cuántas repeticiones y si lo estás haciendo bien. Justo ahí es donde más ayuda una guía en pantalla.</p>
<h2>Leído en 2026</h2>
<p>Es el artículo de la serie en el que fui coautor y no autor principal, y me gusta que sea así. Muestra una herramienta que viaja más allá de su equipo y su enfermedad de origen. Así es como debería ser la validación.</p>`}
},

/* ============ 9. ERUDITA ============ */
{
 id:"erudita-postmortem", date:"2027-01-20", tag:{en:"Startups & AI",es:"Startups e IA"}, read:7, series:9,
 title:{en:"Erudita.tech: what I learned closing an AI startup that cut systematic-review protocols from months to minutes",
        es:"Erudita.tech: lo que aprendí al cerrar una startup de IA que redujo los protocolos de revisiones sistemáticas de meses a minutos"},
 lede:{en:"An honest post-mortem: AI server bills, heavily funded competitors, ever-changing APIs, and an adventure I wouldn't change.",
       es:"Un análisis honesto: facturas de servidores de IA, competidores con enormes rondas de financiación, APIs que cambiaban sin parar y una aventura que no cambiaría."},
 body:{
 en:`<h2>The idea</h2>
<p>Anyone who has done a systematic review knows the pain: searching, screening thousands of abstracts, writing protocols, extracting data. It can take months. In 2023 we founded <strong>Erudita.tech</strong>, an AI platform to automate those workflows. Before writing a line of code we ran <strong>more than 80 interviews</strong> with researchers to understand where the real bottlenecks were.</p>
<h2>What we achieved</h2>
<p>For many of our clients, Erudita took the creation of systematic-review protocols <strong>from around three months to minutes</strong>. We sold many of our services, and the people we met, researchers, librarians, clinicians and students, are the part I'm proudest of. We had a real impact on their work.</p>
<h2>Why we closed</h2>
<p>A few months ago we decided to shut Erudita down. There wasn't one reason, but three that reinforced each other:</p>
<ul>
<li><strong>AI infrastructure costs.</strong> Running large AI models on servers is expensive, and costs grew with every new customer and every new feature.</li>
<li><strong>Competitors with enormous funding.</strong> While we were a bootstrapped startup paying our own way, competitors in the same space had raised very large rounds. Competing on product is possible; competing on runway is not.</li>
<li><strong>Dependence on third-party APIs.</strong> Our platform relied on sources such as PubMed whose APIs kept changing. Every change meant unplanned development work, and it was often impossible to predict how much adapting would cost.</li>
</ul>
<h2>What I'd tell other founders in health AI</h2>
<ul>
<li><strong>Model your inference costs per customer from day one</strong>, and stress-test them.</li>
<li><strong>Treat external APIs as a risk, not a given.</strong> Budget for change, build abstraction layers and, where possible, diversify sources.</li>
<li><strong>Bootstrapping buys freedom but not time.</strong> In a market where others raise big rounds, decide early whether you are building a lifestyle business, a niche tool or a venture-scale company.</li>
<li><strong>Validation still matters.</strong> The interviews, the same method I learned with patients in 2017, were what made the product useful.</li>
</ul>
<h2>Reading it in 2026</h2>
<p>AI for evidence synthesis is now a crowded, well-funded field, which in a way proves we were looking in the right direction. Erudita didn't survive as a company, but the experience was the best thing we got out of that exciting adventure, and I take it into everything I do next.</p>`,
 es:`<h2>La idea</h2>
<p>Quien haya hecho una revisión sistemática conoce el sufrimiento: buscar, cribar miles de resúmenes, redactar protocolos, extraer datos. Puede llevar meses. En 2023 fundamos <strong>Erudita.tech</strong>, una plataforma de IA para automatizar ese trabajo. Antes de escribir una línea de código hicimos <strong>más de 80 entrevistas</strong> con investigadores para entender dónde estaban los cuellos de botella reales.</p>
<h2>Lo que conseguimos</h2>
<p>Para muchos de nuestros clientes, Erudita redujo la creación de protocolos de revisiones sistemáticas <strong>de unos tres meses a minutos</strong>. Vendimos muchos de nuestros servicios, y las personas que conocimos, investigadores, bibliotecarios, clínicos y estudiantes, son de lo que más orgulloso estoy. Tuvimos un impacto real en su trabajo.</p>
<h2>Por qué cerramos</h2>
<p>Hace unos meses decidimos cerrar Erudita. No hubo una sola razón, sino tres que se reforzaban entre sí:</p>
<ul>
<li><strong>Los costes de la infraestructura de IA.</strong> Mantener grandes modelos de IA en servidores es caro, y el coste crecía con cada cliente y cada funcionalidad nueva.</li>
<li><strong>Competidores con una financiación enorme.</strong> Mientras nosotros éramos una startup en <em>bootstrapping</em> que se pagaba a sí misma, otros en el mismo sector habían levantado rondas muy grandes. Se puede competir en producto; en pista de despegue, no.</li>
<li><strong>Dependencia de APIs de terceros.</strong> Nuestra plataforma dependía de fuentes como PubMed, cuyas APIs cambiaban constantemente. Cada cambio suponía desarrollo no previsto, y a menudo era imposible predecir cuánto costaría adaptarse.</li>
</ul>
<h2>Lo que le diría a otros fundadores de IA en salud</h2>
<ul>
<li><strong>Calcula desde el primer día el coste de inferencia por cliente</strong>, y ponlo a prueba.</li>
<li><strong>Trata las APIs externas como un riesgo, no como algo garantizado.</strong> Presupuesta los cambios, construye capas de abstracción y, si puedes, diversifica las fuentes.</li>
<li><strong>El bootstrapping da libertad, pero no tiempo.</strong> En un mercado donde otros levantan grandes rondas, decide pronto si construyes un negocio de nicho, una herramienta especializada o una empresa para escalar con capital riesgo.</li>
<li><strong>La validación sigue importando.</strong> Las entrevistas, el mismo método que aprendí con pacientes en 2017, fueron lo que hizo útil el producto.</li>
</ul>
<h2>Leído en 2026</h2>
<p>La IA para síntesis de evidencia es hoy un campo concurrido y con mucha financiación, lo que de alguna manera demuestra que mirábamos en la dirección correcta. Erudita no sobrevivió como empresa, pero la experiencia fue lo mejor que sacamos de aquella aventura tan emocionante, y me la llevo a todo lo que haga a partir de ahora.</p>`}
},

/* ============ 10. LOOKING FORWARD ============ */
{
 id:"looking-forward", date:"2027-01-27", tag:{en:"Reflections",es:"Reflexiones"}, read:5, series:10,
 title:{en:"Ten years of digital rehabilitation in ten posts: what I've learned and what comes next",
        es:"Diez años de rehabilitación digital en diez artículos: lo que he aprendido y lo que viene"},
 lede:{en:"Closing the series: the patterns that repeat across every project, and why I'm still optimistic about care that reaches people at home.",
       es:"Cierro la serie: los patrones que se repiten en todos los proyectos y por qué sigo siendo optimista con la atención que llega a casa de las personas."},
 body:{
 en:`<h2>Five patterns</h2>
<ol>
<li><strong>Start with people, not technology.</strong> From the 2017 web portal to Erudita's 80 interviews, every useful thing I built began by listening.</li>
<li><strong>Hybrid beats purely digital.</strong> Patients never asked to replace their physiotherapist; they asked to reach them more easily.</li>
<li><strong>Adherence is the real outcome.</strong> 81% in COPD, 141% resistance-training adherence after a heart attack: when people keep training, the benefits keep growing.</li>
<li><strong>Publish what doesn't work.</strong> The sarcoidosis pilot taught as much as the successful trials.</li>
<li><strong>Real life is the test.</strong> Night-time vitals at home, API changes, or a 2013 video fooling age-verification cameras: systems are judged where they are used, not where they are designed.</li>
</ol>
<h2>What comes next</h2>
<p>Today I collaborate with Universidad Internacional de Valencia (VIU) on its online Master's in Neurological Physiotherapy, and I help other researchers design new research projects and secure the funding to carry them out. Where it makes sense, I hope to join those teams as consortium coordinator, researcher and partner in the business ideas that come out of them.</p>
<p>This series covered my publications. Next, I'll write about <strong>every project I've been part of</strong>: my role, the impact, the problems I ran into and how I got out of them, told plainly. I'll alternate older projects with new ones I'm working on now.</p>
<p>Thank you for reading these ten weeks. If any of these posts was useful to you, tell me on LinkedIn, or <a href="#work">book a conversation</a> if you have a project in mind.</p>`,
 es:`<h2>Cinco patrones</h2>
<ol>
<li><strong>Empezar por las personas, no por la tecnología.</strong> Del portal web de 2017 a las 80 entrevistas de Erudita, todo lo útil que he construido empezó escuchando.</li>
<li><strong>Lo híbrido gana a lo puramente digital.</strong> Los pacientes nunca pidieron sustituir a su fisioterapeuta; pidieron llegar a él más fácilmente.</li>
<li><strong>La adherencia es el verdadero resultado.</strong> Un 81% en EPOC, un 141% de adherencia a la fuerza tras un infarto: cuando la gente sigue entrenando, los beneficios siguen creciendo.</li>
<li><strong>Publicar lo que no funciona.</strong> El piloto de sarcoidosis enseñó tanto como los ensayos exitosos.</li>
<li><strong>La vida real es la prueba.</strong> Constantes de noche en casa, cambios de API o un vídeo de 2013 engañando a cámaras de verificación de edad: los sistemas se juzgan donde se usan, no donde se diseñan.</li>
</ol>
<h2>Lo que viene</h2>
<p>Hoy colaboro con la Universidad Internacional de Valencia (VIU) en su Máster online en Fisioterapia Neurológica y ayudo a otros investigadores a diseñar nuevos proyectos de investigación y a conseguir la financiación para llevarlos a cabo. Cuando tiene sentido, espero formar parte de esos equipos como coordinador de consorcios, investigador y socio de las ideas de negocio que salgan de ellos.</p>
<p>Esta serie ha repasado mis publicaciones. Lo siguiente será escribir sobre <strong>cada proyecto en el que he participado</strong>: mi papel, el impacto, los problemas que tuve y cómo salí de ellos, contado sin pelos en la lengua. Alternaré proyectos antiguos con otros nuevos en los que trabajo ahora.</p>
<p>Gracias por leer estas diez semanas. Si alguno de estos artículos te ha sido útil, cuéntamelo en LinkedIn, o <a href="#work">reserva una conversación</a> si tienes un proyecto en mente.</p>`}
}
];
