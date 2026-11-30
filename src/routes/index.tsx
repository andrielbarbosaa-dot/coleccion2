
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

      {/* PRIMERA SECCIÓN */}

      <section className="ag-hero ag-grid">
        <div className="ag-shell">

          <div className="ag-topstrip">
            ATLAS VISUAL DE AGRICULTURA Y RIEGO
          </div>

          <div className="ag-tag">
            +200 <span>MAPAS VISUALES</span>
          </div>

          <h1>
            <em>+200 MAPAS VISUALES</em> PARA ENTENDER
            LA AGRICULTURA Y LOS SISTEMAS DE RIEGO SIN COMPLICARTE CON MANUALES TÉCNICOS
          </h1>

          <div className="ag-rule" />

          <p className="ag-lead">
            Identifica componentes, comprende procesos y
            consulta conceptos esenciales del campo con más de{" "}
            <strong>200 mapas visuales ilustrados</strong>.
          </p>

          <Picture
            src={hero}
            alt="+200 Mapas Visuales de Agricultura y Sistemas de Riego"
            className="ag-hero-image"
            eager
          />

          <div className="ag-ribbon">
            +200 MAPAS · 10 CATEGORÍAS · ACCESO DE POR VIDA
          </div>

          <p className="ag-intro">
            Un atlas visual de consulta, diseñado para
            estudiantes, agricultores y técnicos que quieren
            comprender mejor la agricultura y el riego.
          </p>

          <div className="ag-checklist">
            {[
              "Identifica bombas, válvulas, filtros y sistemas de riego.",
              "Comprende la relación entre el suelo, el agua y los cultivos.",
              "Repasa conceptos agrícolas con diagramas ilustrados.",
              "Consulta tu biblioteca desde el celular, tableta o computadora.",
              "Paga una sola vez, sin mensualidades."
            ].map(t => (
              <div key={t}>
                <Check />
                {t}
              </div>
            ))}
          </div>

          <CTA />

          <small className="ag-cta-note">
            Desde US$ 8,90 · Pago único · Sin mensualidades
          </small>

        </div>
      </section>

      {/* DEMOSTRACIÓN DEL PRODUCTO */}

      <section className="ag-section ag-benefits ag-inside">
        <div className="ag-shell">

          <SectionLabel>
            MIRA LO QUE ENCONTRARÁS DENTRO
          </SectionLabel>

          <h2>
            MIRA LOS MAPAS REALES QUE FORMAN
            <em> TU ATLAS AGRÍCOLA</em>
          </h2>

          <p className="ag-subtitle">
            Explora ejemplos de la colección: diagramas de riego, suelos, equipos y cultivos. Amplía los mapas de la siguiente sección para observarlos con detalle.
          </p>

          <img
            src="/images/infografico_sistemas_irrigacao.webp"
            alt="Vista previa de las 10 categorías de mapas visuales de agricultura y riego"
            className="ag-inside-image"
            loading="lazy"
            decoding="async"
          />

          <CTA>QUIERO ACCEDER A LA COLECCIÓN</CTA>

        </div>
      </section>

      {/* BENEFICIOS DEL APRENDIZAJE VISUAL */}

      <section className="ag-section ag-beige">
        <div className="ag-shell">

          <SectionLabel>
            MENOS TEXTO, MÁS COMPRENSIÓN
          </SectionLabel>

          <h2>
            NO TIENES QUE MEMORIZARLO TODO CUANDO
            PUEDES <em>VISUALIZARLO</em>
          </h2>

          <p className="ag-subtitle">
            Comprender un sistema agrícola puede ser mucho
            más sencillo cuando tienes una referencia que
            te permite observar sus partes y conexiones.
          </p>

          <div className="ag-reasons">
            {[
              [
                "01",
                "IDENTIFICA CADA COMPONENTE",
                "Reconoce bombas, válvulas, filtros, sensores y otros equipos mediante diagramas organizados."
              ],
              [
                "02",
                "CONECTA LOS CONCEPTOS",
                "Comprende cómo se relacionan el agua, el suelo, los nutrientes y los sistemas de producción agrícola."
              ],
              [
                "03",
                "CONSULTA SIN PERDER TIEMPO",
                "Encuentra rápidamente el tema que necesitas repasar sin recorrer largos capítulos de teoría."
              ],
              ["04", "ENTIENDE EL RECORRIDO DEL AGUA", "Visualiza cómo se conectan la captación, el bombeo, la filtración y la distribución del agua."],
              ["05", "RECONOCE POSIBLES PROBLEMAS", "Relaciona señales de fallas de riego con los componentes que conviene revisar junto a un profesional."],
              ["06", "ESTUDIA CON MAYOR CLARIDAD", "Utiliza diagramas para complementar tus apuntes y explicar conceptos agrícolas con referencias visuales."]
            ].map(([n, t, d]) => (
              <div className="ag-reason" key={n}>
                <strong>{n}</strong>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>

          <div className="ag-statement">
            MENOS TIEMPO BUSCANDO INFORMACIÓN.
            MÁS CLARIDAD AL CONSULTARLA.
          </div>

        </div>
      </section>

      {/* CATEGORÍAS Y MAPAS */}

      <section className="ag-section ag-showcase">
        <div className="ag-shell">

          <SectionLabel>
            TODO LO QUE ENCONTRARÁS
          </SectionLabel>

          <h2>
            EXPLORA 10 ÁREAS ESENCIALES DE TU{" "}
            <em>ATLAS VISUAL</em>
          </h2>

          <p className="ag-subtitle">
            Estos son 10 ejemplos de los mapas de la colección. Toca cualquier imagen para verla en grande y explorar sus componentes con más claridad.
          </p>

          <div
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
          <p className="ag-preview-hint">Haz clic en un mapa para verlo ampliado.</p>
          <CTA>QUIERO LOS +200 MAPAS COMPLETOS</CTA>
        </div>
      </section>

      {/* DIFERENCIACIÓN */}

      <section className="ag-dark ag-grid">
        <div className="ag-shell">

          <SectionLabel>
            TU BIBLIOTECA DE CONSULTA AGRÍCOLA
          </SectionLabel>

          <h2>
            NO SON SOLO IMÁGENES.
            SON REFERENCIAS PARA COMPRENDER EL CAMPO.
          </h2>

          <p>
            Una colección que reúne conceptos, componentes
            y procesos agrícolas en un formato visual para
            facilitar el estudio y la consulta.
          </p>

          {[
            [
              "01",
              "SI ESTÁS ESTUDIANDO",
              "Complementa tus apuntes, repasa conceptos y visualiza los sistemas que encuentras durante tu formación."
            ],
            [
              "02",
              "SI TRABAJAS EN EL CAMPO",
              "Familiarízate con equipos, componentes y procesos relacionados con la agricultura y los sistemas de riego."
            ],
            [
              "03",
              "SI ERES TÉCNICO AGRÍCOLA",
              "Utiliza la colección como material educativo de apoyo para repasar conceptos y explicar procesos visualmente."
            ]
          ].map(([n, t, d]) => (
            <div className="ag-darkcard" key={n}>
              <small>{n}</small>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}

          <h2 className="ag-darkending">
            APRENDE. REPASA. CONSULTA.
          </h2>

        </div>
      </section>

      {/* OBJECIÓN PRINCIPAL */}

      <section className="ag-section ag-beige">
        <div className="ag-shell">
          <div className="ag-question">

            <SectionLabel>
              INCLUSO SI ESTÁS EMPEZANDO
            </SectionLabel>

            <h2>
              «¿NECESITO SER INGENIERO AGRÓNOMO
              PARA UTILIZAR LOS MAPAS?»
            </h2>

            <h3>¡NO!</h3>

            <p>
              No necesitas dominar todos los términos
              técnicos para comenzar. Puedes explorar los
              mapas según tus intereses, familiarizarte con
              los componentes y regresar a cada tema cuando
              necesites repasarlo.
            </p>

            <div className="ag-caution">
              Los mapas son material educativo y de
              referencia. Para instalaciones, cálculos
              técnicos o decisiones que afecten cultivos
              y equipos, solicita orientación profesional.
            </div>

          </div>
        </div>
      </section>

      {/* BONOS */}

      <section className="ag-section ag-bonus">
        <div className="ag-shell">

          <SectionLabel>
            EXCLUSIVO DEL PLAN COMPLETO
          </SectionLabel>

          <h2>
            LLÉVATE TAMBIÉN 4 BONOS PRÁCTICOS
          </h2>

          <p className="ag-subtitle">
            Complementa tus mapas visuales con cuatro
            herramientas de apoyo para organizar tareas,
            consultar cálculos básicos, repasar conceptos
            de mantenimiento y reconocer posibles problemas.
          </p>

          <p className="ag-bonus-value">Por solo US$ 6 más, el Plan Completo reúne los 200+ mapas y estas cuatro guías complementarias.</p>
          {bonus.map(([n, title, desc]) => (
            <article className="ag-bonuscard" key={n}>

              <div className="ag-bonusimage">
                <Picture
                  src={
                    "/images/bonus_" +
                    n +
                    ({
                      "01": "_mantenimiento_riego.webp",
                      "02": "_calculos_riego.webp",
                      "03": "_calendario_riego.webp",
                      "04": "_diagnostico_agricola.webp"
                    } as Record<string, string>)[n]
                  }
                  alt={title}
                />
              </div>

              <div className="ag-bonustext">
                <h3>{title.toUpperCase()}</h3>
                <p>{desc}</p>
              </div>

            </article>
          ))}

        </div>
      </section>

      {/* ENTREGA DIGITAL */}

      <section className="ag-section ag-beige">
        <div className="ag-shell">

          <SectionLabel>
            COMIENZA EN 3 SENCILLOS PASOS
          </SectionLabel>

          <h2>
            TU COLECCIÓN DIGITAL, SIN ENVÍOS
            NI MENSUALIDADES
          </h2>

          {[
            [
              "1",
              "ELIGE TU COLECCIÓN",
              "Selecciona el Plan Básico o el Plan Completo y realiza un único pago."
            ],
            [
              "2",
              "RECIBE LAS INSTRUCCIONES DE ACCESO",
              "Una vez confirmado el pago, recibirás las instrucciones para acceder a tus materiales digitales."
            ],
            [
              "3",
              "APRENDE A TU RITMO",
              "Explora las categorías y consulta tus mapas desde un dispositivo compatible cuando los necesites."
            ]
          ].map(([n, t, d]) => (
            <div className="ag-step" key={n}>
              <b>{n}</b>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </div>
          ))}

          <CTA>QUIERO ELEGIR MI PLAN</CTA>

        </div>
      </section>

      {/* PLANOS Y PRECIOS */}

      <section id="planes" className="ag-pricing ag-grid">
        <div className="ag-shell">

          <div className="ag-special">
            ★ ELIGE TU PLAN ★
          </div>

          <SectionLabel>
            UNA SOLA COMPRA
          </SectionLabel>

          <h2>
            TODA TU BIBLIOTECA AGRÍCOLA
            CON UN ÚNICO PAGO
          </h2>

          <p className="ag-plan-intro">Ambos planes incluyen los +200 mapas visuales. Elige el Básico para obtener el atlas o el Completo para añadir las 4 guías prácticas por solo US$ 6 adicionales.</p>

          <div className="ag-compare">
            <table>
              <caption>COMPARA LOS DOS PLANES</caption>
              <thead><tr><th scope="col">Incluye</th><th scope="col">Básico</th><th scope="col">Completo</th></tr></thead>
              <tbody>
                {["+200 mapas visuales", "10 categorías", "Acceso de por vida", "Pago único", "4 bonos prácticos"].map((item, i) => (
                  <tr key={item}><th scope="row">{item}</th><td>{i === 4 ? "No" : "✓"}</td><td>✓</td></tr>
                ))}
                <tr><th scope="row">Precio</th><td>US$ 8,90</td><td>US$ 14,90</td></tr>
              </tbody>
            </table>
            <p>Por US$ 6 más, añade los cuatro bonos a tu atlas.</p>
          </div>

          {/* PLAN BÁSICO */}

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

          {/* PLAN COMPLETO */}

          <article className="ag-plan ag-featured">

            <div className="ag-featured-label">
              ★ COLECCIÓN + 4 BONOS POR US$ 6 MÁS ★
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
                    {t}
                  </div>
                ))}

              </div>

              <Picture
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

        </div>
      </section>

      {/* SEGURIDAD Y CONFIANZA */}

      <section className="ag-section ag-beige">
        <div className="ag-shell">

          <SectionLabel>
            COMPRA CON CONFIANZA
          </SectionLabel>

          <h2>
            PAGA UNA VEZ. CONSULTA A TU RITMO.
          </h2>

          {[
            [
              LockKeyhole,
              "PAGO A TRAVÉS DE HOTMART",
              "El proceso de pago se realiza mediante la plataforma de checkout de Hotmart."
            ],
            [
              Smartphone,
              "TU BIBLIOTECA EN FORMATO DIGITAL",
              "Consulta los materiales desde tu celular, tableta o computadora compatible, sin esperar envíos físicos."
            ],
            [
              CreditCard,
              "SIN COBROS MENSUALES",
              "Realiza un único pago para acceder a los materiales adquiridos conforme a las condiciones de entrega."
            ]
          ].map(([Icon, t, d]: any) => (
            <div className="ag-benefit" key={t}>

              <div className="ag-icon">
                <Icon />
              </div>

              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>

            </div>
          ))}

        </div>
      </section>

      <section className="ag-section ag-beige">
        <div className="ag-shell">
          <div className="ag-question">
            <SectionLabel>COMPRA CON TRANQUILIDAD</SectionLabel>
            <LockKeyhole size={48} aria-hidden="true" />
            <h2>7 DÍAS DE GARANTÍA</h2>
            <p>Explora tu colección con tranquilidad. Si el material no cumple tus expectativas, puedes solicitar el reembolso a través de Hotmart dentro de los 7 días posteriores a tu compra.</p>
            <CTA>QUIERO ACCEDER SIN RIESGO</CTA>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section className="ag-section ag-faq">
        <div className="ag-shell">

          <SectionLabel>
            RESUELVE TUS DUDAS
          </SectionLabel>

          <h2>PREGUNTAS FRECUENTES</h2>

          <p className="ag-subtitle">
            Todo lo que necesitas saber antes de acceder
            a tu colección digital.
          </p>

          {faqs.map(([q, a], i) => (
            <div className="ag-faqitem" key={q}>

              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {String(q).toUpperCase()}

                <ChevronDown
                  className={open === i ? "ag-rotated" : ""}
                />

              </button>

              {open === i && <p>{a}</p>}

            </div>
          ))}

        </div>
      </section>

      <section className="ag-section ag-dark ag-grid ag-final">
        <div className="ag-shell">
          <SectionLabel>TU PRÓXIMO PASO</SectionLabel>
          <h2>COMPRENDE EL CAMPO CON UNA REFERENCIA VISUAL SIEMPRE A MANO</h2>
          <p>Explora más de 200 mapas, repasa los conceptos que necesitas y construye tu biblioteca agrícola digital con un solo pago.</p>
          <CTA>QUIERO ELEGIR MI PLAN</CTA>
          <small className="ag-cta-note">Desde US$ 8,90 · Acceso digital · Sin mensualidades</small>
        </div>
      </section>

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
