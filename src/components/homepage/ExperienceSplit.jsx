import Reveal from "../Reveal";
import Link from "next/link";
import { Check } from "lucide-react";

const features = [
  "Expert Stylists & Certified Artists",
  "Premium Products Only",
  "Hygienic, Modern Salons",
  "Consistent Experience at Every Outlet",
];

export default function ExperienceSplit() {
  return (
    <section className="bg-gray-100" aria-label="The ANIQ experience">
      <div className="grid lg:grid-cols-2 items-stretch">

        {/* Image */}
        <div className="relative min-h-[360px] lg:min-h-[640px]">
          <img
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&q=80"
            alt="ANIQ STUDIO salon styling area"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <Reveal className="px-6 sm:px-10 lg:pl-16 lg:pr-12 py-16 lg:py-24 flex flex-col justify-center">

          {/* Label */}
          <p className="text-[11px] uppercase tracking-[0.28em] text-gray-500">
            The ANIQ Experience
          </p>

          {/* Heading */}
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-black max-w-md">
            Where Style Meets Precision
          </h2>

          {/* Divider */}
          <span className="block w-12 h-1 bg-black my-6" />

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
            From haircuts to grooming, skincare to tattoos — every service at ANIQ STUDIO is crafted to deliver a luxury experience at a price that surprises you.
          </p>

          {/* Features */}
          <ul className="mt-8 space-y-4 max-w-md">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-black">
                
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black">
                  <Check className="h-3.5 w-3.5" strokeWidth={2} />
                </span>

                <span className="text-[15px]">{f}</span>

              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-10">
            <Link href="/services">
              <button className="px-8 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition">
                Explore Services
              </button>
            </Link>
          </div>

        </Reveal>
      </div>
    </section>
  );
}