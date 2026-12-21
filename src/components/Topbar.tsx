import { useState } from "react";
import { NavLogo } from "@/components/NavLogo"
import { NavMenu } from "@/components/ui/NavMenu"

export const Topbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header 
      className="
        flex 
        justify-between 
        items-center 
        px-4 
        py-6 
        bg-[#121212] 
        bg-opacity-80 
        backdrop-blur-xs 
        sticky 
        top-0 
        z-100 
        border-b-2 
        border-b-(--metallic-blue) 
        border-solid 
        shadow-md
      "
      >
      <NavLogo />

      {/* Desktop Menu */}
      <div className="hidden md:flex">
        <NavMenu />
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden z-20 text-kairos-cyan"
        onClick={toggleMenu}
        aria-label={menuOpen ? "Close Menu" : "Open Menu"}
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {menuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-24 right-0 left-0 p-2 bg-black bg-opacity-80 transition-all duration-300 ease-in-out ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{
          clipPath: menuOpen
            ? "circle(100% at center)"
            : "circle(0% at top right)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-1/2 text-white space-y-8">
          <NavMenu mobile onClick={() => setMenuOpen(false)} />
        </div>
      </div>
    </header>
  )
}