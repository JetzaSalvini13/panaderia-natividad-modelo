"use client"

import { useState } from "react"
import PageHero from "@/components/page-hero"
import ParallaxSection from "@/components/parallax-section"

const contactItems = [
  {
    label: "Teléfono",
    value: "+54 11 4567-8901",
    href: "tel:+5491145678901",
  },
  {
    label: "WhatsApp",
    value: "+54 11 4567-8901",
    href: "https://wa.me/5491145678901",
  },
  {
    label: "Email",
    value: "info@panaderianatividad.com",
    href: "mailto:info@panaderianatividad.com",
  },
  {
    label: "Casa Central",
    value: "Av. Rivadavia 6543, Flores, CABA",
    href: "https://maps.google.com",
  },
]

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: "", email: "", asunto: "", mensaje: "" })
  const [sent, setSent] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <PageHero
        title="Contacto"
        subtitle="Consultanos por productos, pedidos mayoristas o cualquier duda"
        image="/images/bg-oven.png"
      />

      {/* Contact cards */}
      <section className="bg-black py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group bg-black hover:bg-bordo transition-colors duration-300 p-8 flex flex-col gap-3"
              >
                <span className="text-amarillo text-xs tracking-[0.2em] uppercase font-bold">
                  {item.label}
                </span>
                <span className="text-white text-sm leading-snug group-hover:text-white">
                  {item.value}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Hours */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
                Escribinos
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-8 text-balance">
                Formulario de contacto
              </h2>

              {sent ? (
                <div className="border-l-4 border-amarillo bg-amarillo/10 p-8">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                    Mensaje enviado
                  </h3>
                  <p className="text-foreground/60 text-base leading-relaxed">
                    Gracias por contactarnos. Te responderemos a la brevedad.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="nombre" className="text-xs font-bold tracking-widest uppercase text-foreground/50">
                        Nombre completo
                      </label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        required
                        value={form.nombre}
                        onChange={handleChange}
                        className="bg-transparent border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-bordo transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-bold tracking-widest uppercase text-foreground/50">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="bg-transparent border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-bordo transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="asunto" className="text-xs font-bold tracking-widest uppercase text-foreground/50">
                      Asunto
                    </label>
                    <select
                      id="asunto"
                      name="asunto"
                      required
                      value={form.asunto}
                      onChange={handleChange}
                      className="bg-transparent border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-bordo transition-colors"
                    >
                      <option value="">Seleccionar asunto</option>
                      <option value="consulta-general">Consulta general</option>
                      <option value="pedido-especial">Pedido especial / Tortas</option>
                      <option value="reparto-mayorista">Reparto mayorista</option>
                      <option value="catering">Catering y eventos</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="mensaje" className="text-xs font-bold tracking-widest uppercase text-foreground/50">
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      required
                      rows={5}
                      value={form.mensaje}
                      onChange={handleChange}
                      className="bg-transparent border border-border px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-bordo transition-colors resize-none"
                      placeholder="Contanos tu consulta..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-bordo text-white font-bold px-8 py-3.5 text-sm tracking-widest uppercase hover:bg-bordo-dark transition-colors duration-200 self-start"
                  >
                    Enviar mensaje
                  </button>
                </form>
              )}
            </div>

            {/* Hours and info */}
            <div>
              <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-3">
                Horarios de atención
              </p>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-8">
                Horarios generales
              </h2>
              <div className="flex flex-col gap-0 border border-border">
                {[
                  { days: "Lunes a Viernes", time: "6:00 – 20:00" },
                  { days: "Sábados", time: "6:00 – 14:00" },
                  { days: "Domingos y Feriados", time: "7:00 – 13:00" },
                ].map((h, i) => (
                  <div
                    key={h.days}
                    className={`flex justify-between items-center px-6 py-5 ${i < 2 ? "border-b border-border" : ""}`}
                  >
                    <span className="text-foreground/65 text-sm">{h.days}</span>
                    <span className="font-semibold text-foreground text-sm">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 bg-foreground p-8">
                <p className="text-amarillo text-xs tracking-[0.3em] uppercase font-bold mb-4">
                  Respuesta rápida
                </p>
                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  Para consultas urgentes o pedidos de último momento, escribinos directamente por WhatsApp. Respondemos en horario de atención.
                </p>
                <a
                  href="https://wa.me/5491145678901"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-amarillo text-black font-bold px-6 py-3 text-sm tracking-widest uppercase hover:bg-white transition-colors"
                >
                  Abrir WhatsApp
                </a>
              </div>

              <div className="mt-6 flex gap-4">
                {["Instagram", "Facebook"].map((red) => (
                  <a
                    key={red}
                    href="#"
                    className="flex-1 border border-border text-foreground/60 text-sm font-semibold tracking-widest uppercase text-center py-3 hover:border-bordo hover:text-bordo transition-colors"
                  >
                    {red}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder parallax */}
      <ParallaxSection
        image="/images/sucursales.png"
        height="h-72 sm:h-96"
        overlay="bg-black/50"
      >
        <div className="text-center px-4">
          <p className="text-amarillo text-xs tracking-[0.35em] uppercase font-bold mb-3">
            Encontranos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white text-balance mb-6">
            4 sucursales en Buenos Aires
          </h2>
          <a
            href="/sucursales"
            className="inline-block bg-amarillo text-black font-bold px-8 py-3 text-sm tracking-widest uppercase hover:bg-white transition-colors"
          >
            Ver todas las sucursales
          </a>
        </div>
      </ParallaxSection>
    </main>
  )
}
