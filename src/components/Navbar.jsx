"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const pathname = usePathname();

  // ✅ WhatsApp setup
  const whatsappNumber = "918143266223";

  const message = encodeURIComponent(
    "Hi ANIQ Studio, I’d like to book an appointment. Please suggest the nearest branch and available time slots."
  );

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition ${
        scrolled ? "backdrop-blur border-b" : "bg-white"
      }`}
    >
      <div className="container-custom h-20 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <img
            src="/IMG_8427.PNG"
            alt="ANIQ STUDIO Logo"
            className={`
              w-auto object-contain transition-all duration-500 ease-out
              ${scrolled 
                ? "h-22 invert-0 brightness-100 drop-shadow-none" 
                : "h-26 invert brightness-150 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
              }
            `}
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-9">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${
                pathname === link.href ? "nav-active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ✅ Desktop WhatsApp Button */}
        <a
          href={whatsappURL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex btn btn-pill btn-primary"
        >
          Book Appointment
        </a>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed inset-0 top-20 bg-black text-white z-40">
          <div className="p-8 flex flex-col gap-4">
            
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl font-bold"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* ✅ Mobile WhatsApp Button */}
            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-6 btn btn-pill btn-light w-full text-center"
            >
              Book Appointment
            </a>

          </div>
        </div>
      )}
    </header>
  );
}