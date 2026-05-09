import React from 'react';
import Button from '../components/Button';
import { ArrowRight, Users, BookOpen, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-light">
      {/* Background Gradient Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-pink/20 blur-[100px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-purple/20 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-brand-purple font-medium text-sm mb-6 shadow-sm border border-brand-purple/10">
              <Star size={16} className="fill-brand-purple" />
              <span>Empowering Women, One Skill at a Time</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Learn, Teach, and Grow <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-pink">
                Together as Sisters
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Join a vibrant community of women sharing knowledge, building careers, and lifting each other up through meaningful skill exchange.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="primary" className="flex items-center justify-center gap-2 group" onClick={() => navigate('/signup')}>
                Start Learning <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" onClick={() => navigate('/signup')}>
                Become a Mentor
              </Button>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-4 bg-white/50 backdrop-blur-sm p-3 rounded-full border border-white inline-flex shadow-sm">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-tr from-gray-200 to-gray-300 flex items-center justify-center text-xs font-bold text-gray-500 z-10 hover:-translate-y-1 transition-transform" style={{ zIndex: 10 - i }}>
                    W{i}
                  </div>
                ))}
              </div>
              <div className="text-sm text-gray-700 font-medium pr-3">
                <span className="text-brand-purple font-extrabold text-base">10,000+</span> women joined
              </div>
            </div>
          </div>

          {/* Hero Image/Illustration (Dummy Structure) */}
          <div className="relative mt-16 lg:mt-0 lg:ml-10">
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-2xl bg-gradient-to-br from-brand-purple/5 to-brand-pink/5 border border-white glass">
              {/* Dummy Abstract Content to represent an image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8 animate-float">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-tr from-brand-purple to-brand-pink rounded-full blur-2xl opacity-60 animate-pulse mb-6 shadow-glow-pink"></div>
                  <h3 className="text-3xl font-extrabold text-gray-800 mb-3 tracking-tight">SkillSakhi Platform</h3>
                  <p className="text-gray-500 font-medium">Interactive Learning Dashboard Preview</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-10 -left-8 glass-card p-4 rounded-2xl flex items-center gap-4 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="bg-brand-pink/15 p-3 rounded-xl text-brand-pink">
                  <BookOpen size={24} />
                </div>
                <div>
                  <div className="font-extrabold text-gray-900 text-lg">500+</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Active Courses</div>
                </div>
              </div>

              <div className="absolute bottom-10 -right-8 glass-card p-4 rounded-2xl flex items-center gap-4 animate-float" style={{ animationDelay: '1.2s' }}>
                <div className="bg-brand-purple/15 p-3 rounded-xl text-brand-purple">
                  <Users size={24} />
                </div>
                <div>
                  <div className="font-extrabold text-gray-900 text-lg">Community</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Daily Mentorship</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
