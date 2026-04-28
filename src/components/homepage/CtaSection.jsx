"use client";

import Reveal from "../Reveal";

export default function CtaSection() {

  const whatsappNumber = "918143266223";

  const message = encodeURIComponent(
    "Hi ANIQ Studio, I’d like to book an appointment. Please suggest the nearest branch and available time slots."
  );

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section
      className="bg-black text-white py-24 sm:py-32"
      aria-label="Call to action"
    >
      <Reveal className="mx-auto max-w-3xl px-6 text-center">

        {/* Top Label */}
        <p className="text-[11px] uppercase tracking-[0.32em] text-white/60">
          Your Next Look Awaits
        </p>

        {/* Heading */}
        <h2 className="mt-4 text-5xl sm:text-6xl lg:text-[64px] font-bold leading-[1.05]">
          Ready for Your Next Look?
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-lg text-white/75 max-w-xl mx-auto">
          Book your appointment in seconds. Walk in looking good.
        </p>

        {/* CTA Button */}
        <div className="mt-10">
          <a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-pill btn-light btn-shimmer text-base px-10 py-6 h-auto inline-block"
            aria-label="Book your appointment now via WhatsApp"
          >
            Book Your Appointment Now
          </a>
        </div>

      </Reveal>
    </section>
  );
}