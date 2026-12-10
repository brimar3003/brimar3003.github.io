const progress=document.querySelector('.progress');
function updateProgress(){const range=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${range>0?scrollY/range*100:0}%`}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.mobile-menu');
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',document.documentElement.lang==='es'?(open?'Cerrar menú':'Abrir menú'):(open?'Close menu':'Open menu'))});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label',document.documentElement.lang==='es'?'Abrir menú':'Open menu')}));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(element=>observer.observe(element))}else{document.querySelectorAll('.reveal').forEach(element=>element.classList.add('visible'))}
const languageButtons=document.querySelectorAll('[data-lang]');
const staticTranslations = {
  'About':'Acerca de', 'Expertise':'Tecnologías', 'Work':'Proyectos', 'Experience':'Experiencia', "Let's talk":'Hablemos', 'Contact':'Contacto',
  'DEVELOPER':'DESARROLLADOR', 'OPEN TO WORK':'DISPONIBLE PARA TRABAJAR',
  'Building digital':'Creando experiencias', 'experiences.':'digitales.', 'Engineering reliable solutions.':'Desarrollando soluciones confiables.',
  'FULL STACK & MOBILE DEVELOPER':'DESARROLLADOR FULL STACK Y MÓVIL',
  'Explore my work':'Explorar mi trabajo', 'Download CV':'Descargar CV', 'SCROLL TO EXPLORE':'DESLIZA PARA EXPLORAR',
  'workspace':'espacio de trabajo', 'OVERVIEW':'RESUMEN', 'Your performance':'Tu rendimiento', 'A clear view of what matters.':'Una visión clara de lo importante.',
  'ACTIVITY':'ACTIVIDAD', 'ENGAGEMENT':'INTERACCIÓN', 'Activity overview':'Resumen de actividad', 'Monthly⌄':'Mensual⌄',
  'YOUR SPACE':'TU ESPACIO', 'Good morning,':'Buenos días,', "Here's your overview.":'Este es tu resumen.', 'TOTAL BALANCE':'SALDO TOTAL',
  '↗   Your activity is looking good':'↗   Tu actividad va bien', 'Recent activity':'Actividad reciente', 'See all':'Ver todo', '↗   Transfer':'↗   Transferencia', '◈   Payment':'◈   Pago',
  'Connected':'Experiencias', 'experiences.':'digitales.', '◈   Secure access':'◈   Acceso seguro', '◫ DATA':'◫ DATOS',
  'Thoughtful by design':'Diseñado con propósito', 'Built for real people':'Creado para las personas', 'DESIGN MEETS ENGINEERING   ✳':'DISEÑO Y DESARROLLO   ✳',
  'BUILDING WITH PURPOSE':'CREANDO CON PROPÓSITO', 'DESIGNED TO MAKE AN IMPACT':'DISEÑADO PARA GENERAR IMPACTO',
  '01 / ABOUT':'01 / ACERCA DE MÍ', '02 / EXPERTISE':'02 / TECNOLOGÍAS', '03 / SELECTED WORK':'03 / PROYECTOS DESTACADOS', '04 / EXPERIENCE':'04 / EXPERIENCIA', '05 / HOW I BUILD SOFTWARE':'05 / CÓMO CONSTRUYO SOFTWARE', '06 / EDUCATION & LANGUAGES':'06 / FORMACIÓN E IDIOMAS',
  'MOBILE':'MÓVIL', 'THE TOOLKIT':'LAS TECNOLOGÍAS', '03 / MOBILE':'03 / MÓVIL', '04 / DATA':'04 / DATOS', '05 / DEVOPS & ARCHITECTURE':'05 / DEVOPS Y ARQUITECTURA',
  'Microservices':'Microservicios', 'Unit & E2E Testing':'Pruebas unitarias y E2E', 'A SELECTION OF WORK':'UNA SELECCIÓN DE PROYECTOS',
  'BANKING / MOBILE / CONCEPT':'BANCA / MÓVIL / CONCEPTO', 'ENTERPRISE / FINANCE / CONCEPT':'EMPRESARIAL / FINANZAS / CONCEPTO', 'COMMERCE / INTEGRATION / CONCEPT':'COMERCIO / INTEGRACIÓN / CONCEPTO', 'ENTERPRISE / DOCUMENTS / CONCEPT':'EMPRESARIAL / DOCUMENTOS / CONCEPTO', 'COMMERCE / MICROSERVICES / CONCEPT':'COMERCIO / MICROSERVICIOS / CONCEPTO', 'PERSONAL / MOBILE / CONCEPT':'PERSONAL / MÓVIL / CONCEPTO',
  '01 / BANKING / MOBILE':'01 / BANCA / MÓVIL', '02 / ENTERPRISE / FINANCE':'02 / EMPRESARIAL / FINANZAS', '03 / COMMERCE / INTEGRATION':'03 / COMERCIO / INTEGRACIÓN', '04 / ENTERPRISE / DOCUMENTS':'04 / EMPRESARIAL / DOCUMENTOS', '05 / COMMERCE / MICROSERVICES':'05 / COMERCIO / MICROSERVICIOS', '06 / PERSONAL / MOBILE':'06 / PERSONAL / MÓVIL',
  'MOBILE → REST API → TRANSACTIONS':'MÓVIL → API REST → TRANSACCIONES', 'WEB → API → FINANCIAL DATA':'WEB → API → DATOS FINANCIEROS', 'COMMERCE → SERVICES → INVOICING':'COMERCIO → SERVICIOS → FACTURACIÓN', 'INTERFACE → WORKFLOW → DATA':'INTERFAZ → FLUJO DE TRABAJO → DATOS', 'WEB → GRAPHQL → MICROSERVICES':'WEB → GRAPHQL → MICROSERVICIOS', 'MOBILE APP → SERVICES → DATA':'APP MÓVIL → SERVICIOS → DATOS',
  'THE JOURNEY':'LA TRAYECTORIA', 'JUN 2026 — NOV 2026':'JUN 2026 — NOV 2026', 'DEC 2022 — DEC 2025':'DIC 2022 — DIC 2025', 'JUL 2021 — NOV 2022':'JUL 2021 — NOV 2022', 'BEFORE JUL 2021':'ANTES DE JUL 2021',
  '▤   DASHBOARD   ↔   DATA':'▤   PANEL   ↔   DATOS', '◈   COMMERCE   ↔   SERVICES':'◈   COMERCIO   ↔   SERVICIOS', 'INDEPENDENT PROJECTS':'PROYECTOS INDEPENDIENTES', '⌘   INDEPENDENT PROJECTS':'⌘   PROYECTOS INDEPENDIENTES',
  'CONNECTED BY DESIGN':'CONECTADO POR DISEÑO', '✳   Security & authentication':'✳   Seguridad y autenticación', '✳   Clean Architecture':'✳   Arquitectura limpia', '✳   Microservices':'✳   Microservicios', '✳   System integration':'✳   Integración de sistemas', '✳   Software quality':'✳   Calidad de software', '✳   Deployment automation':'✳   Automatización de despliegues', '✳   Maintainability & scalability':'✳   Mantenibilidad y escalabilidad',
  'HAVE A PROJECT IN MIND?':'¿TIENES UN PROYECTO EN MENTE?', "Let's build":'Construyamos', 'something':'algo', 'great':'grandioso', 'together':'juntos',
  'START A CONVERSATION':'INICIEMOS UNA CONVERSACIÓN', 'Your name':'Tu nombre', 'Your email':'Tu correo', 'Tell me about your project':'Cuéntame sobre tu proyecto', 'Send message':'Enviar mensaje', 'FORM PREVIEW — PLEASE GET IN TOUCH BY EMAIL.':'FORMULARIO VISUAL — CONTACTA POR CORREO.',
  '© 2026 BRYAN ERNESTO PUNINA MARQUEZ   ·   BUILT WITH INTENTION':'© 2026 BRYAN ERNESTO PUNINA MARQUEZ   ·   CREADO CON INTENCIÓN', 'BACK TO TOP ↑':'VOLVER ARRIBA ↑'
};
const normalizeText = text => text.replace(/\s+/g, ' ').trim();
const normalizedTranslations=Object.fromEntries(Object.entries(staticTranslations).map(([key,value])=>[normalizeText(key),value]));
const textNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
  const node=walker.currentNode;
  if(node.parentElement.closest('[data-en], script, style')) continue;
  const key=normalizeText(node.nodeValue);
  let translated=normalizedTranslations[key];
  const conceptual=key.match(/^CONCEPTUAL INTERFACE \/ (\d+)$/);
  if(conceptual) translated='INTERFAZ CONCEPTUAL / '+conceptual[1];
  if(translated!==undefined) textNodes.push([node,node.nodeValue,translated]);
}
const placeholders=[...document.querySelectorAll('[placeholder]')].map(el=>[el,el.placeholder,el.placeholder==='A little about your idea...'?'Cuéntame un poco sobre tu idea...':el.placeholder]);
function setLanguage(lang){
  document.documentElement.lang=lang;
  document.querySelector('#cv-download').href=`images/Bryan_Punina_${lang.toUpperCase()}.pdf`;
  document.querySelectorAll('[data-en][data-es]').forEach(el=>el.textContent=el.dataset[lang]);
  textNodes.forEach(([node,original,es])=>{const leading=original.match(/^\s*/)[0], trailing=original.match(/\s*$/)[0];node.nodeValue=lang==='es'?leading+es+trailing:original});
  placeholders.forEach(([el,en,es])=>el.placeholder=lang==='es'?es:en);
  const isOpen=menu.classList.contains('open');
  toggle.setAttribute('aria-label',lang==='es'?(isOpen?'Cerrar menú':'Abrir menú'):(isOpen?'Close menu':'Open menu'));
  document.querySelector('.language-switch').setAttribute('aria-label',lang==='es'?'Idioma':'Language');
  document.querySelector('.hero-art').setAttribute('aria-label',lang==='es'?'Ilustración conceptual de interfaces web y móviles':'Conceptual illustration of web and mobile interfaces');
  languageButtons.forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang))});
}
languageButtons.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));setLanguage('en');
const contactForm=document.querySelector('.contact-form');
contactForm.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(contactForm);
  const name=data.get('name').trim(), email=data.get('email').trim(), message=data.get('message').trim();
  if(!name || !email || !message) return;
  const subject=document.documentElement.lang==='es'?'Contacto desde el portafolio':'Portfolio contact';
  const body=`Name / Nombre: ${name}\nEmail / Correo: ${email}\n\n${message}`;
  window.location.href=`mailto:brianmarquez3003@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
const navLinks=[...document.querySelectorAll('.nav-links a')];const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);if('IntersectionObserver'in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}),{rootMargin:'-30% 0px -60% 0px'});sections.forEach(s=>navObserver.observe(s))}
