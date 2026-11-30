
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Smartphone,
  CreditCard,
  Sprout,
  LockKeyhole
} from "lucide-react";
import "./agricultura.css";

export const Route = createFileRoute("/")({
  component: Agricultura,
  head: () => ({
    meta: [
      {
        title: "+200 Mapas Visuales de Agricultura y Riego | Atlas Digital"
      },
      {
        name: "description",
        content: "Comprende la agricultura y los sistemas de riego con más de 200 mapas visuales. Identifica componentes, repasa conceptos y consulta 10 categorías desde tu celular. Pago único."
      }
    ]
  })
});

const sampleKeys = [
  [
    "01",
    "Riego por Goteo",
    "Identifica goteros, filtros, tuberías y los componentes que intervienen en la distribución del agua.",
    ["01_", "01-", "goteo"]
  ],
  [
    "02",
    "Riego por Aspersión",
    "Comprende los tipos de aspersores y la relación entre presión, caudal y distribución del agua.",
    ["02_", "02-", "aspersion"]
  ],
  [
    "03",
    "Bombas y Sistemas Hidráulicos",
    "Reconoce bombas, válvulas, filtros y conexiones para entender cómo circula el agua por el sistema.",
    ["03_", "03-", "bombeo"]
  ],
  [
    "04",
    "Suelos y Manejo del Agua",
    "Visualiza cómo los diferentes tipos de suelo influyen en la infiltración y la retención de humedad.",
    ["04_", "04-", "suelo"]
  ],
  [
    "05",
    "Cultivos y Necesidades de Riego",
    "Comprende las etapas de desarrollo de los cultivos y su relación con las necesidades de agua.",
    ["05_", "05-", "cultivos"]
  ],
  [
    "06",
    "Fertilización y Fertirriego",
    "Identifica nutrientes esenciales y comprende cómo se distribuyen mediante los sistemas de riego.",
    ["06_", "06-", "nutrientes"]
  ],
  [
    "07",
    "Automatización Agrícola",
    "Descubre cómo se relacionan sensores, controladores y tecnologías de automatización en el campo.",
    ["07_", "07-", "automatizado"]
  ],
  [
    "08",
    "Agricultura Protegida e Hidroponía",
    "Explora visualmente los invernaderos, los cultivos protegidos y el funcionamiento de sistemas hidropónicos.",
    ["08_", "08-", "hidroponico"]
  ],
  [
    "09",
    "Captación y Distribución del Agua",
    "Comprende el recorrido del agua desde su captación y almacenamiento hasta su distribución.",
    ["09_", "09-", "captacion"]
  ],
  [
    "10",
    "Diagnóstico y Mantenimiento",
    "Reconoce señales de posibles fallas y familiarízate con los conceptos de revisión y mantenimiento preventivo.",
    ["10_", "10-", "diagnostico"]
  ]
] as const;

const bonus = [
  [
    "01",
    "Guía Práctica de Mantenimiento de Sistemas de Riego",
    "Organiza las revisiones, la limpieza y los cuidados preventivos de los componentes de un sistema de riego con una guía complementaria de consulta.",
    ["bonus_01", "bonus-01", "mantenimiento_riego"]
  ],
  [
    "02",
    "Manual de Cálculos Básicos para Riego Agrícola",
    "Familiarízate con conceptos de caudal, presión y planificación mediante explicaciones y ejemplos introductorios de cálculos agrícolas.",
    ["bonus_02", "bonus-02", "calculos_riego"]
  ],
  [
    "03",
    "Calendario de Riego y Planificación de Cultivos",
    "Organiza las actividades agrícolas, registra el riego y lleva un mejor seguimiento de las tareas relacionadas con tus cultivos.",
    ["bonus_03", "bonus-03", "calendario_riego"]
  ],
  [
    "04",
    "Guía de Diagnóstico y Solución de Problemas Agrícolas",
    "Reconoce señales de posibles problemas y consulta referencias visuales para orientar la revisión de cultivos y sistemas agrícolas.",
    ["bonus_04", "bonus-04", "diagnostico_agricola"]
  ]
] as const;

