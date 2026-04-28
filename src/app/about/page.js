import PageHero from "@/components/pagehero";
import Reveal from "@/components/Reveal";
import TrustStrip from "@/components/homepage/TrustStrip";
import { Award, ShieldCheck, Tag } from "lucide-react";

const About = () => {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Born to Make Premium Grooming Accessible."
      />

      {/* Brand story */}
      <section className="bg-background py-20 sm:py-24">
        <Reveal className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="text-base sm:text-lg leading-relaxed text-foreground/75">
            ANIQ STUDIO was born from a simple belief — that every person deserves to look and feel their best, regardless of budget. We saw an industry that equated quality with expense. We disagreed.
          </p>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/75">
            Starting from one outlet in Vijayawada, we built a network of 100+ premium salons across Andhra Pradesh, Telangana, Tamil Nadu and Pondicherry. The journey is just beginning.
          </p>
        </Reveal>
      </section>

      {/* Founder Section (UPDATED IMAGE) */}
      <section className="bg-secondary py-20 sm:py-24" aria-label="Founder">
  <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

    {/* CONTENT (LEFT) */}
    <Reveal className="lg:col-span-7">
      <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
        The Vision Behind The Brand
      </p>

      <h2 className="mt-3 font-display font-black text-5xl lg:text-6xl text-foreground">
        Ashraf Ali
      </h2>

      <p className="mt-2 italic text-muted-foreground">
        Founder &amp; CEO, ANIQ STUDIO
      </p>

      <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/75 max-w-2xl">
        Driven by a vision to make premium grooming accessible to everyone, Ashraf Ali built ANIQ STUDIO into a rapidly growing salon brand across South India. From a single chair in Vijayawada to a network spanning four states, his obsession with quality, hygiene and consistency shaped every detail of the ANIQ experience.
      </p>

      <p className="mt-4 text-base sm:text-lg leading-relaxed text-foreground/75 max-w-2xl">
        Today, with 100+ outlets and counting, the mission remains the same — premium grooming should never be out of reach.
      </p>

      <div className="mt-8 border-t border-foreground/20 max-w-md" />

      <blockquote className="mt-8 max-w-xl space-y-5">
        <p className="font-display italic text-2xl sm:text-3xl text-muted-foreground leading-snug">
          “Premium grooming is not a luxury — it's a right.”
        </p>
        <p className="font-display italic text-2xl sm:text-3xl text-muted-foreground leading-snug">
          “We don't cut corners — we cut hair, beautifully.”
        </p>
      </blockquote>
    </Reveal>

    {/* IMAGE (RIGHT) */}
    <Reveal className="lg:col-span-5" delay={120}>
      <div className="relative max-w-md mx-auto lg:ml-auto">
        <img
          src="/IMG_4914 (2).JPEG"
          alt="Ashraf Ali, Founder & CEO"
          className="w-full h-[420px] object-cover rounded-xl border border-foreground/20 shadow-lg"
        />
        <p className="mt-5 text-[11px] uppercase tracking-[0.32em] text-muted-foreground text-center lg:text-right">
          Founder &amp; CEO
        </p>
      </div>
    </Reveal>

  </div>
</section>

      {/* Mission */}
      <section className="bg-foreground text-background py-20 sm:py-24 text-center">
        <Reveal className="mx-auto max-w-3xl px-6">
          <p className="text-[11px] uppercase tracking-[0.32em] text-background/60">
            Our Mission
          </p>
          <span className="block w-24 h-px bg-background/60 mx-auto my-8" />
          <p className="font-display italic font-bold text-3xl sm:text-4xl lg:text-5xl leading-snug">
            “Making premium grooming affordable across India — one city at a time.”
          </p>
          <span className="block w-24 h-px bg-background/60 mx-auto my-8" />
        </Reveal>
      </section>

      <TrustStrip />

      {/* Values */}
      <section className="bg-background py-20 sm:py-24" aria-label="Our values">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">

          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
              What We Stand For
            </p>
            <h2 className="mt-3 font-display font-black text-4xl sm:text-5xl text-foreground">
              Built On Three Promises
            </h2>
          </Reveal>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: "Expert Only",
                desc: "Every stylist and artist is trained, certified and continuously refined to deliver salon-grade results.",
              },
              {
                icon: ShieldCheck,
                title: "Always Hygienic",
                desc: "Sterilised tools, sealed disposables, spotless stations — uncompromising hygiene at every chair.",
              },
              {
                icon: Tag,
                title: "Honest Pricing",
                desc: "No hidden charges. Clear menus. Premium quality at prices anyone can afford.",
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <article className="bg-secondary rounded-2xl p-8 h-full transition-all duration-200 hover:bg-foreground hover:text-background group">
                  <span className="inline-flex h-12 w-12 items-center justify-center text-foreground group-hover:text-background">
                    <v.icon className="h-7 w-7" strokeWidth={1.25} />
                  </span>

                  <h3 className="mt-5 font-display font-bold text-2xl">
                    {v.title}
                  </h3>

                  <p className="mt-3 text-foreground/70 group-hover:text-background/80 leading-relaxed">
                    {v.desc}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default About;