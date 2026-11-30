import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ShieldCheck, Smartphone, CreditCard, Clock3, Ruler, Layers, Bookmark, Droplets, Sprout, Gauge, Gift, Download, LockKeyhole } from "lucide-react";
import "./agricultura.css";

export const Route = createFileRoute("/")({ component: Agricultura, head: () => ({ meta: [{title:"+200 Mapas Visuales de Agricultura y Sistemas de Riego"},{name:"description",content:"Colección digital de más de 200 mapas visuales de agricultura, sistemas de riego y tecnología agrícola."}] }) });

/* Detecta los archivos WebP subidos a public, sin depender de un nombre exacto. */
const uploaded = Object.keys(import.meta.glob("/public/**/*.{webp,png,jpg,jpeg}", { eager: true, query: "?url", import: "default" })).map(path => ({ path, url: path.replace(/^\/public/, "") }));
function asset(...words: string[]) {
  const ranked = uploaded.map(a => ({ ...a, score: words.reduce((n,w)=>n+(a.path.toLowerCase().includes(w.toLowerCase())?1:0),0) })).sort((a,b)=>b.score-a.score);
  return ranked[0]?.score ? ranked[0].url : "";
}
const sampleKeys = [
 ["01","Riego por Goteo","Componentes, instalación, tipos de goteros y manejo eficiente del agua.",["01_","01-","goteo"]],
 ["02","Riego por Aspersión","Tipos de aspersores, distribución, presión y caudal.",["02_","02-","aspersion"]],
 ["03","Bombas y Sistemas Hidráulicos","Bombas, tuberías, válvulas, filtros y componentes hidráulicos.",["03_","03-","bombeo"]],
 ["04","Suelos y Manejo del Agua","Tipos de suelo, infiltración, retención y manejo de la humedad.",["04_","04-","suelo"]],
 ["05","Cultivos y Necesidades de Riego","Etapas de crecimiento y necesidades hídricas por cultivo.",["05_","05-","cultivos"]],
 ["06","Fertilización y Fertirriego","Nutrientes, fertilizantes y distribución de nutrientes mediante el riego.",["06_","06-","nutrientes"]],
 ["07","Automatización Agrícola","Sensores, controladores y tecnología aplicada al campo.",["07_","07-","automatizado"]],
 ["08","Agricultura Protegida e Hidroponía","Invernaderos, cultivo protegido y sistemas hidropónicos.",["08_","08-","hidroponico"]],
 ["09","Captación y Distribución del Agua","Reservorios, filtros, tuberías y abastecimiento de agua.",["09_","09-","captacion"]],
 ["10","Diagnóstico y Mantenimiento","Identificación de fallas, prevención y mantenimiento.",["10_","10-","diagnostico"]]
] as const;
const bonus = [
 ["01","Guía Práctica de Mantenimiento de Sistemas de Riego","Una guía complementaria para organizar revisiones, limpieza y cuidados preventivos.",["bonus_01","bonus-01","mantenimiento_riego"]],
 ["02","Manual de Cálculos Básicos para Riego Agrícola","Conceptos y ejemplos introductorios sobre caudal, presión y planificación.",["bonus_02","bonus-02","calculos_riego"]],
 ["03","Calendario de Riego y Planificación de Cultivos","Material de apoyo para organizar tareas y registrar el riego según el cultivo.",["bonus_03","bonus-03","calendario_riego"]],
 ["04","Guía de Diagnóstico y Solución de Problemas Agrícolas","Referencias visuales para reconocer señales de problemas y orientar la revisión.",["bonus_04","bonus-04","diagnostico_agricola"]]
] as const;
const faqs = [
 ["¿Qué incluye la colección?","Más de 200 mapas visuales digitales organizados en 10 categorías de agricultura, riego, suelos, fertilización y tecnología agrícola. El Plan Completo incluye además 4 bonos."],
 ["¿Los mapas están en formato digital?","Sí. El material es digital y se consulta en dispositivos compatibles. No se envían productos físicos."],
 ["¿Necesito experiencia profesional para utilizarlos?","No. El contenido está organizado para facilitar la consulta visual. Para instalaciones reales, dimensionamiento y decisiones agronómicas, consulta a un profesional calificado."],
 ["¿Cuánto tiempo tendré acceso?","El acceso a los archivos adquiridos es de por vida, conforme a las condiciones de entrega del producto."],
 ["¿Puedo consultarlos desde mi teléfono?","Sí. Podrás consultar los materiales digitales desde tu teléfono, tableta o computadora compatible."],
 ["¿Cómo recibiré mi acceso?","Después de la confirmación del pago, recibirás las instrucciones de acceso por el canal indicado en el checkout."],
 ["¿Qué diferencia hay entre los dos planes?","El Plan Básico incluye los mapas visuales. El Plan Completo incluye los mismos mapas y los 4 bonos adicionales."]
];
function Picture({src,alt,className="",eager=false}:{src:string;alt:string;className?:string;eager?:boolean}) { return src ? <img src={src} alt={alt} className={className} loading={eager?"eager":"lazy"} decoding="async" {...(eager?{fetchPriority:"high" as const}:{})}/> : <div className={"ag-placeholder "+className}><Sprout size={36}/><span>{alt}</span></div>; }
function CTA({children="QUIERO ACCEDER A LOS MAPAS",to="#planes"}:{children?:string;to?:string}) { return <a className="ag-cta" href={to}>{children}<ArrowRight size={20}/></a>; }
function SectionLabel({children}:{children:string}) {return <div className="ag-eyebrow"><span/>{children}<span/></div>}
function Agricultura(){
 const [open,setOpen]=useState<number|null>(null);
 const hero="/images/mockup_agricultura_riego.webp";
 const complete="/images/mockup_plano_completo_agricultura.webp";
 return <main className="ag-page">
  <section className="ag-hero ag-grid">
   <div className="ag-shell">
    <div className="ag-topstrip">COLECCIÓN DIGITAL DE AGRICULTURA Y RIEGO</div>
    <div className="ag-tag">+200 <span>MAPAS VISUALES</span></div>
    <h1>COMPRENDE LA <em>AGRICULTURA</em> Y LOS <em>SISTEMAS DE RIEGO</em> DE FORMA VISUAL Y PRÁCTICA</h1>
    <div className="ag-rule"/>
    <p className="ag-lead">Accede a más de <strong>200 mapas visuales</strong> organizados por temas. Explora componentes, sistemas, procesos y conceptos esenciales para consultar cuando lo necesites.</p>
    <Picture src={hero} alt="+200 Mapas Visuales de Agricultura y Sistemas de Riego" className="ag-hero-image" eager/>
    <div className="ag-ribbon">+200 MAPAS · 10 CATEGORÍAS · ACCESO DIGITAL</div>
    <p className="ag-intro">Una colección ilustrada para estudiantes, agricultores, técnicos y personas interesadas en aprender más sobre agricultura y riego.</p>
    <div className="ag-checklist">{["Más de 200 mapas visuales organizados por temas","Riego por goteo, aspersión y sistemas hidráulicos","Suelos, cultivos, fertilización e hidroponía","Consulta desde teléfono, tableta o computadora","Pago único y acceso digital de por vida"].map(t=><div key={t}><Check/>{t}</div>)}</div>
    <CTA/>
    <small className="ag-cta-note">Acceso digital · Pago único · Consulta cuando quieras</small>
   </div>
  </section>
  <section className="ag-section ag-benefits ag-inside"><div className="ag-shell">
   <SectionLabel>DESCUBRE EL MATERIAL POR DENTRO</SectionLabel>
   <h2>ASÍ SE VE TU COLECCIÓN DE <em>+200 MAPAS VISUALES</em></h2>
   <p className="ag-subtitle">Explora los temas que encontrarás en la colección: riego, sistemas hidráulicos, suelos, cultivos, fertilización y mucho más.</p>
   <img src="/images/infografico_sistemas_irrigacao.webp" alt="Vista previa de las 10 categorías de mapas visuales de agricultura y sistemas de riego" className="ag-inside-image" loading="lazy" decoding="async" />
   <CTA>QUIERO ACCEDER A LOS MAPAS</CTA>
  </div></section>
  <section className="ag-section ag-beige"><div className="ag-shell">
   <SectionLabel>APRENDE CON REFERENCIAS VISUALES</SectionLabel>
   <h2>¿POR QUÉ APRENDER AGRICULTURA CON <em>MAPAS VISUALES?</em></h2>
   <p className="ag-subtitle">Los diagramas permiten identificar componentes y relacionar conceptos de forma más clara.</p>
   <div className="ag-reasons">{[["01","MENOS CONFUSIÓN","Observa los sistemas y sus componentes en un formato organizado."],["02","UNA MEJOR COMPRENSIÓN","Relaciona procesos, equipos y aplicaciones mediante ilustraciones."],["03","UNA REFERENCIA A MANO","Consulta los mapas durante el estudio y la planificación de tus proyectos."]].map(([n,t,d])=><div className="ag-reason" key={n}><strong>{n}</strong><h3>{t}</h3><p>{d}</p></div>)}</div>
   <div className="ag-statement">SI PUEDES VISUALIZAR EL SISTEMA, ¿POR QUÉ APRENDERLO TODO SIN REFERENCIAS?</div>
  </div></section>
  <section className="ag-section ag-showcase"><div className="ag-shell">
   <SectionLabel>LO QUE RECIBIRÁS</SectionLabel><h2>DESCUBRE UNA SELECCIÓN DE LOS <em>+200 MAPAS VISUALES</em></h2><p className="ag-subtitle">10 categorías para explorar diferentes áreas de la agricultura y el riego.</p>
   <div className="ag-marquee-group" aria-label="Vista previa de las diez categorías">
    {[sampleKeys.slice(0,5),sampleKeys.slice(5,10)].map((items,rowIndex)=><div className={"ag-marquee ag-marquee-"+rowIndex} key={rowIndex}>
     <div className="ag-marquee-track">
      {[...items,...items].map(([n,title,desc],i)=><article className="ag-marquee-card" key={n+"-"+i} aria-hidden={i>=items.length ? true : undefined}>
       <img src={"/images/"+({"01":"01_riego_por_goteo.webp","02":"02_riego_por_aspersion.webp","03":"03_estacion_de_bombeo.webp","04":"04_tipos_de_suelo.webp","05":"05_desarrollo_de_cultivos.webp","06":"06_nutrientes_esenciales.webp","07":"07_sistema_riego_automatizado.webp","08":"08_sistema_hidroponico_nft.webp","09":"09_captacion_almacenamiento_agua.webp","10":"10_diagnostico_fallas_riego.webp"} as Record<string,string>)[n]} alt={title} loading="lazy" decoding="async"/>
       <div className="ag-marquee-info"><h3>{title.toUpperCase()}</h3><p>{desc}</p></div>
      </article>)}
     </div>
    </div>)}
   </div>
  </div></section>
  <section className="ag-dark ag-grid"><div className="ag-shell">
   <SectionLabel>LA DIFERENCIA</SectionLabel><h2>MUCHO MÁS QUE UNA GALERÍA DE IMÁGENES</h2><p>Una colección de recursos visuales organizados para aprender, repasar y consultar.</p>
   {[["01","TEMAS ORGANIZADOS","Cada categoría agrupa mapas relacionados con un área específica."],["02","ILUSTRACIONES Y DIAGRAMAS","Observa componentes, relaciones y procesos con apoyo visual."],["03","MATERIAL DE CONSULTA","Guarda los mapas para revisarlos cuando los necesites."]].map(([n,t,d])=><div className="ag-darkcard" key={n}><small>{n}</small><h3>{t}</h3><p>{d}</p></div>)}
   <h2 className="ag-darkending">DEL MAPA A LA COMPRENSIÓN.</h2>
  </div></section>
  <section className="ag-section ag-beige"><div className="ag-shell"><div className="ag-question">
   <SectionLabel>UNA PREGUNTA FRECUENTE</SectionLabel><h2>«¿NECESITO SER INGENIERO AGRÓNOMO PARA UTILIZARLOS?»</h2><h3>NO.</h3><p>La colección está organizada para facilitar la comprensión visual, incluso si estás empezando a estudiar estos temas.</p><div className="ag-caution">Los mapas son material educativo y de referencia. Para instalaciones, cálculos técnicos o decisiones que afecten cultivos y equipos, solicita orientación profesional.</div>
  </div></div></section>
  <section className="ag-section ag-bonus"><div className="ag-shell">
   <SectionLabel>BONOS EXCLUSIVOS</SectionLabel><h2>4 BONOS EXCLUSIVOS</h2><p className="ag-subtitle">Incluidos en el Plan Completo.</p>
   {bonus.map(([n,title,desc,keys])=><article className="ag-bonuscard" key={n}><div className="ag-bonusimage"><Picture src={"/images/bonus_"+n+({"01":"_mantenimiento_riego.webp","02":"_calculos_riego.webp","03":"_calendario_riego.webp","04":"_diagnostico_agricola.webp"} as Record<string,string>)[n]} alt={title}/></div><div className="ag-bonustext"><h3>{title.toUpperCase()}</h3><p>{desc}</p></div></article>)}
  </div></section>
  <section className="ag-section ag-beige"><div className="ag-shell">
   <SectionLabel>ENTREGA</SectionLabel><h2>¿CÓMO RECIBIR LOS MAPAS?</h2>
   {[["1","ELIGE TU PLAN","Selecciona la opción que prefieras y completa tu compra."],["2","RECIBE TU ACCESO","Después de confirmar el pago, recibirás las instrucciones de acceso."],["3","CONSULTA CUANDO QUIERAS","Accede a tu colección digital desde un dispositivo compatible."]].map(([n,t,d])=><div className="ag-step" key={n}><b>{n}</b><div><h3>{t}</h3><p>{d}</p></div></div>)}
   <CTA/>
  </div></section>
  <section id="planes" className="ag-pricing ag-grid"><div className="ag-shell">
   <div className="ag-special">★ ELIGE TU PLAN ★</div><SectionLabel>ACCESO DIGITAL</SectionLabel><h2>TUS MAPAS VISUALES SIEMPRE A MANO</h2>
   <article className="ag-plan"><div className="ag-planhead"><small>COLECCIÓN DE MAPAS</small><h3>PLAN BÁSICO</h3><p>Más de 200 mapas visuales organizados en 10 categorías.</p></div><div className="ag-planbody"><div className="ag-planchecks">{["Más de 200 mapas visuales","10 categorías temáticas","Acceso digital","Pago único","Acceso de por vida"].map(x=><div key={x}><Check/>{x}</div>)}</div><div className="ag-price"><strong>US$ 8,90</strong><span>Pago único</span></div><a className="ag-cta" href="https://pay.hotmart.com/R108635307X?off=x90jmfjk&checkoutMode=10">QUIERO EL PLAN BÁSICO <ArrowRight size={18}/></a><small className="ag-cta-note">Pago único · Acceso digital · Compra segura</small></div></article>
   <article className="ag-plan ag-featured"><div className="ag-featured-label">★ MÁS RECOMENDADO ★</div><div className="ag-planhead"><small>COLECCIÓN + BONOS</small><h3>PLAN COMPLETO</h3><p>Más de 200 mapas visuales y 4 bonos exclusivos para ampliar tu material de consulta.</p></div><div className="ag-planbody"><div className="ag-planchecks">{["Todo lo incluido en el Plan Básico","Riego por goteo y aspersión","Bombas y sistemas hidráulicos","Suelos y manejo del agua","Cultivos y necesidades de riego","Fertilización y fertirriego","Automatización e hidroponía","Acceso digital de por vida"].map(x=><div key={x}><Check/>{x}</div>)}</div><div className="ag-bonuschecks"><h4>🎁 + 4 BONOS EXCLUSIVOS</h4>{bonus.map(([n,t])=><div key={n}><Check/>{t}</div>)}</div><Picture src={complete} alt="Plan Completo con cuatro bonos" className="ag-complete-mockup"/><div className="ag-price ag-goldprice"><strong>US$ 14,90</strong><span>Pago único</span></div><a className="ag-cta" href="https://pay.hotmart.com/R108635307X?off=wllkjsv7&checkoutMode=10">QUIERO EL PLAN COMPLETO <ArrowRight size={18}/></a><small className="ag-cta-note">Pago único · Acceso digital · Compra segura</small></div></article>

  </div></section>
  <section className="ag-section ag-beige"><div className="ag-shell"><SectionLabel>CONFIANZA</SectionLabel><h2>COMPRA CON TRANQUILIDAD</h2>
   {[[LockKeyhole,"PAGO SEGURO","El pago se realiza mediante la plataforma de checkout."],[Smartphone,"ACCESO DIGITAL","Consulta tu colección desde teléfono, tableta o computadora."],[CreditCard,"PAGO ÚNICO","Sin suscripción mensual para seguir consultando el material adquirido."]].map(([Icon,t,d]:any)=><div className="ag-benefit" key={t}><div className="ag-icon"><Icon/></div><div><h3>{t}</h3><p>{d}</p></div></div>)}
  </div></section>
  <section className="ag-section ag-faq"><div className="ag-shell"><SectionLabel>FAQ</SectionLabel><h2>PREGUNTAS FRECUENTES</h2><p className="ag-subtitle">Respuestas sobre tu colección digital.</p>
   {faqs.map(([q,a],i)=><div className="ag-faqitem" key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{String(q).toUpperCase()}<ChevronDown className={open===i?"ag-rotated":""}/></button>{open===i&&<p>{a}</p>}</div>)}
  </div></section>
  <footer className="ag-footer"><p>© 2026 +200 Mapas Visuales de Agricultura y Sistemas de Riego.</p><p>Material educativo digital · Todos los derechos reservados</p></footer>
 </main>;
}
