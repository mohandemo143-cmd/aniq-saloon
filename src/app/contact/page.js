"use client";

import PageHero from "@/components/pagehero";
import Reveal from "@/components/Reveal";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const PHONE_1 = "918143266223"; // WhatsApp needs country code
const PHONE_2 = "918185828283";
const PHONE_1_DISPLAY = "81432 66223";
const PHONE_2_DISPLAY = "81858 28283";
const WA_MESSAGE = encodeURIComponent("Hi! I'd like to know more about your services.");

export default function Contact() {
  return (
    <>
      {/* HERO */}
      <PageHero
        title="Get in Touch"
        subtitle="We're here to help. Reach out anytime."
      />

      {/* MAIN SECTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* QUICK CONTACT ACTIONS */}
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gray-500">
              Reach Us Instantly
            </p>

            <h2 className="mt-3 font-display font-black text-3xl sm:text-4xl">
              One tap away.
            </h2>

            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              No forms, no waiting. Connect with us directly via WhatsApp or give us a call — we're happy to help right away.
            </p>

            <div className="mt-8 space-y-4">

              {/* WhatsApp — Primary number */}
              <a
                href={`https://wa.me/${PHONE_1}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 w-full rounded-2xl border border-[#25D366] bg-[#f0fdf4] px-5 py-4 hover:bg-[#25D366] hover:text-white transition-colors group"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white group-hover:bg-white group-hover:text-[#25D366] transition-colors shrink-0">
                  {/* WhatsApp icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-widest text-[#25D366] group-hover:text-white font-semibold transition-colors">WhatsApp</p>
                  <p className="font-bold text-gray-900 group-hover:text-white transition-colors">{PHONE_1_DISPLAY}</p>
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors text-sm">Chat →</span>
              </a>

              {/* WhatsApp — Secondary number */}
              <a
                href={`https://wa.me/${PHONE_2}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 w-full rounded-2xl border border-[#25D366] bg-[#f0fdf4] px-5 py-4 hover:bg-[#25D366] hover:text-white transition-colors group"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white group-hover:bg-white group-hover:text-[#25D366] transition-colors shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-widest text-[#25D366] group-hover:text-white font-semibold transition-colors">WhatsApp</p>
                  <p className="font-bold text-gray-900 group-hover:text-white transition-colors">{PHONE_2_DISPLAY}</p>
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors text-sm">Chat →</span>
              </a>

              <div className="flex gap-3 pt-1">
                {/* Direct Call — number 1 */}
                <a
                  href="tel:8143266223"
                  className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 hover:bg-black hover:text-white hover:border-black transition-colors group"
                >
                  <Phone size={16} className="shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-gray-300 transition-colors">Call</p>
                    <p className="font-bold text-sm">{PHONE_1_DISPLAY}</p>
                  </div>
                </a>

                {/* Direct Call — number 2 */}
                <a
                  href="tel:8185828283"
                  className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 hover:bg-black hover:text-white hover:border-black transition-colors group"
                >
                  <Phone size={16} className="shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-gray-300 transition-colors">Call</p>
                    <p className="font-bold text-sm">{PHONE_2_DISPLAY}</p>
                  </div>
                </a>
              </div>

              {/* Email */}
              <a
                href="mailto:support@aniqstudio.com"
                className="flex items-center gap-4 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 hover:bg-black hover:text-white hover:border-black transition-colors group"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 group-hover:border-white transition-colors shrink-0">
                  <Mail size={18} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-gray-300 font-semibold transition-colors">Email</p>
                  <p className="font-bold truncate">support@aniqstudio.com</p>
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors text-sm shrink-0">Write →</span>
              </a>

            </div>
          </Reveal>

          {/* CONTACT INFO */}
          <Reveal delay={120}>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gray-500">
              Find Us
            </p>

            <h2 className="mt-3 font-display font-black text-3xl sm:text-4xl">
              We'd love to hear from you.
            </h2>

            <div className="mt-8 flex gap-4">
              <MapPin size={18} className="mt-1 shrink-0" />
              <div>
                <p>
                  76-8-6/13, Swathi Theatre Rd, Bhavanipuram,<br />
                  Vijayawada, Andhra Pradesh 520012
                </p>

                <a
                  href="https://maps.app.goo.gl/RSnnvnbbQv41g6PB8?g_st=ipc"
                  target="_blank"
                  className="mt-3 inline-block nav-underline"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>

            <div className="border-t my-8" />

            {/* SOCIAL */}
            <p className="text-sm text-gray-500">
              Follow us for daily looks and offers
            </p>

            <div className="mt-4 flex gap-4">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/14gdT5ka9Dk/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 flex items-center justify-center rounded-full border hover:bg-black hover:text-white transition"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/aniq_studio"
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 flex items-center justify-center rounded-full border hover:bg-black hover:text-white transition"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>

          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="bg-gray-100 pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-2xl overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps?q=ANIQ+STUDIO+Bhavanipuram+Vijayawada&output=embed"
              width="100%"
              height="350"
              loading="lazy"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}