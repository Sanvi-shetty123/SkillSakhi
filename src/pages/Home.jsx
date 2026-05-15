import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import About from '../sections/About';
import Testimonials from '../sections/Testimonials';
import Footer from '../sections/Footer';


const Home = () => {

  return (

    <div className="min-h-screen font-sans scroll-smooth">

      <Navbar />

      <main>
        <Hero />
        <Features />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Home;