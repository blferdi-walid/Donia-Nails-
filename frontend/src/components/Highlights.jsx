import { Star } from "lucide-react";

function Highlights() {
  return (
    <section className="highlights-section py-10 px-4  max-w-4xl mx-auto">
      <div className="flex items-center justify-center gap-3 mb-6">

        <h2 className="text-4xl font-extrabold text-gray-800 tracking-tight drop-shadow-sm">
          Services
        </h2>
      </div>
      <p className="mb-8 text-gray-600 text-lg leading-relaxed">
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <li className="flex flex-col items-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <Star className="text-[#646CFF] text-3xl mb-2" />
          <span className="font-semibold text-lg text-gray-700 mb-1">
            Professional Nail Artists
          </span>
          <span className="text-gray-500 text-sm text-center">
            Our talented team creates stunning nail art and provides expert care
            for healthy, beautiful nails.
          </span>
        </li>
        <li className="flex flex-col items-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <Star className="text-[#646CFF] text-3xl mb-2" />
          <span className="font-semibold text-lg text-gray-700 mb-1">
            Premium Products
          </span>
          <span className="text-gray-500 text-sm text-center">
            We use high-quality polishes and treatments to ensure long-lasting
            results and vibrant colors.
          </span>
        </li>
        <li className="flex flex-col items-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <Star className="text-[#646CFF] text-3xl mb-2" />
          <span className="font-semibold text-lg text-gray-700 mb-1">
            Relaxing Atmosphere
          </span>
          <span className="text-gray-500 text-sm text-center">
            Enjoy a calm, welcoming space designed for your comfort and
            relaxation during every visit.
          </span>
        </li>
      </ul>
    </section>
  );
}

export default Highlights;
