"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="container-custom grid gap-12 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <p className="font-bold text-xl tracking-[0.18em]">ANIQ STUDIO</p>
          <p className="mt-2 text-xs tracking-[0.22em] uppercase text-white/60">
            Hair • Beauty • Nail • Tattoos
          </p>
          <p className="mt-5 text-sm text-white/70 max-w-xs">
            Premium grooming. Accessible to all.
          </p>

          <div className="mt-6 flex gap-4">
            {/* Facebook */}
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-icon"
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-icon"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/918143266223"
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-icon"
              aria-label="WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 01-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Navigate */}
        <div>
          <p className="footer-title">Navigate</p>
          <ul className="mt-5 space-y-3">
            {["/", "/about", "/services", "/locations", "/contact"].map((path, i) => (
              <li key={i}>
                <Link href={path} className="footer-link">
                  {path === "/" 
                    ? "Home" 
                    : path.replace("/", "").charAt(0).toUpperCase() + path.replace("/", "").slice(1)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Reach Us */}
        <div>
          <p className="footer-title">Reach Us</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3 items-center">
              <Phone size={16} /> 8143266223
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={16} /> 8185828283
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={16} /> support@aniqstudio.com
            </li>
          </ul>
        </div>

        {/* HQ */}
        <div>
          <p className="footer-title">Headquarters</p>
          <div className="mt-5 flex gap-3 text-sm text-white/80">
            <MapPin size={16} className="mt-0.5 flex-shrink-0" />
            <p>Vijayawada, Andhra Pradesh</p>
          </div>
        </div>

      </div>

      <div className="container-custom mt-16 pt-8 border-t border-white/15 flex justify-between text-xs text-white/50">
        <p>© 2025 ANIQ STUDIO</p>
        <p>Made for India</p>
      </div>
    </footer>
  );
}