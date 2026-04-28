import Link from "next/link";
import Reveal from "../Reveal";
import {
  Scissors,
  Sparkles,
  Droplets,
  User,
  Sun,
  Heart,
  Gem,
  Zap,
} from "lucide-react";

const services = [
  { icon: Scissors, name: "Hair Care", tagline: "Cuts, wash & blowdry", slug: "hair-care" },
  { icon: Sparkles, name: "Hair Styling", tagline: "Blowouts, iron & texture", slug: "hair-styling" },
  { icon: Droplets, name: "Hair Colour", tagline: "Global, highlights & toning", slug: "hair-colour" },
  { icon: User, name: "Beard & Grooming", tagline: "Trim, shape & skin fade", slug: "beard-grooming" },
  { icon: Sun, name: "Skincare", tagline: "Facials, cleanup & glow", slug: "skincare" },
  { icon: Heart, name: "Massage & Spa", tagline: "Relaxation & rejuvenation", slug: "spa" },
  { icon: Gem, name: "Nail Services", tagline: "Manicure, pedicure & art", slug: "nails" },
  { icon: Zap, name: "Tattoos", tagline: "Custom fine-line & traditional", slug: "tattoos" },
];

export default function ServicesGrid() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="container-custom">

        {/* Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gray-500">
            What We Offer
          </p>

          <h2 className="mt-3 text-4xl sm:text-5xl font-bold">
            Every Service. One Studio.
          </h2>
        </Reveal>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 80}>
              
              <Link
                href={`/services#${s.slug}`}
                className="group block border rounded-2xl p-6 sm:p-8 text-center transition-all duration-200 hover:shadow-2xl hover:-translate-y-1"
              >
                
                {/* Icon */}
                <span className="inline-flex h-12 w-12 items-center justify-center transition-transform group-hover:scale-110">
                  <s.icon className="h-7 w-7" strokeWidth={1.25} />
                </span>

                {/* Title */}
                <p className="mt-4 font-semibold text-[17px]">
                  {s.name}
                </p>

                {/* Tagline */}
                <p className="mt-1.5 text-[13px] text-gray-500">
                  {s.tagline}
                </p>

              </Link>

            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}