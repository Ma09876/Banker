import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#343a40] px-5 sm:px-24 lg:px-[150px] py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        {/* About Us */}
        <div className="flex flex-col flex-1">
          <h2 className="text-white text-lg font-semibold mb-3">About us</h2>
          <p className="text-white/70 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque facere laudantium magnam voluptatum autem. Amet aliquid nesciunt veritatis aliquam.
          </p>
        </div>

        {/* Quick Links */}
        <nav className="flex flex-col flex-1">
          <div className='block'>
            <h2 className="text-white text-lg font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2">
              {['Terms', 'Policy', 'About Us', 'Services', 'Testimonials'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-white/70 underline hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}

            </ul>
          </div>
        </nav>

        {/* Socials */}
        <div className="flex flex-col flex-1">
          <h2 className="text-white text-lg font-semibold mb-3">Follow us</h2>
          <div className="flex space-x-6">
            <a href="#" aria-label="Facebook" className="text-white/80 text-xl hover:text-white transition cursor-pointer">
              <i className="ri-facebook-fill"></i>
            </a>
            <a href="#" aria-label="Instagram" className="text-white/80 text-xl hover:text-white transition cursor-pointer">
              <i className="ri-instagram-fill"></i>
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white/80 text-xl hover:text-white transition cursor-pointer">
              <i className="ri-linkedin-fill"></i>
            </a>
            <a href="#" aria-label="Twitter" className="text-white/80 text-xl hover:text-white transition cursor-pointer">
              <i className="ri-twitter-fill"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-white/20 my-12" />

      {/* Copyright */}
      <p className="text-center text-white/50 text-sm">
        © 2025 All rights reserved | This template is made with ❤️ by Colorlib
      </p>
    </footer>
  );
};

export default Footer;
