import Reveal from "../Reveal";

export default function HoursBanner() {
  return (
    <section
      className="bg-black text-white py-20 text-center"
      aria-label="Opening hours"
    >
      <Reveal className="mx-auto max-w-3xl px-6">

        {/* Top Label */}
        <p className="text-[11px] uppercase tracking-[0.32em] text-white/60">
          We're Open
        </p>

        {/* Divider */}
        <span className="block w-24 h-px bg-white/60 mx-auto my-6" />

        {/* Timing */}
        <p className="font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight">
          7:00 AM — 10:00 PM
        </p>

        {/* Divider */}
        <span className="block w-24 h-px bg-white/60 mx-auto my-6" />

        {/* Bottom Text */}
        <p className="text-base text-white/70">
          Open All 7 Days — Every Week of the Year
        </p>

      </Reveal>
    </section>
  );
}