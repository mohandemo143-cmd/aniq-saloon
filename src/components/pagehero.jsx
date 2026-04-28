export default function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  size = "md",
}) {
  return (
    <section
      className={`bg-foreground text-background text-center px-5 sm:px-8 -mt-20 pt-32 sm:pt-36 ${
        size === "lg" ? "pb-24 sm:pb-28" : "pb-20 sm:pb-24"
      }`}
    >
      <div className="mx-auto max-w-3xl">
        
        {/* Eyebrow */}
        {eyebrow && (
          <p className="text-[11px] uppercase tracking-[0.32em] text-background/60 animate-fade-in">
            {eyebrow}
          </p>
        )}

        {/* Title */}
        <h1
          className={`mt-4 font-display font-black leading-[1.05] animate-fade-up ${
            size === "lg"
              ? "text-5xl sm:text-6xl lg:text-7xl"
              : "text-4xl sm:text-5xl lg:text-6xl"
          }`}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            className="mt-6 text-base sm:text-lg text-background/75 max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {subtitle}
          </p>
        )}

        {/* Extra Content */}
        {children && <div className="mt-8">{children}</div>}

      </div>
    </section>
  );
}