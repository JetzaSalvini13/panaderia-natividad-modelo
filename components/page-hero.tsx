interface PageHeroProps {
  title: string
  subtitle?: string
  image: string
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section
      className="relative h-[55vh] min-h-[380px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('${image}')`,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Gradient overlay — dark at bottom for clean transition */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-amarillo" />

      <div className="relative z-10 text-center px-4">
        <div className="inline-block mb-4">
          <div className="h-px w-16 bg-amarillo mx-auto mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white text-balance tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-white/70 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="h-px w-16 bg-amarillo mx-auto mt-6" />
        </div>
      </div>
    </section>
  )
}
