import Reveal from "../Reveal";

const stats = [
  { value: "100+", label: "Outlets Across India" },
  { value: "10,000+", label: "Happy Clients" },
  { value: "8", label: "Premium Categories" },
  { value: "7AM–10PM", label: "Open Daily" },
];

export default function TrustStrip() {
  return (
    <section className="bg-black text-white py-16">
      <div className="container-custom grid grid-cols-2 lg:grid-cols-4 text-center gap-10">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 100}>
            <h2 className="text-4xl font-bold">{s.value}</h2>
            <p className="text-sm text-gray-400 mt-2">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}