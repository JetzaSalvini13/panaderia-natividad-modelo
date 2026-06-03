interface ParallaxSectionProps {
  image: string
  height?: string
  overlay?: string
  children?: React.ReactNode
  className?: string
}

export default function ParallaxSection({
  image,
  height = "h-screen",
  overlay = "bg-black/50",
  children,
  className = "",
}: ParallaxSectionProps) {
  return (
    <section
      className={`relative ${height} flex items-center justify-center overflow-hidden ${className}`}
      style={{
        backgroundImage: `url('${image}')`,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className={`absolute inset-0 ${overlay}`} />
      {/* Content */}
      {children && (
        <div className="relative z-10 w-full">{children}</div>
      )}
    </section>
  )
}
