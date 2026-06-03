import Image from "next/image"
import Link from "next/link"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const benefits = [
  {
    title: "Entrega diaria",
    desc: "Hacemos el reparto de lunes a sábado en zonas acordadas con cada cliente. El pan llega fresco cada mañana.",
  },
  {
    title: "Precios mayoristas",
    desc: "Descuentos progresivos según volumen de compra. Cotización personalizada para cada cuenta.",
  },
  {
    title: "Amplio catálogo",
    desc: "Pan francés, viena, lactal, medialunas, facturas, empanadas, tartas y más. Todo artesanal.",
  },
  {
    title: "Flexibilidad de pedidos",
    desc: "Pedido mínimo accesible. Se puede modificar el encargo hasta las 18 hs. del día anterior.",
  },
]

const clients = [
  "Cafeterías y bares",
  "Restaurantes y parrillas",
  "Hoteles y hosterías",
  "Colegios y comedores",
  "Empresas y catering",
  "Kioscos y almacenes",
]

export default function RepartoMayoristaPage() {
  return (
    <main>
      <PageHero
        title="Reparto Mayorista"
        subtitle="Proveemos pan y productos de panadería artesanal a comercios y empresas"
        image="/images/reparto.png"
      />

      {/* Intro */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
                Servicio Mayorista
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
                Pan artesanal para tu negocio, cada mañana
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-5">
                Desde hace más de 15 años ofrecemos un servicio de reparto mayorista confiable y personalizado. Trabajamos con cafeterías, hoteles, restaurantes y comedores que valoran la calidad artesanal.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed mb-8">
                Nos adaptamos a las necesidades de cada cliente: cantidades, horarios de entrega y mix de productos. Nuestro equipo de reparto cubre distintas zonas de la Ciudad de Buenos Aires y el GBA.
              </p>
              <Link
                href="/contacto"
                className="inline-block bg-bordo text-white font-bold px-7 py-3.5 text-sm tracking-widest uppercase hover:bg-bordo-dark transition-colors duration-200"
              >
                Solicitar cotización
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/reparto.png"
                alt="Producción y reparto mayorista"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Parallax */}
      <ParallaxSection
        image="/images/bg-oven.png"
        height="h-64 sm:h-72"
        overlay="bg-black/65"
      >
        <div className="text-center px-4">
          <p className="text-amarillo text-xs tracking-[0.35em] uppercase font-bold mb-3">
            Nuestro compromiso
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-balance">
            Calidad artesanal, escala mayorista
          </h2>
        </div>
      </ParallaxSection>

      {/* Benefits */}
      <section className="bg-foreground py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
              Por qué elegirnos
            </p>
            <h2 className="font-serif text-4xl font-bold text-white text-balance">
              Ventajas del servicio mayorista
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <div key={b.title} className="relative p-8 border border-white/10 hover:border-amarillo/40 transition-colors group">
                <div className="font-serif text-6xl font-bold text-amarillo/15 absolute top-4 right-5 leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="h-px w-10 bg-amarillo mb-6" />
                <h3 className="font-serif text-xl font-bold text-white mb-3">{b.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
                Nuestros clientes
              </p>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-8 text-balance">
                Trabajamos con distintos tipos de negocios
              </h2>
              <ul className="flex flex-col gap-3">
                {clients.map((c) => (
                  <li key={c} className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-amarillo flex-shrink-0" />
                    <span className="text-foreground/70 text-base">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bordo p-10 text-white">
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-4">
                Contacto mayorista
              </p>
              <h3 className="font-serif text-2xl font-bold mb-5 text-balance">
                Pedí tu cotización sin compromiso
              </h3>
              <p className="text-white/65 text-sm leading-relaxed mb-7">
                Completá el formulario de contacto o escribinos directamente por WhatsApp. Te respondemos en menos de 24 horas con una propuesta personalizada.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/contacto"
                  className="bg-amarillo text-black font-bold px-6 py-3 text-sm tracking-widest uppercase text-center hover:bg-white transition-colors"
                >
                  Formulario de contacto
                </Link>
                <a
                  href="https://wa.me/5491145678901"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/30 text-white font-semibold px-6 py-3 text-sm tracking-widest uppercase text-center hover:border-amarillo hover:text-amarillo transition-colors"
                >
                  WhatsApp directo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