const faqs = [
  [
    "¿Qué recibiré exactamente con mi compra?",
    "Recibirás una colección digital de más de 200 mapas visuales organizados en 10 categorías de agricultura, sistemas de riego, suelos, cultivos, fertilización y tecnología agrícola. Si eliges el Plan Completo, también recibirás los 4 bonos complementarios."
  ],
  [
    "¿Es un producto físico o digital?",
    "Es un producto completamente digital. Podrás consultar el contenido desde tus dispositivos compatibles, sin necesidad de recibir un envío físico."
  ],
  [
    "¿Puedo utilizar los mapas si estoy empezando?",
    "Sí. La colección está organizada para facilitar la comprensión visual, tanto para principiantes como para estudiantes, agricultores y técnicos que buscan material de referencia. Para instalaciones, dimensionamiento o decisiones agronómicas, consulta a un profesional calificado."
  ],
  [
    "¿Tendré que pagar una mensualidad?",
    "No. Realizas un único pago y obtienes acceso de por vida a los materiales adquiridos, conforme a las condiciones de entrega del producto."
  ],
  [
    "¿Puedo consultar los mapas desde mi celular?",
    "Sí. Puedes consultar la colección desde un celular, una tableta o una computadora compatible. Así tendrás una referencia visual disponible cuando necesites repasar un concepto."
  ],
  [
    "¿Cómo recibiré el material después de pagar?",
    "Una vez confirmado el pago, recibirás las instrucciones para acceder a la colección por el canal indicado durante el proceso de compra."
  ],
  [
    "¿Cuál es la diferencia entre el Plan Básico y el Plan Completo?",
    "El Plan Básico incluye los más de 200 mapas visuales distribuidos en 10 categorías. Por solo US$ 6 adicionales, el Plan Completo incluye toda la colección y los 4 bonos de mantenimiento, cálculos básicos, planificación y diagnóstico agrícola."
  ],
  ["¿En qué formato recibiré los mapas?", "La colección se entrega en formato digital PDF, compatible con lectores de PDF."],
  ["¿Puedo imprimir los mapas?", "Puedes imprimir las páginas del PDF para tu consulta personal, según las condiciones de uso del material."],
  ["¿Qué métodos de pago puedo utilizar?", "Hotmart muestra los métodos de pago disponibles para tu país durante el proceso de compra."],
  ["¿Dónde puedo consultar las condiciones de reembolso?", "Tienes 7 días de garantía desde la compra. Si el material no cumple tus expectativas, puedes solicitar el reembolso a través de Hotmart dentro de ese plazo."],
  [
    "¿Los mapas sustituyen un curso o una asesoría profesional?",
    "No. Son recursos educativos y de consulta visual diseñados para complementar tu aprendizaje. No sustituyen la formación especializada ni las recomendaciones de un profesional para proyectos agrícolas reales."
  ]
];

