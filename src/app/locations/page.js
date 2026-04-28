'use client';

import { useMemo, useState } from "react";
import PageHero from "@/components/pagehero";
import Reveal from "@/components/Reveal";
import { Search } from "lucide-react";

const outlets = [
  {
    city: "Vijayawada",
    area: "Bhavanipuram",
    address: "76-8-6/13, Swathi Theatre Rd, Vijayawada",
    phone: "8143266223",
    maps: "https://maps.app.goo.gl/RSnnvnbbQv41g6PB8?g_st=ipc",
  },
  {
    city: "Hyderabad",
    area: "Kondapur",
    address: "Kondapur Main Road, Hyderabad",
    phone: "8185828283",
    maps: "https://www.google.com/maps/search/Kondapur+Hyderabad",
  },
  {
    city: "Hyderabad",
    area: "Madhapur",
    address: "Hi-Tech City Main Road, Madhapur, Hyderabad",
    phone: "8185828283",
    maps: "https://www.google.com/maps/search/Madhapur+Hyderabad",
  },
  {
    city: "Chennai",
    area: "Anna Nagar",
    address: "Anna Nagar West, Chennai",
    phone: "8143266223",
    maps: "https://www.google.com/maps/search/Anna+Nagar+Chennai",
  },
  {
    city: "Chennai",
    area: "T Nagar",
    address: "Pondy Bazaar, T Nagar, Chennai",
    phone: "8143266223",
    maps: "https://www.google.com/maps/search/T+Nagar+Chennai",
  },
  {
    city: "Pondicherry",
    area: "White Town",
    address: "MG Road, White Town, Pondicherry",
    phone: "8185828283",
    maps: "https://www.google.com/maps/search/White+Town+Pondicherry",
  },
  {
    city: "Guntur",
    area: "Brodipet",
    address: "Brodipet 4th Lane, Guntur",
    phone: "8143266223",
    maps: "https://www.google.com/maps/search/Brodipet+Guntur",
  },
  {
    city: "Visakhapatnam",
    area: "Dwaraka Nagar",
    address: "Dwaraka Nagar Main Road, Vizag",
    phone: "8185828283",
    maps: "https://www.google.com/maps/search/Dwaraka+Nagar+Visakhapatnam",
  },
  {
    city: "Tirupati",
    area: "Korlagunta",
    address: "Korlagunta Junction, Tirupati",
    phone: "8143266223",
    maps: "https://www.google.com/maps/search/Korlagunta+Tirupati",
  },
  {
    city: "Coimbatore",
    area: "RS Puram",
    address: "DB Road, RS Puram, Coimbatore",
    phone: "8185828283",
    maps: "https://www.google.com/maps/search/RS+Puram+Coimbatore",
  },
];

export default function Locations() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.toLowerCase();
    return outlets.filter(
      (o) =>
        o.city.toLowerCase().includes(term) ||
        o.area.toLowerCase().includes(term)
    );
  }, [q]);

  return (
    <>
      {/* HERO */}
      <PageHero
        title="Find Your Nearest Studio"
        subtitle="Premium salon experience across multiple cities."
      />

      {/* SEARCH */}
      <section className="bg-background py-12">
        <div className="container-custom max-w-xl">
          <div className="relative">
            <input
              type="search"
              placeholder="Search by city or area..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full h-14 rounded-full border border-border bg-background px-6 pr-14 text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/30"
            />
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5" />
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="bg-background pb-10">
        <div className="container-custom">
          <div className="rounded-2xl overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps?q=Vijayawada&output=embed"
              className="w-full h-[400px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="bg-secondary py-16">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((o, i) => (
              <Reveal key={i}>
                <div className="bg-background border border-border rounded-2xl p-6 hover:shadow-xl transition-all">

                  <p className="text-xs uppercase tracking-[0.3em] text-muted">
                    {o.area}
                  </p>

                  <h3 className="mt-2 text-2xl font-display">
                    {o.city}
                  </h3>

                  <p className="mt-3 text-sm text-muted">
                    {o.address}
                  </p>

                  <div className="hairline my-5" />

                  <a href={`tel:${o.phone}`} className="block text-sm">
                    {o.phone}
                  </a>

                  <a
                    href={o.maps}
                    target="_blank"
                    className="mt-4 inline-block nav-underline text-sm font-semibold"
                  >
                    Get Directions →
                  </a>

                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}