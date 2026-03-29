import React, { useState, useEffect } from 'react'

import logo from "../assets/images/logo.png";
import searchIcon from "../assets/images/search-icon.png";
import cartIcon from "../assets/images/icon.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [classOpen, setClassOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => { setMenuOpen(false); setClassOpen(false) }

  const navLinks = ['About', 'Blog', 'Teacher Training', 'Pricing', 'Contact']
  const classItems = ['Hatha Yoga', 'Vinyasa Flow', 'Yin Yoga', 'Prenatal Yoga', 'Kids Yoga', 'Meditation']

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 h-[65px] sm:h-[70px] lg:h-[75px] flex items-center justify-between m-auto">

        {/* Logo */}
        <div className="flex-shrink-0 ml-[50px]">
          <img src={logo} alt="Pranava Yoga" className="h-[24px] sm:h-[26px] lg:h-[28px] object-contain" />
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-6 list-none m-0 p-0">
          <li>
            <a
              href="#home"
              onClick={() => setActiveLink('Home')}
              className={`text-[13px] xl:text-[14px] font-semibold px-4 py-2 rounded-md no-underline transition-colors ${activeLink === 'Home' ? 'bg-[#2d6a4f] text-white' : 'text-[#333] hover:text-[#2d6a4f]'}`}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={() => setActiveLink('About')}
              className={`text-[13px] xl:text-[14px] no-underline transition-colors ${activeLink === 'About' ? 'text-[#2d6a4f] font-semibold' : 'text-[#333] hover:text-[#2d6a4f]'}`}
            >
              About
            </a>
          </li>

          {/* Class Dropdown */}
          <li className="relative group">
            <a
              href="#class"
              onClick={() => setActiveLink('Class')}
              className={`text-[13px] xl:text-[14px] no-underline transition-colors flex items-center gap-1 ${activeLink === 'Class' ? 'text-[#2d6a4f] font-semibold' : 'text-[#333] hover:text-[#2d6a4f]'}`}
            >
              Class <span className="text-[11px]">▾</span>
            </a>
            <ul className="absolute top-full left-0 bg-white border border-gray-200 rounded-md min-w-[150px] py-2 list-none m-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 mt-2 shadow-lg">
              {classItems.map((item) => (
                <li key={item}>
                  <a href="#yoga" className="block px-4 py-2 text-[#333] text-sm hover:bg-[#2d6a4f] hover:text-white transition-colors no-underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </li>

          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                onClick={() => setActiveLink(link)}
                className={`text-[13px] xl:text-[14px] no-underline transition-colors whitespace-nowrap ${activeLink === link ? 'text-[#2d6a4f] font-semibold' : 'text-[#333] hover:text-[#2d6a4f]'}`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
          <button className="hidden sm:block bg-transparent border-none cursor-pointer p-1 hover:opacity-70 transition-opacity">
            <img src={searchIcon} alt="Search" className="w-4 h-4 lg:w-5 lg:h-5 object-contain" />
          </button>
          <button className="hidden sm:block bg-transparent border-none cursor-pointer p-1 hover:opacity-70 transition-opacity">
            <img src={cartIcon} alt="Cart" className="w-4 h-4 lg:w-8 lg:h-8 object-contain" />
          </button>
          <a
            href="#book"
            className="hidden md:inline-block bg-[#2d6a4f] hover:bg-[#1f4f3a] text-white text-[12px] lg:text-[14px] font-semibold px-3 lg:px-5 py-2 rounded-md no-underline transition-colors whitespace-nowrap"
          >
            Book a Class
          </a>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-[5px] cursor-pointer bg-transparent border-none ml-1 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <>
                <span className="w-5 h-0.5 bg-[#333] rounded block rotate-45 translate-y-[7px]"></span>
                <span className="w-5 h-0.5 bg-[#333] rounded block opacity-0"></span>
                <span className="w-5 h-0.5 bg-[#333] rounded block -rotate-45 -translate-y-[7px]"></span>
              </>
            ) : (
              <>
                <span className="w-5 h-0.5 bg-[#333] rounded block"></span>
                <span className="w-5 h-0.5 bg-[#333] rounded block"></span>
                <span className="w-5 h-0.5 bg-[#333] rounded block"></span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">
          <ul className="flex flex-col list-none m-0 p-0 px-4 py-3">
            <li>
              <a href="#home" onClick={closeMenu} className="block px-3 py-2.5 text-[14px] font-semibold text-[#2d6a4f] no-underline">Home</a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu} className="block px-3 py-2.5 text-[14px] text-[#333] hover:text-[#2d6a4f] no-underline">About</a>
            </li>

            {/* Mobile Class with sub items */}
            <li>
              <button
                className="w-full text-left px-3 py-2.5 text-[14px] text-[#333] hover:text-[#2d6a4f] bg-transparent border-none cursor-pointer flex items-center justify-between"
                onClick={() => setClassOpen(!classOpen)}
              >
                Class <span className="text-[11px]">{classOpen ? '▴' : '▾'}</span>
              </button>
              {classOpen && (
                <ul className="list-none m-0 pl-4 pb-1">
                  {classItems.map((item) => (
                    <li key={item}>
                      <a href="#yoga" onClick={closeMenu} className="block px-3 py-1.5 text-[13px] text-[#555] hover:text-[#2d6a4f] no-underline">{item}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  onClick={closeMenu}
                  className="block px-3 py-2.5 text-[14px] text-[#333] hover:text-[#2d6a4f] no-underline"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile bottom bar */}
          <div className="flex items-center gap-3 px-7 py-3 border-t border-gray-100">
            <button className="bg-transparent border-none cursor-pointer p-1 hover:opacity-70">
              <img src={searchIcon} alt="Search" className="w-5 h-5 object-contain" />
            </button>
            <button className="bg-transparent border-none cursor-pointer p-1 hover:opacity-70">
              <img src={cartIcon} alt="Cart" className="w-5 h-5 object-contain" />
            </button>
            <a href="#book" onClick={closeMenu} className="ml-auto bg-[#2d6a4f] text-white text-[13px] font-semibold px-4 py-2 rounded-md no-underline">
              Book a Class
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
