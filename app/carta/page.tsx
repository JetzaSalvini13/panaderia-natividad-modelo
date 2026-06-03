import Image from "next/image"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const menuSections = [
  {
    title: "Desayunos y Meriendas",
    icon: "☕",
    items: [
      { name: "Medialuna + Café con Leche", price: "$1.800", desc: "Dos medialunas de manteca recién salidas del horno." },
      { name: "Tostadas con Manteca y Mermelada", price: "$1.500", desc: "Pan de miga artesanal, manteca francesa y mermelada casera." },
      { name: "Desayuno Completo", price: "$2.800", desc: "Jugo, café o té, 2 medialunas, tostadas y fruta de estación." },
      { name: "Facturas (por unidad)", price: "$650", desc: "A elección: vigilante, cañoncito, bola de fraile o palmerita." },
    ],
  },
  {
    title: "Sandwiches Artesanales",
    icon: "🥪",
    items: [
      { name: "Sandwich de Miga Triple", price: "$2.200", desc: "Jamón, queso, tomate y lechuga en pan artesanal." },
      { name: "Tostado Especial", price: "$2.500", desc: "Jamón cocido, mozzarella y albahaca en pan de campo." },
      { name: "Sandwich Veggie", price: "$2.400", desc: "Hummus, rúcula, queso de cabra y tomates secos." },
      { name: "Club Sandwich", price: "$2.800", desc: "Tres pisos con pollo, panceta, lechuga y tomate." },
    ],
  },
  {
    title: "Tartas y Salados",
    icon: "🥧",
    items: [
      { name: "Porción de Tarta", price: "$1.900", desc: "Verdura, jamón y queso, o cebolla y queso. Según disponibilidad." },
      { name: "Empanadas (por unidad)", price: "$950", desc: "Carne, pollo o verdura. Horneadas al horno de barro." },
      { name: "Focaccia (porción)", price: "$1.600", desc: "Con aceite de oliva, romero y sal gruesa." },
      { name: "Pizza Individual", price: "$3.200", desc: "Masa artesanal con mozzarella fresca y salsa casera." },
    ],
  },
  {
    title: "Tortas y Postres",
    icon: "🎂",
    items: [
      { name: "Porción de Torta del Día", price: "$2.100", desc: "Varía según la producción de la jornada." },
      { name: "Alfajor Artesanal", price: "$1.200", desc: "Maicena, chocolate negro o limón, con dulce de leche." },
      { name: "Medialunas Rellenas (x2)", price: "$1.800", desc: "Rellenas con dulce de leche y crema." },
      { name: "Cheesecake (porción)", price: "$2.400", desc: "Con coulis de frutos rojos." },
    ],
  },
  {
    title: "Bebidas",
    icon: "🥤",
    items: [
      { name: "Café Americano", price: "$1.100", desc: "" },
      { name: "Café con Leche / Cortado", price: "$1.300", desc: "" },
      { name: "Té / Mate Cocido", price: "$950", desc: "Con o sin leche." },
      { name: "Jugo Natural", price: "$1.400", desc: "Naranja, pomelo o limón exprimido." },
    ],
  },
]

export default function CartaPage() {
  return (
    <main>
      <PageHero
        title="Carta"
        subtitle="Nuestros sabores disponibles para consumir en el local o llevar"
        image="/images/carta.png"
      />

      {/* Intro */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
            Atención al público
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-5 text-balance">
            Lunes a Viernes de 6:00 a 20:00 hs.
          </h2>
          <p className="text-foreground/55 text-base leading-relaxed">
            Todos nuestros productos son elaborados diariamente. Los precios pueden variar según temporada y disponibilidad. Consultar por pedidos especiales o catering.
          </p>
        </div>
      </section>

      {menuSections.map((section, i) => (
        <div key={section.title}>
          {i > 0 && i % 2 === 0 && (
            <ParallaxSection
              image="/images/bg-wheat.png"
              height="h-32 sm:h-44"
              overlay="bg-black/65"
            />
          )}
          <section className={i % 2 === 0 ? "bg-foreground py-16" : "bg-white py-16"}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px w-10 bg-amarillo" />
                <h2 className={`font-serif text-2xl sm:text-3xl font-bold ${i % 2 === 0 ? "text-white" : "text-foreground"}`}>
                  {section.title}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {section.items.map((item, j) => (
                  <div
                    key={item.name}
                    className={`py-5 px-6 flex justify-between items-start gap-4 border-b ${
                      i % 2 === 0 ? "border-white/10" : "border-border"
                    } ${j % 2 !== 0 ? (i % 2 === 0 ? "sm:border-l sm:border-white/10" : "sm:border-l sm:border-border") : ""}`}
                  >
                    <div className="flex-1">
                      <h3 className={`font-semibold text-base mb-1 ${i % 2 === 0 ? "text-white" : "text-foreground"}`}>
                        {item.name}
                      </h3>
                      {item.desc && (
                        <p className={`text-sm leading-relaxed ${i % 2 === 0 ? "text-white/45" : "text-foreground/50"}`}>
                          {item.desc}
                        </p>
                      )}
                    </div>
                    <span className="flex-shrink-0 font-bold text-amarillo text-base">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      ))}

      {/* Parallax final */}
      <ParallaxSection
        image="/images/bg-bread.png"
        height="h-56 sm:h-72"
        overlay="bg-bordo/60"
      >
        <div className="text-center px-4 max-w-xl mx-auto">
          <p className="font-serif text-2xl sm:text-3xl font-bold text-white text-balance mb-3">
            Pedidos especiales y catering
          </p>
          <p className="text-white/70 text-sm mb-6">
            Consultanos por WhatsApp o en cualquiera de nuestros locales.
          </p>
          <a
            href="https://wa.me/5491145678901"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-amarillo text-black font-bold px-7 py-3 text-sm tracking-widest uppercase hover:bg-white transition-colors"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </ParallaxSection>
    </main>
  )
}
