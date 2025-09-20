import React from 'react';
import NavBar from '../Components/NavBar';
import HeroSection from '../Components/HeroSection';
import Features from '../Components/Features';
import Points from '../Components/Points';
import AboutUs from '../Components/AboutUs';
import Team from '../Components/Team';
import Gallery from '../Components/Gallery';
import HowItWorks from '../Components/HowItWorks';
import OurServices from '../Components/OurServices';
import Testimonials from '../Components/Testimonials';
import Pricings from '../Components/Pricings';
import Faq from '../Components/Faq';
import SectionContent from '../Components/SectionContent';
import Blogs from '../Components/Blogs';
import ContactUs from '../Components/ContactUs';
import Footer from '../Components/Footer';

const LandingPage = () => {
  return (
    <>
      {/* Fixed Navbar */}
      <NavBar />

      {/* Main Page Wrapper */}
      <div className="relative min-h-screen w-full box-border font-sans overflow-x-hidden">
        {/* Hero Section (full screen height) */}
        <section id="hero">
          <HeroSection />
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20">
          <Features />
        </section>

        {/* Points Section */}
        <section id="points" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-50">
          <Points />
        </section>

        {/* About Us */}
        <section id="about" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20">
          <AboutUs />
        </section>

        {/* Team */}
        <section id="team" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-white">
          <Team />
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20">
          <Gallery />
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-50">
          <HowItWorks />
        </section>

        {/* Our Services */}
        <section id="services" className="">
          <OurServices />
        </section>

        {/* Testimonials */}
        <section id="testimonials" className=" bg-gray-100">
          <Testimonials />
        </section>

        {/* Pricings */}
        <section id="pricings" >
          <Pricings />
        </section>

        {/* FAQ */}
        <section id="faq" className=" bg-gray-50">
          <Faq />
        </section>

        {/* Section Content (extra content block) */}
        <section id="section-content" className="py-12 px-4 sm:px-6 md:px-12 ">
          <SectionContent />
        </section>

        {/* Blogs */}
        <section id="blogs" className="py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-100">
          <Blogs />
        </section>

        {/* Contact Us */}
        <section id="contact">
          <ContactUs />
        </section>

        {/* Footer */}
        <footer id="footer">
          <Footer />
        </footer>
      </div>
    </>
  );
};

export default LandingPage;
