import React from 'react';
import FeatureCard from '../components/FeatureCard';
import { GraduationCap, Briefcase, HeartHandshake, Globe2, ShieldCheck, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Skill Exchange",
      description: "Trade your expertise for someone else's. Teach coding, learn marketing—completely free of cost.",
      color: "purple"
    },
    {
      icon: HeartHandshake,
      title: "1-on-1 Mentorship",
      description: "Connect with experienced women leaders who provide guidance, support, and career advice.",
      color: "pink"
    },
    {
      icon: Briefcase,
      title: "Career Opportunities",
      description: "Access exclusive job boards, freelance gigs, and opportunities posted by women-led businesses.",
      color: "orange"
    },
    {
      icon: Globe2,
      title: "Global Networking",
      description: "Expand your professional circle globally. Meet like-minded women from diverse industries.",
      color: "purple"
    },
    {
      icon: ShieldCheck,
      title: "Safe Environment",
      description: "A secure, verified, women-only space where you can share ideas without hesitation or judgment.",
      color: "pink"
    },
    {
      icon: Zap,
      title: "Interactive Workshops",
      description: "Participate in weekly live sessions, hackathons, and webinars hosted by industry experts.",
      color: "orange"
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm mb-3">Why Choose SkillSakhi</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-pink">thrive</span>
          </h3>
          <p className="text-lg text-gray-600">
            We provide the tools, community, and platform for women to empower each other through shared knowledge and mutual support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
