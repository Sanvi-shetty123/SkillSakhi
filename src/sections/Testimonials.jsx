import React from 'react';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "SkillSakhi changed my career trajectory. I learned React from an amazing mentor and was able to transition from marketing to frontend development in just 6 months.",
      author: "Priya Sharma",
      role: "Frontend Developer",
    },
    {
      quote: "The supportive environment here is unmatched. I taught financial literacy and learned graphic design. It's a beautiful community of women uplifting women.",
      author: "Aisha Patel",
      role: "Financial Analyst",
    },
    {
      quote: "As a founder, finding a safe space to ask 'silly' questions was hard. SkillSakhi provided me with mentors who guided me through fundraising and product strategy.",
      author: "Sarah Johnson",
      role: "Startup Founder",
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm mb-3">Success Stories</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Hear from our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-pink">Sisters</span>
          </h3>
          <p className="text-lg text-gray-600">
            Real stories from women who have transformed their careers and lives through the power of skill exchange.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
