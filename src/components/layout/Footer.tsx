import { Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-red-900 text-red-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-red-300" />
            <span className="text-lg font-bold text-white">RedSpark</span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            <Link to="/" className="text-sm text-red-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-sm text-red-300 hover:text-white transition-colors">
              About
            </Link>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-red-400">
            &copy; {new Date().getFullYear()} RedSpark. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
