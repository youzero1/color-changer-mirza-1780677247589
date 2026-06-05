import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section id="cta" className="py-20 px-4 bg-red-50">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-12 shadow-xl">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready to Ignite?
          </h2>
          <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of users who are already sparking change with RedSpark. Your bold future starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/about"
              className="bg-white text-red-700 font-bold px-8 py-3 rounded-xl hover:bg-red-50 transition-colors flex items-center gap-2 text-base shadow"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="border border-red-300 text-red-100 font-semibold px-8 py-3 rounded-xl hover:bg-red-700 transition-colors text-base"
            >
              See Features
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
