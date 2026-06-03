import Image from "next/image"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const photos = [
  { src: "/images/galeria-1.png", caption: "Pan de masa madre - miga abierta", size: "tall" },
  { src: "/images/galeria-2.png", caption: "Medialunas recién horneadas", size: "normal" },
  { src: "/images/galeria-3.png", caption: "Torta artesanal de cumpleaños", size: "normal" },
  { src: "/images/galeria-4.png", caption: "Empanadas al horno de barro", size: "wide" },
  { src: "/images/galeria-5.png", caption: "Pan dulce artesanal", size: "normal" },
  { src: "/images/galeria-6.png", caption: "Estantes de nuestra panadería", size: "tall" },
  { src: "/images/productos.png", caption: "Exhibición diaria de productos", size: "wide" },
  { src: "/images/nosotros.png", caption: "El arte de amasar a mano", size: "normal" },
  { src: "/images/carta.png", caption: "Desayunos y meriendas", size: "normal" },
]

export default function GaleriaPage() {
  return (
    <main>
      <PageHero
        title="Galería"
        subtitle="Imágenes de nuestros productos, procesos y locales"
        image="/images/bg-bread.png"
      />

      {/* Intro text */}
      <section className="bg-black py-14">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="h-px w-12 bg-amarillo mx-auto mb-6" />
          <p className="text-white/60 text-base leading-relaxed">
            Cada imagen refleja el cuidado y la pasión que ponemos en cada producto. Desde el amasado hasta el horneado, todo es artesanal.
          </p>
          <div className="h-px w-12 bg-amarillo mx-auto mt-6" />
        </div>
      </section>

      {/* Masonry-style grid */}
      <section className="bg-black pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {photos.map((photo, i) => (
              <div
                key={i}
                className="relative overflow-hidden group break-inside-avoid"
              >
                <div
                  className={`relative overflow-hidden ${
                    photo.size === "tall" ? "aspect-[3/4]" : photo.size === "wide" ? "aspect-[16/9]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-bordo/0 group-hover:bg-bordo/60 transition-colors duration-300 flex items-end">
                    <p className="text-white text-sm font-medium px-5 py-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax separador */}
      <ParallaxSection
        image="/images/bg-wheat.png"
        height="h-56 sm:h-72"
        overlay="bg-black/60"
      >
        <div className="text-center px-4 max-w-xl mx-auto">
          <p className="font-serif text-3xl sm:text-4xl font-bold text-white italic text-balance">
            &ldquo;Cada pan es una obra de arte efímera&rdquo;
          </p>
          <div className="h-px w-20 bg-amarillo mx-auto mt-5" />
        </div>
      </ParallaxSection>

      {/* Instagram CTA */}
      <section className="bg-foreground py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
            Seguinos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-5 text-balance">
            Mirá nuestro día a día en Instagram
          </h2>
          <p className="text-white/50 text-base leading-relaxed mb-8">
            Compartimos el proceso, las novedades y los productos de cada jornada en nuestras redes sociales.
          </p>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-amarillo text-black font-bold px-8 py-3 text-sm tracking-widest uppercase hover:bg-white transition-colors"
          >
            @panaderianatividad
          </a>
        </div>
      </section>
    </main>
  )
}
