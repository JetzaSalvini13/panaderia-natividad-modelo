"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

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

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-black/96 shadow-xl shadow-black/40"
          : "bg-black/75 backdrop-blur-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt="Panadería Natividad Modelo"
              width={56}
              height={56}
              className="rounded-full w-14 h-14 object-cover ring-2 ring-amarillo/40"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-serif text-white font-bold text-base tracking-wide">
                Natividad Modelo
              </span>
              <span className="text-amarillo text-xs tracking-[0.2em] uppercase font-medium">
                Panadería
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 text-xs font-semibold tracking-widest uppercase transition-colors duration-200 group",
                    isActive ? "text-amarillo" : "text-white/75 hover:text-white"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0.5 left-3 right-3 h-px bg-amarillo transition-transform duration-200 origin-left",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden text-white hover:text-amarillo transition-colors p-2"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="xl:hidden bg-black border-t border-amarillo/20">
          <div className="px-4 py-2 flex flex-col">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "py-3 px-2 text-sm font-semibold tracking-widest uppercase border-b border-white/10 transition-colors",
                    isActive ? "text-amarillo" : "text-white/75 hover:text-amarillo"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
