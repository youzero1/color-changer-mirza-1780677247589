import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flame, Menu, X } from 'lucide-react';
import clsx from 'clsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
  ];

  return (
    <header className="bg-red-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Flame className="w-7 h-7 text-red-200" />
          <span className="text-xl font-bold tracking-tight">RedSpark</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={clsx(
                'text-sm font-medium transition-colors px-3 py-1.5 rounded-lg',
                location.pathname === link.to
                  ? 'bg-red-800 text-white'
                  : 'text-red-100 hover:bg-red-700 hover:text-white'
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#cta"
            className="ml-2 bg-white text-red-600 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
          >
            Get Started
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-red-700 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-red-700 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={clsx(
                'block text-sm font-medium py-2 px-3 rounded-lg mb-1 transition-colors',
                location.pathname === link.to
                  ? 'bg-red-900 text-white'
                  : 'text-red-100 hover:bg-red-600'
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#cta"
            onClick={() => setMenuOpen(false)}
            className="block mt-2 bg-white text-red-600 font-semibold text-sm px-4 py-2 rounded-lg text-center hover:bg-red-50 transition-colors"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
