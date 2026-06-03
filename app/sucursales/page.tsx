import Image from "next/image"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const branches = [
  {
    id: 1,
    name: "Sucursal Flores",
    address: "Av. Rivadavia 6543, Flores",
    city: "Ciudad de Buenos Aires",
    phone: "+54 11 4567-8901",
    hours: [
      { days: "Lunes a Viernes", time: "6:00 – 20:00" },
      { days: "Sábados", time: "6:00 – 14:00" },
      { days: "Domingos", time: "7:00 – 13:00" },
    ],
    note: "Casa central y local fundacional desde 1994.",
    img: "/images/sucursales.png",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 2,
    name: "Sucursal Caballito",
    address: "Av. Pedro Goyena 1234, Caballito",
    city: "Ciudad de Buenos Aires",
    phone: "+54 11 4567-8902",
    hours: [
      { days: "Lunes a Viernes", time: "6:00 – 20:00" },
      { days: "Sábados", time: "6:00 – 14:00" },
      { days: "Domingos", time: "Cerrado" },
    ],
    note: "Abierta desde 2008. Especializada en catering para empresas.",
    img: "/images/sucursales.png",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 3,
    name: "Sucursal Liniers",
    address: "Av. Rivadavia 11200, Liniers",
    city: "Ciudad de Buenos Aires",
    phone: "+54 11 4567-8903",
    hours: [
      { days: "Lunes a Viernes", time: "6:00 – 19:00" },
      { days: "Sábados", time: "7:00 – 13:00" },
      { days: "Domingos", time: "Cerrado" },
    ],
    note: "Local de barrio con amplio estacionamiento.",
    img: "/images/sucursales.png",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 4,
    name: "Sucursal Villa del Parque",
    address: "Cuenca 2500, Villa del Parque",
    city: "Ciudad de Buenos Aires",
    phone: "+54 11 4567-8904",
    hours: [
      { days: "Lunes a Viernes", time: "6:00 – 20:00" },
      { days: "Sábados", time: "6:00 – 14:00" },
      { days: "Domingos", time: "7:00 – 12:00" },
    ],
    note: "La apertura más reciente, inaugurada en 2022.",
    img: "/images/sucursales.png",
    mapUrl: "https://maps.google.com",
  },
]

export default function SucursalesPage() {
  return (
    <main>
      <PageHero
        title="Sucursales"
        subtitle="Cuatro locales en la Ciudad de Buenos Aires"
        image="/images/sucursales.png"
      />

      {/* Intro */}
      <section className="bg-black py-14">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="h-px w-12 bg-amarillo mx-auto mb-6" />
          <p className="text-white/60 text-base leading-relaxed">
            Estamos presentes en cuatro barrios de la Ciudad de Buenos Aires. Encontrá el local más cercano y disfrutá de nuestros productos frescos cada día.
          </p>
          <div className="h-px w-12 bg-amarillo mx-auto mt-6" />
        </div>
      </section>

      {/* Branches */}
      {branches.map((branch, i) => (
        <div key={branch.id}>
          <section className={i % 2 === 0 ? "bg-white py-20" : "bg-foreground py-20"}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>
                <div className={`relative aspect-[16/10] overflow-hidden ${i % 2 !== 0 ? "lg:col-start-2" : ""}`}>
                  <Image
                    src={branch.img}
                    alt={branch.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-bordo text-white text-xs font-bold tracking-widest uppercase px-4 py-2">
                    Sucursal {branch.id}
                  </div>
                </div>
                <div className={i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-2">
                    {branch.city}
                  </p>
                  <h2 className={`font-serif text-3xl sm:text-4xl font-bold mb-2 text-balance ${i % 2 === 0 ? "text-foreground" : "text-white"}`}>
                    {branch.name}
                  </h2>
                  <p className={`text-lg mb-6 ${i % 2 === 0 ? "text-foreground/60" : "text-white/60"}`}>
                    {branch.address}
                  </p>

                  {branch.note && (
                    <p className={`text-sm italic mb-6 border-l-2 border-amarillo pl-4 ${i % 2 === 0 ? "text-foreground/50" : "text-white/50"}`}>
                      {branch.note}
                    </p>
                  )}

                  <div className="mb-6">
                    <h4 className={`text-xs tracking-[0.2em] uppercase font-bold mb-3 ${i % 2 === 0 ? "text-foreground/40" : "text-white/40"}`}>
                      Horarios
                    </h4>
                    <div className="flex flex-col gap-2">
                      {branch.hours.map((h) => (
                        <div key={h.days} className="flex justify-between items-center gap-4">
                          <span className={`text-sm ${i % 2 === 0 ? "text-foreground/60" : "text-white/60"}`}>{h.days}</span>
                          <span className={`text-sm font-semibold ${h.time === "Cerrado" ? "text-foreground/30" : i % 2 === 0 ? "text-foreground" : "text-white"}`}>
                            {h.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`tel:${branch.phone}`}
                      className={`text-sm font-semibold tracking-wide px-5 py-2.5 border transition-colors text-center ${
                        i % 2 === 0
                          ? "border-bordo text-bordo hover:bg-bordo hover:text-white"
                          : "border-amarillo text-amarillo hover:bg-amarillo hover:text-black"
                      }`}
                    >
                      {branch.phone}
                    </a>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-amarillo text-black text-sm font-bold tracking-widest uppercase px-5 py-2.5 text-center hover:bg-white transition-colors"
                    >
                      Ver en mapa
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {i < branches.length - 1 && (
            <ParallaxSection
              image={i % 2 === 0 ? "/images/bg-oven.png" : "/images/bg-wheat.png"}
              height="h-32 sm:h-44"
              overlay="bg-black/60"
            />
          )}
        </div>
      ))}

      {/* Bottom parallax */}
      <ParallaxSection
        image="/images/bg-bread.png"
        height="h-64 sm:h-80"
        overlay="bg-bordo/60"
      >
        <div className="text-center px-4 max-w-xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-balance mb-6">
            Pedí por WhatsApp y retirá en el local más cercano
          </h2>
          <a
            href="https://wa.me/5491145678901"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-amarillo text-black font-bold px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-white transition-colors"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </ParallaxSection>
    </main>
  )
}
