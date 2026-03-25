import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
// Image assets naming logic according to your request
import collegeLogo from "../assets/college-name.png";
import tarcinlogo from "../assets/tarcinlogo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Unga Second Code content (unchanged)
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Teams", href: "#teams" },
    { name: "Mentor", href: "#mentor" },
    { name: "Judges", href: "#judges" },
    { name: "Departments", href: "#department" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // First code transition threshold (50)
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500
      ${scrolled 
        ? "bg-[#004aad] shadow-lg" 
        : "bg-white/80 backdrop-blur-md shadow-md"}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* LEFT SIDE - TARCIN LOGO */}
        <div className="flex items-center gap-3">
          <img
            src={tarcinlogo}
            className={`h-14 object-contain transition-all duration-300 ${
              scrolled ? "invert brightness-0" : ""
            }`}
            alt="Tarcin Logo"
          />
        </div>

        {/* DESKTOP MENU - First Code's Bold Styling & Hover Underline */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative group text-base font-bold tracking-wider py-2 transition-colors duration-300
              ${scrolled ? "text-white" : "text-gray-700 hover:text-[#004aad]"}`}
            >
              {link.name}
              {/* Animated underline from First Code */}
              <span
                className={`absolute bottom-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-300
                ${scrolled ? "bg-white" : "bg-[#004aad]"}`}
              ></span>
            </a>
          ))}
        </div>

        {/* RIGHT SIDE - COLLEGE LOGO & MOBILE BUTTON */}
        <div className="flex items-center gap-4">
          
          {/* First Code style logo container */}
          <div className="h-12 w-12 rounded-full overflow-hidden border border-gray-100 shadow-sm">
            <img
              src={collegeLogo}
              alt="College"
              className={`h-full w-full object-cover transition-all duration-300 ${
                scrolled ? "invert brightness-0" : ""
              }`}
            />
          </div>

          {/* MOBILE BUTTON */}
          <button
            className={`md:hidden outline-none transition-colors ${
              scrolled ? "text-white" : "text-gray-800"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28}/> : <Menu size={28}/>}
          </button>
        </div>
      </div>

      {/* MOBILE MENU - First Code's Smooth Transition Animation */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className={`flex flex-col items-center gap-6 py-6 shadow-inner ${
          scrolled ? "bg-[#003d8f]" : "bg-white"
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-bold tracking-wide transition-colors ${
                scrolled ? "text-white hover:text-gray-200" : "text-gray-800 hover:text-[#004aad]"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}