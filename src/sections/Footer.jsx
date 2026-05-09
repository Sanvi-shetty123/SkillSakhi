import React from 'react';
import { Sparkles, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark pt-16 pb-8 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="bg-gradient-to-tr from-brand-purple to-brand-pink p-2 rounded-xl text-white">
                <Sparkles size={24} />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-pink">
                SkillSakhi
              </span>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering women through skill exchange. Learn, teach, and grow together in a safe and supportive community.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Platform</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-brand-pink transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Browse Skills</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Find a Mentor</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-brand-pink transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6">Stay Updated</h4>
            <p className="text-gray-400 mb-4">Join our newsletter for weekly tips and opportunities.</p>
            <form className="flex flex-col gap-3">
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink transition-all"
                />
              </div>
              <button 
                type="button" 
                className="w-full bg-gradient-to-r from-brand-purple to-brand-pink py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} SkillSakhi. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
