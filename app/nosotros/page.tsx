import Image from "next/image"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const values = [
  {
    title: "Tradición",
    desc: "Nuestras recetas se transmiten de generación en generación. Cada técnica, cada tiempo de fermentación, cada amasado, preserva el saber de nuestros fundadores.",
  },
  {
    title: "Calidad",
    desc: "Seleccionamos harinas de primera, levaduras naturales y materias primas sin conservantes. Lo que entra en nuestros hornos es lo mismo que pondríamos en nuestra mesa.",
  },
  {
    title: "Artesanía",
    desc: "Nada está industrializado. Cada pieza es amasada, formada y horneada a mano por nuestros panaderos, con el tiempo y el cuidado que requiere el buen pan.",
  },
  {
    title: "Comunidad",
    desc: "Somos parte del barrio. Crecimos con él y para él. Nuestro compromiso es seguir siendo el lugar al que se vuelve cada mañana.",
  },
]

const timeline = [
  { year: "1994", text: "Fundación de Panadería Natividad Modelo. Primer local en el barrio de Flores, Buenos Aires." },
  { year: "2001", text: "Ampliación de la producción e incorporación de masa madre propia, que sigue activa hasta hoy." },
  { year: "2008", text: "Apertura de segunda sucursal. Inicio del servicio de reparto mayorista a negocios locales." },
  { year: "2015", text: "Tercera sucursal y modernización de los hornos. Incorporación de línea de tortas artesanales." },
  { year: "2024", text: "30 años de trayectoria. Cuatro sucursales, más de 40 empleados y miles de clientes fieles." },
]

export default function NosotrosPage() {
  return (
    <main>
      <PageHero
        title="Nosotros"
        subtitle="Más de 30 años horneando con pasión y tradición familiar"
        image="/images/bg-hero.png"
      />

      {/* Historia */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image
                  src="/images/nosotros.png"
                  alt="Manos artesanas amasando pan"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-bordo p-7 hidden sm:block">
                <p className="font-serif text-5xl font-bold text-amarillo leading-none">30</p>
                <p className="text-white text-xs tracking-[0.2em] uppercase mt-2">Años</p>
              </div>
            </div>
            <div>
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
                Nuestra Historia
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
                Una panadería nacida del <em>amor familiar</em>
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-5">
                Todo comenzó en 1994 cuando la familia Natividad abrió las puertas de su primera panadería en el barrio de Flores. Con un horno de barro, harinas seleccionadas y una receta heredada de la abuela, comenzaron a ganar el corazón del barrio.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed mb-5">
                Hoy somos mucho más grandes, pero no hemos cambiado lo que importa: el pan sigue siendo artesanal, los tiempos de fermentación respetan los procesos naturales y cada pieza sale del horno con el mismo cuidado de siempre.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                Nuestra masa madre lleva más de 25 años viva, alimentada día a día como parte esencial de nuestra identidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parallax separador */}
      <ParallaxSection
        image="/images/bg-wheat.png"
        height="h-64 sm:h-72"
        overlay="bg-black/60"
      >
        <div className="text-center px-4">
          <p className="font-serif text-3xl sm:text-4xl font-bold text-white italic text-balance">
            &ldquo;El pan es el alma del hogar&rdquo;
          </p>
          <div className="h-px w-20 bg-amarillo mx-auto mt-5" />
        </div>
      </ParallaxSection>

      {/* Valores */}
      <section className="bg-foreground py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
              Lo que nos define
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white text-balance">
              Nuestros Valores
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="border border-white/10 p-8 hover:border-amarillo/50 transition-colors group">
                <div className="h-px w-10 bg-amarillo mb-6 group-hover:w-full transition-all duration-500" />
                <h3 className="font-serif text-xl font-bold text-white mb-4">{v.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax separador 2 */}
      <ParallaxSection
        image="/images/bg-oven.png"
        height="h-64 sm:h-72"
        overlay="bg-bordo/55"
      >
        <div className="text-center px-4">
          <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
            Nuestra trayectoria
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-balance">
            Tres décadas de historia
          </h2>
        </div>
      </ParallaxSection>

      {/* Timeline */}
      <section className="bg-white py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
              Cronología
            </p>
            <h2 className="font-serif text-4xl font-bold text-foreground text-balance">
              Hitos de nuestra historia
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-16 top-0 bottom-0 w-px bg-border hidden sm:block" />
            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6 sm:gap-0 items-start">
                  <div className="flex-shrink-0 w-32 text-right sm:pr-10">
                    <span className="font-serif text-2xl font-bold text-bordo">{item.year}</span>
                  </div>
                  <div className="sm:pl-10 sm:border-l-0 relative">
                    <div className="absolute left-[-5px] top-2.5 w-2.5 h-2.5 rounded-full bg-amarillo ring-2 ring-amarillo/30 hidden sm:block" style={{ left: "-21px" }} />
                    <p className="text-foreground/70 text-base leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
