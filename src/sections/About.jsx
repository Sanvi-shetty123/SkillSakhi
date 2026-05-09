import React from 'react';
import Button from '../components/Button';
import { Target, TrendingUp, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-light relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-purple/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="glass-card rounded-3xl p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-glow-purple">
                  <div className="bg-brand-purple/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-brand-purple shadow-sm">
                    <Target size={24} />
                  </div>
                  <h4 className="font-extrabold text-gray-900 mb-2">Our Mission</h4>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">To create a world where every woman has access to the skills she needs.</p>
                </div>
                <div className="bg-gradient-to-br from-brand-purple to-brand-pink rounded-3xl p-6 shadow-glow-pink text-white transform hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 rounded-full blur-xl"></div>
                  <h4 className="font-extrabold text-3xl mb-1 relative z-10">100%</h4>
                  <p className="text-sm text-white/90 font-medium relative z-10">Women Led</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="glass-card rounded-3xl p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-glow-pink">
                  <div className="bg-brand-pink/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-brand-pink shadow-sm">
                    <TrendingUp size={24} />
                  </div>
                  <h4 className="font-extrabold text-gray-900 mb-2">Our Vision</h4>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">Bridging the gender gap in tech, business, and leadership globally.</p>
                </div>
                <div className="glass-card rounded-3xl p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-lg">
                  <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-orange-500 shadow-sm">
                    <Users size={24} />
                  </div>
                  <h4 className="font-extrabold text-gray-900 mb-2">Community</h4>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">A strong sisterhood supporting each other unconditionally.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm mb-3">About SkillSakhi</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Built by Women, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-pink">For Women</span>
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              SkillSakhi was born from a simple idea: women possess incredible skills, and when we share them, we all grow. We noticed a gap in traditional networking and learning platforms where women often felt unheard or unsafe.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Today, we are a thriving ecosystem where a marketing executive can learn Python from a software developer, while teaching her brand strategy in return. No money involved—just pure skill exchange.
            </p>
            <Button variant="primary">Read Our Full Story</Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
