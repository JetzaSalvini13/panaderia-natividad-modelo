import Link from "next/link"
import Image from "next/image"

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Productos", href: "/productos" },
  { label: "Carta", href: "/carta" },
  { label: "Galería", href: "/galeria" },
  { label: "Reparto Mayorista", href: "/reparto-mayorista" },
  { label: "Sucursales", href: "/sucursales" },
  { label: "Contacto", href: "/contacto" },
]

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Top accent line */}
      <div className="h-1 bg-amarillo" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/images/logo.jpeg"
                alt="Panadería Natividad Modelo"
                width={56}
                height={56}
                className="rounded-full w-14 h-14 object-cover ring-2 ring-amarillo/30"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-white font-bold text-base">
                  Natividad Modelo
                </span>
                <span className="text-amarillo text-xs tracking-[0.2em] uppercase font-medium">
                  Panadería
                </span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Sabores artesanales con historia. Horneando con amor y tradición desde 1994.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-amarillo text-xs uppercase tracking-[0.2em] font-bold mb-5">
              Navegación
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/55 hover:text-amarillo text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-amarillo text-xs uppercase tracking-[0.2em] font-bold mb-5">
              &nbsp;
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.slice(4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/55 hover:text-amarillo text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-amarillo text-xs uppercase tracking-[0.2em] font-bold mb-5">
              Contacto
            </h4>
            <ul className="flex flex-col gap-2.5 text-white/55 text-sm">
              <li>Av. Natividad 1234, Buenos Aires</li>
              <li>+54 11 4567-8901</li>
              <li>info@panaderianatividad.com</li>
              <li className="pt-1">
                <span className="text-white/30 text-xs">Lun–Vie:</span> 6:00 – 20:00
              </li>
              <li>
                <span className="text-white/30 text-xs">Sáb:</span> 6:00 – 14:00
              </li>
              <li>
                <span className="text-white/30 text-xs">Dom:</span> 7:00 – 13:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Panadería Natividad Modelo. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-white/30 hover:text-amarillo text-xs transition-colors uppercase tracking-wider">Instagram</a>
            <a href="#" className="text-white/30 hover:text-amarillo text-xs transition-colors uppercase tracking-wider">Facebook</a>
            <a href="#" className="text-white/30 hover:text-amarillo text-xs transition-colors uppercase tracking-wider">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
