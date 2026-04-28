"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Hero() {

  const whatsappNumber = "918143266223"; // your number with country code

  const message = encodeURIComponent(
    "Hi ANIQ Studio, I’d like to book a salon appointment. Please share available slots."
  );

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center -mt-20">
      
      <img
        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative text-center text-white max-w-4xl px-6">
        
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Premium Salon Experience
        </h1>

        <p className="mt-6 text-lg text-white/80">
          100+ outlets across India. Expanding rapidly.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          
          {/* BOOK NOW → WHATSAPP */}
          <a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-pill btn-light btn-shimmer"
          >
            Book Now
          </a>

          {/* VIEW SERVICES */}
          <Link href="/services">
            <button className="btn btn-pill btn-light btn-shimmer">
              View Services
            </button>
          </Link>

        </div>
      </div>
    </section>
  );
}