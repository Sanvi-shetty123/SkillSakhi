import React from 'react';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-brand-light overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-pink/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-purple/20 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-brand-pink/10 blur-[100px] animate-float"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-tr from-brand-purple to-brand-pink p-2.5 rounded-xl text-white transform group-hover:rotate-12 group-hover:scale-110 transition-all shadow-glow-pink">
              <Sparkles size={24} />
            </div>
            <span className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-pink">
              SkillSakhi
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="glass-card rounded-[2rem] p-8 md:p-10 shadow-2xl animate-fade-in-up">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-extrabold text-gray-900 mb-2">{title}</h1>
            {subtitle && <p className="text-gray-500 font-medium">{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