function Picture({
  src,
  alt,
  className = "",
  eager = false
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return src ? (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
    />
  ) : (
    <div className={"ag-placeholder " + className}>
      <Sprout size={36} />
      <span>{alt}</span>
    </div>
  );
}

function CTA({
  children = "QUIERO MIS +200 MAPAS VISUALES",
  to = "#planes"
}: {
  children?: string;
  to?: string;
}) {
  return (
    <a className="ag-cta" href={to}>
      {children}
      <ArrowRight size={20} />
    </a>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="ag-eyebrow">
      <span />
      {children}
      <span />
    </div>
  );
}

function Agricultura() {
  const [open, setOpen] = useState<number | null>(null);
  const [preview, setPreview] = useState<{src: string; title: string} | null>(null);

  useEffect(() => {
    if (!preview) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setPreview(null); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [preview]);

  const hero = "/images/mockup_agricultura_riego.webp";
  const complete = "/images/mockup_plano_completo_agricultura.webp";

  return (
    <main className="ag-page">

      <section className="ag-hero ag-grid"><div className="ag-shell">
<div className="ag-topstrip">⚠️ PARA QUIENES ESTÁN CANSADOS DE ADIVINAR EN EL CAMPO</div>
<h1>Deja de perder tiempo (y dinero) sin entender tu sistema de riego. <em>+200 mapas visuales</em> te muestran cada pieza, cada proceso y cada conexión… en segundos.</h1>
<p className="ag-lead">Bombas, válvulas, filtros, goteo, aspersión, suelos, fertirriego, automatización. Todo en diagramas ilustrados que entiendes de un vistazo, sin perderte en manuales técnicos complicados.</p>
<Picture src={hero} alt="Atlas visual de agricultura y riego" className="ag-hero-image" eager />
<div className="ag-ribbon">✔ Pago único · ✔ Acceso de por vida · ✔ Sin mensualidades · ✔ 7 días de garantía</div>
<p className="ag-intro">↓ Mira los mapas reales que encontrarás dentro</p></div></section>
<section className="ag-section ag-showcase"><div className="ag-shell"><h2>Mira los mapas reales que forman tu atlas agrícola</h2><p className="ag-subtitle">Esto no es teoría ni relleno. Son diagramas ilustrados de riego, suelos, equipos y cultivos. Toca cualquier mapa para verlo en grande y descubrir cada componente.</p>          <div
            className="ag-marquee-group"
            aria-label="Vista previa de las diez categorías"
          >
            {[
              sampleKeys.slice(0, 5),
              sampleKeys.slice(5, 10)
            ].map((items, rowIndex) => (

              <div
                className={"ag-marquee ag-marquee-" + rowIndex}
                key={rowIndex}
              >

                <div className="ag-marquee-track">

                  {[...items, ...items].map(
                    ([n, title, desc], i) => (

                      <article
                        className="ag-marquee-card"
                        key={n + "-" + i}
                        aria-hidden={
                          i >= items.length ? true : undefined
                        }
                      >

                        <img
                          onClick={() => setPreview({ src: "/images/" + ({"10":"10_diagnostico_fallas_riego.webp","01":"01_riego_por_goteo.webp","02":"02_riego_por_aspersion.webp","03":"03_estacion_de_bombeo.webp","04":"04_tipos_de_suelo.webp","05":"05_desarrollo_de_cultivos.webp","06":"06_nutrientes_esenciales.webp","07":"07_sistema_riego_automatizado.webp","08":"08_sistema_hidroponico_nft.webp","09":"09_captacion_almacenamiento_agua.webp"} as Record<string,string>)[n], title })}
                          role="button"
                          tabIndex={i >= items.length ? -1 : 0}
                          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          title={"Ampliar mapa: " + title}
                          src={
                            "/images/" +
                            ({
                              "01": "01_riego_por_goteo.webp",
                              "02": "02_riego_por_aspersion.webp",
                              "03": "03_estacion_de_bombeo.webp",
                              "04": "04_tipos_de_suelo.webp",
                              "05": "05_desarrollo_de_cultivos.webp",
                              "06": "06_nutrientes_esenciales.webp",
                              "07": "07_sistema_riego_automatizado.webp",
                              "08": "08_sistema_hidroponico_nft.webp",
                              "09": "09_captacion_almacenamiento_agua.webp",
                              "10": "10_diagnostico_fallas_riego.webp"
                            } as Record<string, string>)[n]
                          }
                          alt={title}
                          loading="lazy"
                          decoding="async"
                        />

                        <div className="ag-marquee-info">
                          <h3>{title.toUpperCase()}</h3>
                          <p>{desc}</p>
                        </div>

                      </article>
                    )
                  )}

                </div>
              </div>
            ))}
          </div>
<p className="ag-preview-hint">Haz clic en un mapa para verlo ampliado.</p></div></section>
<section className="ag-section ag-beige"><div className="ag-shell"><h2>¿Te suena familiar?</h2><div className="ag-reasons">{["Abres un manual técnico y a la tercera página ya estás perdido.","Ves una válvula, un filtro o un controlador y no sabes qué hace ni dónde va.","Un sistema falla y no sabes por dónde empezar a revisar.","Estudias agricultura, pero tus apuntes no te muestran cómo se ve el sistema de verdad.","Pagas por una explicación que podrías haber entendido en 30 segundos con un buen diagrama."].map(t=><div className="ag-reason" key={t}>{t}</div>)}</div><p><strong>La verdad incómoda:</strong> en el campo, no entender un sistema sale caro. Se pierde tiempo, se pierde agua y se toman malas decisiones.</p><p className="ag-intro">Y casi siempre el problema no eres tú. Es que te enseñaron con <strong>texto</strong>, cuando el riego se entiende <strong>viendo</strong>.</p><p>Hay una forma más simple de aprenderlo 👇</p></div></section>
<section className="ag-section"><div className="ag-shell"><h2>Atlas Visual de Agricultura y Riego: +200 mapas para entenderlo todo sin complicarte</h2><p>No es un curso largo. No es un libro pesado. Es tu <strong>biblioteca visual de consulta</strong>: abres, buscas el tema, lo ves, lo entiendes y sigues con tu día.</p><div className="ag-statement">Menos texto. Más comprensión. No tienes que memorizarlo todo cuando puedes visualizarlo.</div><Picture src="/images/infografico_sistemas_irrigacao.webp" alt="10 categorías" className="ag-inside-image"/><h2>10 categorías completas:</h2><div className="ag-checklist">{sampleKeys.map(([n,t,d])=><div key={n}><Check/><span><strong>{t}:</strong> {d}</span></div>)}</div><p>Mira qué cambia cuando lo ves con claridad 👇</p></div></section>
<section className="ag-section ag-beige"><div className="ag-shell"><h2>Antes → Después</h2><div className="ag-compare"><table><thead><tr><th>Antes</th><th>Después</th></tr></thead><tbody>{[["Memorizar términos técnicos","Reconocer cada componente con solo verlo"],["Perder horas buscando en manuales","Encontrar el tema en segundos"],["No entender el recorrido del agua","Ver captación → bombeo → filtración → distribución"],["Dudar ante una falla","Saber qué componentes conviene revisar con un profesional"],["Estudiar solo con apuntes","Reforzar cada concepto con referencias visuales"]].map(([x,y])=><tr key={x}><td>{x}</td><td>{y}</td></tr>)}</tbody></table></div><p><strong>Y lo mejor: lo llevas en el celular.</strong> En la parcela, en el aula, en el taller o en la camioneta.</p><p className="ag-intro">¿Es para ti? Descúbrelo 👇</p></div></section>
<section className="ag-dark ag-grid"><div className="ag-shell"><h2>¿PARA QUIÉN ES?</h2>{[["🎓 Si estás estudiando","Complementa tus apuntes, repasa conceptos antes de cada examen y visualiza los sistemas que verás en tu formación."],["🚜 Si trabajas en el campo","Familiarízate con los equipos, componentes y procesos con los que trabajas todos los días."],["🛠️ Si eres técnico agrícola","Úsalo como material de apoyo para repasar conceptos y explicar procesos de forma visual."]].map(([t,d])=><div className="ag-darkcard" key={t}><h3>{t}</h3><p>{d}</p></div>)}<h2>¿Necesito ser ingeniero agrónomo?</h2><p><strong>¡No!</strong> No necesitas dominar los términos técnicos para empezar. Explora por tema, familiarízate con los componentes y vuelve a cada mapa cuando lo necesites.</p><p>Estos son los planes 👇</p></div></section>
<section id="planes" className="ag-pricing ag-grid"><div className="ag-shell"><div className="ag-special">★ ELIGE TU PLAN · UNA SOLA COMPRA ★</div><h2>Toda tu biblioteca agrícola con un único pago. Sin mensualidades.</h2><p className="ag-plan-intro">Ambos planes incluyen los +200 mapas visuales. Elige el Básico para tener el atlas, o el Completo para añadir 4 guías prácticas por solo <strong>US$ 6 más</strong>.</p>
<article className="ag-plan ag-featured">

            <div className="ag-featured-label">
              🔥 PLAN COMPLETO · RECOMENDADO
            </div>

            <div className="ag-planhead">

              <small>
                COLECCIÓN COMPLETA + 4 BONOS
              </small>

              <h3>PLAN COMPLETO</h3>

              <p>
                Por solo US$ 6 adicionales, recibe toda
                la colección y los 4 bonos complementarios.
              </p>

            </div>

            <div className="ag-planbody">

              <div className="ag-planchecks">
                {[
                  "Todo lo incluido en el Plan Básico",
                  "+200 mapas visuales ilustrados",
                  "Las 10 categorías completas",
                  "Riego por goteo y aspersión",
                  "Bombas, suelos y sistemas hidráulicos",
                  "Cultivos, fertilización y fertirriego",
                  "Automatización e hidroponía",
                  "Acceso digital de por vida"
                ].map(x => (
                  <div key={x}>
                    <Check />
                    {x}
                  </div>
                ))}
              </div>

              <div className="ag-bonuschecks">

                <h4>🎁 INCLUYE 4 BONOS EXCLUSIVOS</h4>

                {bonus.map(([n, t]) => (
                  <div key={n}>
                    <Check />
                    <span>{t}<br/><small>{bonus.find(b => b[0] === n)?.[2]}</small></span>
                  </div>
                ))}

              </div>

              <p className="ag-plan-intro">Por solo US$ 6 más, pasas de tener mapas a tener un sistema completo: aprender + calcular + planificar + mantener + diagnosticar.</p><Picture
                src={complete}
                alt="+200 mapas visuales y 4 bonos del Plan Completo"
                className="ag-complete-mockup"
              />

              <div className="ag-price ag-goldprice">
                <strong>US$ 14,90</strong>
                <span>Pago único · Colección + 4 bonos</span>
              </div>

              <a
                className="ag-cta"
                href="https://pay.hotmart.com/R108635307X?off=wllkjsv7&checkoutMode=10"
              >
                QUIERO LOS MAPAS + 4 BONOS
                <ArrowRight size={18} />
              </a>

              <small className="ag-cta-note">
                Sin mensualidades · Acceso digital · Pago por Hotmart
              </small>

            </div>
          </article>
<article className="ag-plan">

            <div className="ag-planhead">

              <small>COLECCIÓN DE MAPAS</small>

              <h3>PLAN BÁSICO</h3>

              <p>
                Ideal para quienes desean comenzar con
                la colección de mapas visuales.
              </p>

            </div>

            <div className="ag-planbody">

              <div className="ag-planchecks">
                {[
                  "+200 mapas visuales ilustrados",
                  "10 categorías de agricultura y riego",
                  "Referencia visual para estudiar y consultar",
                  "Acceso desde dispositivos compatibles",
                  "Pago único y acceso de por vida"
                ].map(x => (
                  <div key={x}>
                    <Check />
                    {x}
                  </div>
                ))}
              </div>

              <div className="ag-price">
                <strong>US$ 8,90</strong>
                <span>Pago único · Sin mensualidades</span>
              </div>

              <a
                className="ag-cta"
                href="https://pay.hotmart.com/R108635307X?off=x90jmfjk&checkoutMode=10"
              >
                QUIERO MIS +200 MAPAS
                <ArrowRight size={18} />
              </a>

              <small className="ag-cta-note">
                Pago único · Acceso digital · Pago por Hotmart
              </small>

            </div>
          </article>


<div className="ag-compare"><table><caption>Compara los dos planes</caption><thead><tr><th>Incluye</th><th>Básico</th><th>Completo</th></tr></thead><tbody>{["+200 mapas visuales","10 categorías","Acceso de por vida","Pago único","4 bonos prácticos"].map((t,i)=><tr key={t}><th>{t}</th><td>{i===4?"✗":"✓"}</td><td>✓</td></tr>)}<tr><th>Precio</th><td>US$ 8,90</td><td>US$ 14,90</td></tr></tbody></table><p>Por US$ 6 más, añade los cuatro bonos a tu atlas.</p></div>
<h2>¿Cuánto vale entender tu sistema?</h2><p>¿Cuánto cuesta una hora de asesoría técnica? ¿Un error de mantenimiento? ¿Un manual impreso?</p><p className="ag-plan-intro">Aquí tienes más de 200 referencias visuales para consultar siempre que quieras, <strong>desde US$ 8,90, una sola vez. Para siempre.</strong> Sin mensualidades. Sin renovaciones. Sin sorpresas.</p></div></section>
<section className="ag-section ag-beige"><div className="ag-shell"><h2>COMPRA CON CONFIANZA</h2>{[[LockKeyhole,"Pago a través de Hotmart","El proceso se realiza en su plataforma de checkout."],[Smartphone,"Tu biblioteca en formato digital","Consulta los materiales desde tu celular, tableta o computadora, sin esperar envíos."],[CreditCard,"Sin cobros mensuales","Un único pago para acceder a lo que adquieres."]].map(([Icon,t,d]:any)=><div className="ag-benefit" key={t}><div className="ag-icon"><Icon/></div><div><h3>{t}</h3><p>{d}</p></div></div>)}<div className="ag-question"><h2>🛡️ 7 DÍAS DE GARANTÍA. TODO EL RIESGO ES NUESTRO.</h2><p>Entra, explora los mapas, revisa las categorías y consulta los bonos de tu plan. Si en 7 días sientes que no es para ti, solicitas el reembolso a través de Hotmart y listo.</p><p className="ag-intro"><strong>Tú no arriesgas nada. Arriesgas más si sigues sin entender tu sistema.</strong></p><CTA>QUIERO ACCEDER SIN RIESGO</CTA></div></div></section>
<section className="ag-section ag-faq"><div className="ag-shell"><h2>PREGUNTAS FRECUENTES</h2>{faqs.map(([q,a],i)=><div className="ag-faqitem" key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{q}<ChevronDown className={open===i?"ag-rotated":""}/></button>{open===i&&<p>{a}</p>}</div>)}</div></section>
<section className="ag-section ag-dark ag-grid ag-final"><div className="ag-shell"><h2>Cada día sin entender tu sistema es un día de dudas, improvisación y tiempo perdido.</h2><p>Explora más de 200 mapas, repasa lo que necesitas y construye tu biblioteca agrícola digital con <strong>un solo pago</strong>.</p><CTA to="https://pay.hotmart.com/R108635307X?off=wllkjsv7&checkoutMode=10">QUIERO LOS MAPAS + 4 BONOS: US$ 14,90</CTA><CTA to="https://pay.hotmart.com/R108635307X?off=x90jmfjk&checkoutMode=10">Solo los mapas: US$ 8,90</CTA><small className="ag-cta-note">Pago único · Acceso de por vida · 7 días de garantía · Pago seguro por Hotmart</small><p><strong>P.D.:</strong> El Plan Completo cuesta solo US$ 6 más y añade 4 herramientas prácticas. Si vas a comprar, que sea con todo lo que necesitas desde el primer día.</p><p><strong>P.P.D.:</strong> Tienes 7 días para probarlo. Si no te sirve, solicitas el reembolso. La única forma de perder aquí es no entrar.</p></div></section>
      <footer className="ag-footer">

        <p>
          © 2026 +200 Mapas Visuales de Agricultura
          y Sistemas de Riego.
        </p>

        <p>
          Material educativo digital · Todos los derechos reservados
        </p>

      </footer>

      {preview && (
        <div className="ag-lightbox" role="dialog" aria-modal="true" aria-label={"Vista ampliada: " + preview.title} onClick={() => setPreview(null)}>
          <button type="button" className="ag-lightbox-close" onClick={() => setPreview(null)} aria-label="Cerrar imagen">×</button>
          <img src={preview.src} alt={preview.title} onClick={e => e.stopPropagation()} />
          <p>{preview.title}</p>
        </div>
      )}
    </main>
  );
}
