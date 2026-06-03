import Image from "next/image"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const categories = [
  {
    name: "Panadería",
    items: [
      { name: "Pan de Masa Madre", desc: "Fermentación de 24 hs. Corteza crujiente, miga abierta y sabor profundo.", img: "/images/product-pan.png" },
      { name: "Pan de Viena", desc: "Esponjoso por dentro y dorado por fuera. Ideal para sandwiches.", img: "/images/product-pan.png" },
      { name: "Pan Francés", desc: "La clásica flauta argentina, crocante y ligerita.", img: "/images/product-pan.png" },
      { name: "Pan Integral", desc: "Con harina de trigo integral y semillas. Nutritivo y sabroso.", img: "/images/product-pan.png" },
    ],
  },
  {
    name: "Facturas y Medialunas",
    items: [
      { name: "Medialunas de Manteca", desc: "Hojaldradas, brillosas y tiernas. La reina del desayuno argentino.", img: "/images/product-medialunas.png" },
      { name: "Vigilantes", desc: "Rellenos de dulce de membrillo o batata, con azúcar glasé.", img: "/images/product-facturas.png" },
      { name: "Cañoncitos", desc: "Fritos y rellenos de crema pastelera o dulce de leche.", img: "/images/product-facturas.png" },
      { name: "Bolas de Fraile", desc: "Esponjosas y rellenas de dulce de leche, rebozadas en azúcar.", img: "/images/product-facturas.png" },
    ],
  },
  {
    name: "Tortas y Postres",
    items: [
      { name: "Torta de Cumpleaños", desc: "A pedido, con los sabores y decoración que el cliente elija.", img: "/images/product-tortas.png" },
      { name: "Rogel", desc: "Capas de masa hojaldrada con dulce de leche y merengue.", img: "/images/product-tortas.png" },
      { name: "Cheesecake", desc: "Con base de galleta y cobertura de frutos rojos.", img: "/images/product-tortas.png" },
      { name: "Alfajores Artesanales", desc: "Tres sabores: maicena, chocolate y limón con dulce de leche.", img: "/images/product-tortas.png" },
    ],
  },
  {
    name: "Salados",
    items: [
      { name: "Empanadas al Horno", desc: "Carne, jamón y queso, o verdura. Por docena o unidad.", img: "/images/product-facturas.png" },
      { name: "Pizza por Metro", desc: "Masa artesanal, mozzarella fresca y toppings a elección.", img: "/images/product-pan.png" },
      { name: "Focaccia", desc: "Con aceite de oliva, romero y sal gruesa. Recién horneada.", img: "/images/product-pan.png" },
      { name: "Tarta de Verdura", desc: "Con masa casera, espinaca, zapallito y ricota.", img: "/images/product-facturas.png" },
    ],
  },
]

export default function ProductosPage() {
  return (
    <main>
      <PageHero
        title="Productos"
        subtitle="Elaboración artesanal, ingredientes naturales, sabor de siempre"
        image="/images/bg-bread.png"
      />

      {categories.map((cat, ci) => (
        <div key={cat.name}>
          <section className={ci % 2 === 0 ? "bg-white py-20" : "bg-foreground py-20"}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-5 mb-12">
                <div className="h-px flex-1 bg-border opacity-30" />
                <h2 className={`font-serif text-3xl sm:text-4xl font-bold text-balance ${ci % 2 === 0 ? "text-foreground" : "text-white"}`}>
                  {cat.name}
                </h2>
                <div className="h-px flex-1 bg-border opacity-30" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cat.items.map((item) => (
                  <article
                    key={item.name}
                    className={`group overflow-hidden border transition-colors duration-300 ${
                      ci % 2 === 0
                        ? "border-border hover:border-bordo"
                        : "border-white/10 hover:border-amarillo/50"
                    }`}
                  >
                    <div className="aspect-square relative overflow-hidden">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className={`font-serif text-lg font-bold mb-2 ${ci % 2 === 0 ? "text-foreground" : "text-white"}`}>
                        {item.name}
                      </h3>
                      <p className={`text-sm leading-relaxed ${ci % 2 === 0 ? "text-foreground/55" : "text-white/50"}`}>
                        {item.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Parallax separador entre categorías (excepto al final) */}
          {ci < categories.length - 1 && (
            <ParallaxSection
              image={ci % 2 === 0 ? "/images/bg-wheat.png" : "/images/bg-oven.png"}
              height="h-40 sm:h-52"
              overlay="bg-black/60"
            />
          )}
        </div>
      ))}
    </main>
  )
}
