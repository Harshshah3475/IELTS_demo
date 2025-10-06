import React, { useEffect, useState } from 'react';
import { BookOpen, X, Menu, Sun, Moon, Laptop } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'system'
  );

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (value) => {
      const shouldUseDark = value === 'dark' || (value === 'system' && media.matches);
      root.classList.toggle('dark', shouldUseDark);
    };

    applyTheme(theme);

    const onChange = () => theme === 'system' && applyTheme('system');
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, [theme]);

  const cycleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : prev === 'dark' ? 'system' : 'light';
      try {
        if (next === 'system') localStorage.removeItem('theme');
        else localStorage.setItem('theme', next);
      } catch {}
      // Apply immediately for instant feedback
      try {
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        const shouldUseDark = next === 'dark' || (next === 'system' && media.matches);
        const root = document.documentElement;
        root.classList.toggle('dark', shouldUseDark);
      } catch {}
      return next;
    });
  };

  const navLinks = [
    { name: 'Courses', href: '#courses' },
    { name: 'Features', href: '#features' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <nav className="fixed w-full z-50 bg-white/90 dark:bg-gray-900/80 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <BookOpen className="h-6 w-6 text-emerald-500 dark:text-emerald-400 mr-2" />
            <span className="text-xl font-extrabold text-gray-900 dark:text-white">IELTS Pro</span>
          </div>

          {/* Desktop Menu Links */}
          <div className="hidden md:flex items-center space-x-4 sm:space-x-6 md:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3 py-2 rounded-md text-sm font-medium transition duration-150"
              >
                {link.name}
              </a>
            ))}
            {/* <button
              onClick={cycleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md border border-transparent hover:border-emerald-600/40 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              title={`Theme: ${theme}`}
            >
              {theme === 'dark' ? (
                <Moon className="h-5 w-5" />
              ) : theme === 'light' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Laptop className="h-5 w-5" />
              )}
            </button> */}
            <button className="ml-4 px-4 py-1.5 border border-emerald-600 text-emerald-700 text-sm font-medium rounded-lg hover:bg-emerald-50 transition duration-150">
              Log In
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden flex items-center gap-2">

  {/*now wokring currently*/}
            {/* <button
              onClick={cycleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500"
              title={`Theme: ${theme}`}
            >
              {theme === 'dark' ? (
                <Moon className="h-6 w-6" />
              ) : theme === 'light' ? (
                <Sun className="h-6 w-6" />
              ) : (
                <Laptop className="h-6 w-6" />
              )}
            </button> */}

            
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-gray-700 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)} // Close menu on link click
                className="text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-800 hover:text-emerald-700 dark:hover:text-emerald-400 block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-800">
             <div className="px-5">
               <button className="w-full px-4 py-2 border border-emerald-600 text-emerald-700 dark:text-emerald-400 text-sm font-medium rounded-lg hover:bg-emerald-50 dark:hover:bg-gray-800 transition duration-150">
                    Log In
                </button>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
