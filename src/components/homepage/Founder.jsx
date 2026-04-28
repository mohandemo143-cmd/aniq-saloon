import Reveal from "../Reveal";

export default function Founder() {
  return (
    <section className="py-20">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <Reveal>
          <div className="max-w-lg">
            <h2 className="text-4xl font-bold">Ashraf Ali</h2>

            <p className="mt-4 text-gray-600 text-lg">
              Founder of ANIQ STUDIO
            </p>

            <p className="mt-6 text-gray-500 leading-relaxed">
              With over a decade of experience in premium grooming and styling, 
              Ashraf Ali has built ANIQ STUDIO into a trusted destination for 
              modern men who value precision, style, and confidence.
            </p>

            <p className="mt-4 text-gray-500 leading-relaxed">
              His vision is simple — deliver world-class grooming services 
              with a personalized touch, ensuring every client walks out 
              looking sharper and feeling more confident.
            </p>

            {/* Optional extra info */}
            <div className="mt-6">
              <p className="text-sm text-gray-400">Experience</p>
              <p className="font-semibold">10+ Years</p>

              <p className="text-sm text-gray-400 mt-3">Speciality</p>
              <p className="font-semibold">Hair Styling & Grooming</p>
            </div>
          </div>
        </Reveal>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="/IMG_4914 (2).JPEG"
            alt="Founder"
            className="w-[320px] h-[420px] object-cover rounded-xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}