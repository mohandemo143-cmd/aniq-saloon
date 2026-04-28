import Reveal from "../Reveal";
import Link from "next/link";

const locations = [
  {
    city: "Vijayawada",
    address: "76-8-6/13, Swathi Theatre Rd, Bhavanipuram",
    maps: "https://maps.app.goo.gl/RSnnvnbbQv41g6PB8?g_st=ipc",
  },
  {
    city: "Hyderabad",
    address: "Kondapur Main Road, Hyderabad",
    maps: "https://www.google.com/maps/search/Kondapur+Main+Road+Hyderabad",
  },
  {
    city: "Chennai",
    address: "Anna Nagar West, Chennai",
    maps: "https://www.google.com/maps/search/Anna+Nagar+West+Chennai",
  },
  {
    city: "Pondicherry",
    address: "MG Road, White Town, Pondicherry",
    maps: "https://www.google.com/maps/search/MG+Road+White+Town+Pondicherry",
  },
  {
    city: "Guntur",
    address: "Brodipet, Guntur, Andhra Pradesh",
    maps: "https://www.google.com/maps/search/Brodipet+Guntur",
  },
];

export default function LocationsPreview() {
  return (
    <section
      className="bg-gray-100 py-20 sm:py-24"
      aria-label="Featured locations"
    >
      <div className="container-custom max-w-7xl mx-auto px-5 sm:px-8">

        {/* Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gray-500">
            Our Outlets
          </p>

          <h2 className="mt-3 font-bold text-4xl sm:text-5xl text-black">
            Find Us Near You
          </h2>

          <p className="mt-4 text-gray-500">
            100+ outlets and growing — we're coming to your city.
          </p>
        </Reveal>

        {/* Locations Grid */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {locations.map((l, i) => (
            <Reveal key={l.city} delay={(i % 3) * 100}>
              
              <article className="bg-white border border-black/10 rounded-2xl p-6 transition-all duration-300 hover:border-black hover:shadow-xl hover:-translate-y-1">
                
                {/* City */}
                <h3 className="font-bold text-2xl text-black">
                  {l.city}
                </h3>

                {/* Address */}
                <p className="mt-2 text-sm text-gray-500">
                  {l.address}
                </p>

                {/* Divider */}
                <span className="block w-full h-px bg-black/10 my-5" />

                {/* Maps Link */}
                <a
                  href={l.maps}
                  target="_blank"
                  rel="noreferrer noopener"
                 className="text-sm font-semibold text-black nav-underline"
                >
                  Get Directions →
                </a>

              </article>

            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/locations">
            <button className="px-8 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition">
              View All Locations →
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}