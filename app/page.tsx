import Link from "next/link"
import Image from "next/image"
import ParallaxSection from "@/components/parallax-section"

const products = [
  { name: "Pan de Masa Madre", desc: "Fermentación lenta, corteza crujiente y miga abierta.", img: "/images/product-pan.png" },
  { name: "Medialunas", desc: "Mantecosas y hojaldradas, receta de siempre.", img: "/images/product-medialunas.png" },
  { name: "Facturas", desc: "Vigilantes, cañoncitos, bolas de fraile y más.", img: "/images/product-facturas.png" },
  { name: "Tortas Artesanales", desc: "Para cada celebración, elaboradas a pedido.", img: "/images/product-tortas.png" },
]

export default function InicioPage() {
  return (
    <main>
      {/* ── HERO ── */}
      <ParallaxSection
        image="/images/bg-hero.png"
        height="h-screen"
        overlay="bg-gradient-to-b from-black/70 via-black/40 to-black/75"
      >
        <div className="text-center px-4 max-w-3xl mx-auto">
          <div className="flex justify-center mb-8">
            <Image
              src="/images/logo.jpeg"
              alt="Panadería Natividad Modelo"
              width={130}
              height={130}
              className="rounded-full ring-4 ring-amarillo/50 shadow-2xl"
            />
          </div>
          <p className="text-amarillo text-sm tracking-[0.35em] uppercase font-semibold mb-4">
            Desde 1994
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance mb-6">
            Sabores que <span className="text-amarillo">perduran</span>
          </h1>
          <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
            Panadería artesanal con más de 30 años de tradición familiar en Buenos Aires.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/productos"
              className="bg-amarillo text-black font-bold px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-white transition-colors duration-200"
            >
              Ver Productos
            </Link>
            <Link
              href="/contacto"
              className="border border-white/50 text-white font-semibold px-8 py-3.5 text-sm tracking-widest uppercase hover:border-amarillo hover:text-amarillo transition-colors duration-200"
            >
              Contactanos
            </Link>
          </div>
        </div>
      </ParallaxSection>

      {/* ── FRANJA DE VALORES ── */}
      <section className="bg-bordo py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
            {[
              { label: "Ingredientes naturales", icon: "✦" },
              { label: "Horneado fresco cada día", icon: "✦" },
              { label: "Receta familiar desde 1994", icon: "✦" },
              { label: "Reparto mayorista", icon: "✦" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 px-6 py-1">
                <span className="text-amarillo text-lg">{item.icon}</span>
                <span className="text-white text-sm font-semibold tracking-wide uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOSOTROS PREVIEW ── */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
                Nuestra Historia
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
                Tres décadas de <em>tradición artesanal</em>
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Natividad Modelo nació en 1994 como una pequeña panadería de barrio. Hoy, con múltiples sucursales y un servicio de reparto mayorista consolidado, seguimos horneando con los mismos valores de siempre: ingredientes nobles, procesos artesanales y el calor de lo hecho a mano.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed mb-8">
                Cada pan que sale de nuestros hornos lleva el cuidado de generaciones. Nuestra masa madre tiene más de 25 años de vida.
              </p>
              <Link
                href="/nosotros"
                className="inline-block border-2 border-bordo text-bordo font-bold px-7 py-3 text-sm tracking-widest uppercase hover:bg-bordo hover:text-white transition-colors duration-200"
              >
                Conocer más
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/nosotros.png"
                  alt="Artesano amasando pan"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-bordo text-white p-6 hidden sm:block">
                <p className="font-serif text-4xl font-bold text-amarillo">30+</p>
                <p className="text-xs tracking-widest uppercase mt-1">Años de tradición</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARALLAX SEPARADOR 1 ── */}
      <ParallaxSection
        image="/images/bg-wheat.png"
        height="h-64 sm:h-80"
        overlay="bg-black/55"
      >
        <div className="text-center px-4">
          <p className="font-serif text-3xl sm:text-4xl font-bold text-white italic">
            &ldquo;Del trigo al pan, con amor artesanal&rdquo;
          </p>
          <div className="h-px w-20 bg-amarillo mx-auto mt-5" />
        </div>
      </ParallaxSection>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="bg-foreground py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
              Lo que hacemos
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white text-balance">
              Nuestros Productos
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.name}
                className="group relative overflow-hidden bg-white/5 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-white text-lg font-bold mb-2">{p.name}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
                </div>
                <div className="h-0.5 w-0 bg-amarillo group-hover:w-full transition-all duration-300" />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/productos"
              className="inline-block bg-amarillo text-black font-bold px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-white transition-colors duration-200"
            >
              Ver todos los productos
            </Link>
          </div>
        </div>
      </section>

      {/* ── PARALLAX SEPARADOR 2 ── */}
      <ParallaxSection
        image="/images/bg-bread.png"
        height="h-72 sm:h-96"
        overlay="bg-bordo/60"
      >
        <div className="text-center px-4 max-w-2xl mx-auto">
          <p className="text-amarillo text-xs tracking-[0.35em] uppercase font-bold mb-4">
            Servicio Mayorista
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance mb-6">
            Proveemos a negocios, restaurantes y eventos
          </h2>
          <Link
            href="/reparto-mayorista"
            className="inline-block bg-amarillo text-black font-bold px-8 py-3 text-sm tracking-widest uppercase hover:bg-white transition-colors duration-200"
          >
            Saber más
          </Link>
        </div>
      </ParallaxSection>

      {/* ── GALERIA PREVIEW ── */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
              Galería
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground text-balance">
              Imágenes de nuestra panadería
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              "/images/galeria-1.png",
              "/images/galeria-2.png",
              "/images/galeria-3.png",
              "/images/galeria-4.png",
              "/images/galeria-5.png",
              "/images/galeria-6.png",
            ].map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden group">
                <Image
                  src={src}
                  alt={`Galería ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/galeria"
              className="inline-block border-2 border-bordo text-bordo font-bold px-8 py-3 text-sm tracking-widest uppercase hover:bg-bordo hover:text-white transition-colors duration-200"
            >
              Ver galería completa
            </Link>
          </div>
        </div>
      </section>

      {/* ── PARALLAX FINAL ── */}
      <ParallaxSection
        image="/images/bg-oven.png"
        height="h-72 sm:h-96"
        overlay="bg-black/65"
      >
        <div className="text-center px-4 max-w-2xl mx-auto">
          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance mb-8">
            Visitanos o pedí por WhatsApp
          </p>
          <Link
            href="/contacto"
            className="inline-block bg-amarillo text-black font-bold px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-white transition-colors duration-200"
          >
            Contacto
          </Link>
        </div>
      </ParallaxSection>
    </main>
  )
}
