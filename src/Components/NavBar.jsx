import React, { useEffect, useState } from 'react';
import { Link } from "react-scroll";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  // Smooth scroll handler to scroll to the section by id
  const handleSmoothScroll = (event, id) => {
    event.preventDefault(); // Prevent default anchor link jump
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false); // Close menu on mobile after click
    }
  };

  return (
    <div
      className={`flex justify-between items-center px-6 md:px-[120px] fixed top-0 left-0 h-[72px] w-screen duration-200 ${scrolled ? 'bg-white' : 'bg-transparent'
        } z-[100]`}
    >
      {/* Logo */}
      <h1
        className={`block relative text-[28px] md:text-[35px] ${scrolled ? 'text-primary-orange' : 'text-white'
          } duration-300`}
      >
        Banker
      </h1>

      {/* Hamburger button (only on small screens) */}
      <div className="flex md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl focus:outline-none"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <i
              className={`ri-close-line ${scrolled ? "text-primary-orange" : "text-white"
                }`}
            ></i>
          ) : (
            <i
              className={`ri-menu-line ${scrolled ? "text-primary-orange" : "text-white"
                }`}
            ></i>
          )}
        </button>
      </div>

      {/* Menu items */}
      <div
        className={`${menuOpen ? "flex" : "hidden"
          } absolute md:static top-[72px] left-0 w-full md:w-auto flex-col md:flex md:flex-row 
        justify-center items-start md:items-center gap-5 md:gap-10 
        px-6 py-5 md:p-0 
        ${scrolled ? "bg-white md:bg-transparent" : "bg-black/90 md:bg-transparent"} 
        md:h-full duration-300`}
      >
        <Link
          to="hero"
          smooth={true}
          spy={true}
          duration={500}
          activeClass="text-primary-orange"
          onClick={(e) => handleSmoothScroll(e, "hero")}
          className={`font-Poppins text-[15px] cursor-pointer duration-300 ${scrolled ? "text-black hover:text-primary-orange" : "text-white/80 hover:text-white"
            }`}
        >
          Home
        </Link>

        <div className="flex flex-col md:flex-row justify-center items-start md:items-center h-full group relative w-full md:w-auto">
          <div className="flex items-center">
            <Link
              to="about"
              smooth={true}
              spy={true}
              duration={500}
              activeClass="text-primary-orange"
              onClick={(e) => handleSmoothScroll(e, "about")}
              className={`font-Poppins text-[15px] cursor-pointer duration-300 ${scrolled ? "text-black group-hover:text-primary-orange" : "text-white/80 group-hover:text-white"
                }`}
            >
              About Us
            </Link>
            <i
              className={`ri-arrow-down-s-line ml-1 duration-300 ${scrolled ? "text-black group-hover:text-primary-orange" : "text-white/80 group-hover:text-white"
                }`}
            ></i>
          </div>

          {/* Dropdown */}
          <div className="hidden md:absolute w-52 bg-white top-full left-0 z-20 group-hover:block">
            <span className="block h-[3px] w-full bg-primary-orange"></span>
            {["Team", "Pricings", "FAQ", "Gallery", "Testimonials"].map((item) => (
              <div
                key={item}
                className="hover:bg-black/10 px-5 py-3 cursor-pointer"
                onClick={(e) => handleSmoothScroll(e, item.toLowerCase())}
                role="link"
                tabIndex={0}
                onKeyPress={(e) => e.key === "Enter" && handleSmoothScroll(e, item.toLowerCase())}
              >
                <h3 className="text-[17px] text-black/75">{item}</h3>
              </div>
            ))}

            {/* More Links with Submenu */}
            <div className="relative group/submenu">
              <div className="hover:bg-black/10 px-5 py-2 cursor-pointer">
                <h3 className="text-[17px] text-black/75 group-hover/submenu:text-primary-orange">
                  More Links
                </h3>
              </div>
              <div className="hidden absolute top-0 left-full w-52 bg-white z-30 group-hover/submenu:block">
                {["Menu 1", "Menu 2", "Menu 3"].map((menu) => (
                  <div
                    key={menu}
                    className="hover:bg-black/10 px-5 py-3 cursor-pointer"
                    onClick={(e) => handleSmoothScroll(e, menu.toLowerCase().replace(/\s/g, ""))}
                    role="link"
                    tabIndex={0}
                    onKeyPress={(e) => e.key === "Enter" && handleSmoothScroll(e, menu.toLowerCase().replace(/\s/g, ""))}
                  >
                    <h3 className="text-[17px] text-black/75">{menu}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Link
          smooth={true}
          spy={true}
          duration={500}
          activeClass="text-primary-orange"
          to="blogs"
          onClick={(e) => handleSmoothScroll(e, "blogs")}
          className={`font-Poppins text-[15px] cursor-pointer duration-300 ${scrolled ? "text-black hover:text-primary-orange" : "text-white/80 hover:text-white"
            }`}
        >
          Blog
        </Link>

        <Link
          smooth={true}
          spy={true}
          duration={500}
          activeClass="text-primary-orange"
          to="contact"
          onClick={(e) => handleSmoothScroll(e, "contact")}
          className={`font-Poppins text-[15px] cursor-pointer duration-300 ${scrolled ? "text-black hover:text-primary-orange" : "text-white/80 hover:text-white"
            }`}
        >
          Contact
        </Link>

        <div
          className={`flex justify-center items-center gap-3 duration-300 ${scrolled ? "text-black" : "text-white/80"
            }`}
        >
          <i
            className={`ri-facebook-fill text-lg cursor-pointer duration-300 ${scrolled ? "hover:text-primary-orange" : "hover:text-white"
              }`}
          ></i>
          <i
            className={`ri-twitter-fill text-lg cursor-pointer duration-300 ${scrolled ? "hover:text-primary-orange" : "hover:text-white"
              }`}
          ></i>
          <i
            className={`ri-linkedin-fill text-lg cursor-pointer duration-300 ${scrolled ? "hover:text-primary-orange" : "hover:text-white"
              }`}
          ></i>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
