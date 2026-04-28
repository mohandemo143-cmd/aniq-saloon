"use client";

import PageHero from "@/components/pagehero";
import Reveal from "@/components/Reveal";
import Button from "@/components/button";

const whatsappNumber = "918143266223";

const categories = [
  {
    id: "hair-care",
    title: "Haircut & Styling",
    description:
      "From clean classic cuts to bold modern shapes — finished by stylists trained to deliver salon precision every single time.",
    message:
      "Hi ANIQ Studio, I’d like to book a haircut or styling service. Please share available slots.",
    items: [
      { name: "Men's Haircut", price: "₹99" },
      { name: "Women's Haircut", price: "₹199" },
      { name: "Kids' Cut", price: "₹79" },
      { name: "Blowdry", price: "₹149" },
    ],
  },
  {
    id: "beard-grooming",
    title: "Beard & Grooming",
    description:
      "Sharp lines, soft skin, and the kind of detail that turns a trim into a ritual.",
    message:
      "Hi ANIQ Studio, I’d like to book beard grooming services. Please suggest available timings.",
    items: [
      { name: "Beard Trim", price: "₹70" },
      { name: "Clean Shave", price: "₹80" },
      { name: "Head Massage", price: "₹99" },
      { name: "Hair + Beard Combo", price: "₹149" },
    ],
  },
  {
    id: "hair-colour",
    title: "Hair Colour",
    description:
      "Premium ammonia-light formulas, custom-mixed for your complexion.",
    message:
      "Hi ANIQ Studio, I’m interested in hair colouring services. Please share options and slots.",
    items: [
      { name: "Global Colour", price: "₹699" },
      { name: "Highlights", price: "₹999" },
      { name: "Balayage", price: "₹1499" },
      { name: "Root Touch-Up", price: "₹399" },
    ],
  },
  {
    id: "skincare",
    title: "Skincare",
    description:
      "Clinical-grade products meet calming hands. Walk in tired, walk out glowing.",
    message:
      "Hi ANIQ Studio, I’d like to book a skincare/facial service. Please share available appointments.",
    items: [
      { name: "Basic Cleanup", price: "₹199" },
      { name: "Brightening Facial", price: "₹499" },
      { name: "De-tan Treatment", price: "₹299" },
      { name: "Acne Facial", price: "₹399" },
    ],
  },
];

export default function Services() {
  return (
    <>
      {/* HERO */}
      <PageHero
        eyebrow="Our Services"
        title="Every Service, Perfected."
        subtitle="From your first cut to custom grooming — we do it all."
        size="lg"
      />

      {/* CATEGORIES */}
      {categories.map((cat, idx) => {
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(cat.message)}`;

        return (
          <section
            key={cat.id}
            id={cat.id}
            className={`scroll-mt-24 py-20 sm:py-24 ${
              idx % 2 === 0 ? "bg-background" : "bg-secondary"
            }`}
          >
            <div className="mx-auto max-w-5xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10">

              {/* LEFT */}
              <Reveal className="lg:col-span-5">
                <h2 className="font-display font-bold text-3xl sm:text-4xl">
                  {cat.title}
                </h2>

                <p className="mt-4 text-muted">
                  {cat.description}
                </p>

                <div className="mt-6">
                  <a
                    href={whatsappURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-pill btn-primary"
                  >
                    Book {cat.title}
                  </a>
                </div>
              </Reveal>

              {/* RIGHT */}
              <Reveal className="lg:col-span-7" delay={120}>
                <ul className="bg-background border border-border rounded-2xl overflow-hidden">

                  {cat.items.map((item, i) => (
                    <li
                      key={item.name}
                      className={`flex items-center justify-between px-6 py-5 hover:bg-secondary ${
                        i !== cat.items.length - 1
                          ? "border-b border-border"
                          : ""
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-display font-bold">
                        {item.price}
                      </span>
                    </li>
                  ))}

                </ul>
              </Reveal>

            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-black text-white py-20 text-center">
        <Reveal className="mx-auto max-w-2xl px-6">
          
          <h2 className="font-display font-bold text-4xl sm:text-5xl">
            Ready when you are.
          </h2>

          <p className="mt-4 text-white/70">
            Pick your service. Walk in confident.
          </p>

          <div className="mt-8">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi ANIQ Studio, I’d like to book a salon service. Please guide me with options and timings."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pill btn-light btn-shimmer"
            >
              Book Any Service Now
            </a>
          </div>

        </Reveal>
      </section>
    </>
  );
}