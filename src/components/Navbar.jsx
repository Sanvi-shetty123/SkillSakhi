import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'Features', href: '/#features' },
    { name: 'About', href: '/#about' },
    { name: 'Testimonials', href: '/#testimonials' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-tr from-brand-purple to-brand-pink p-2.5 rounded-xl text-white transform group-hover:rotate-12 group-hover:scale-110 transition-all shadow-glow-pink">
            <Sparkles size={24} />
          </div>
          <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-pink">
            SkillSakhi
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="text-gray-600 hover:text-brand-purple font-medium transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-4">
            <Button variant="ghost" className="hidden lg:block" onClick={() => navigate('/login')}>Log In</Button>
            <Button variant="primary" onClick={() => navigate('/signup')}>Join Now</Button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-600 hover:text-brand-purple focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass border-t border-gray-100 shadow-xl flex flex-col items-center py-6 gap-4 animate-fade-in-up">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-gray-800 text-lg font-medium hover:text-brand-purple w-full text-center py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 w-3/4 mt-4">
            <Button variant="secondary" className="w-full" onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}>Log In</Button>
            <Button variant="primary" className="w-full" onClick={() => { setIsMobileMenuOpen(false); navigate('/signup'); }}>Join Now</Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
