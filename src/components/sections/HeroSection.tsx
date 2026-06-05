import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-900 text-white py-24 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-red-800 bg-opacity-60 text-red-200 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="w-4 h-4" />
          Bold. Energetic. Red.
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Ignite Your Vision
          <br />
          <span className="text-red-300">With RedSpark</span>
        </h1>

        <p className="text-xl text-red-100 max-w-2xl mx-auto mb-10">
          A powerful, fully client-side application built with the energy and passion of red. Fast, modern, and beautifully crafted.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#features"
            className="bg-white text-red-700 font-semibold px-7 py-3 rounded-xl hover:bg-red-50 transition-colors flex items-center gap-2 text-base shadow-lg"
          >
            Explore Features
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            to="/about"
            className="border border-red-300 text-red-100 font-semibold px-7 py-3 rounded-xl hover:bg-red-800 transition-colors text-base"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
