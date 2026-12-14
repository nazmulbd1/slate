import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaPinterestP } from "react-icons/fa";
import { HiOutlineCube, HiMenu, HiX } from "react-icons/hi";
import Container from "./layouts/Container";
import logo from "../assets/images/logo.webp"
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "Company", to: "/Company" },
  { label: "Product", to: "/product" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
       <>
        <div className=" bg-[#002E25] text-white font-inter">
         <Container>
              <div className="flex flex-col gap-2 py-3 px-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
            <HiOutlineCube className="w-4 h-4 shrink-0" />
            <span className=" text-[14px]">Slate 2.0 is here — smarter, faster, and built for performance.</span>
              </div>
          <div className="hidden sm:flex items-center gap-4 ">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:opacity-80 border border-gray-500 rounded-full p-1">
              <FaFacebookF className="w-4 h-4 " />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:opacity-80 border border-gray-500 rounded-full p-1 ">
              <FaInstagram className="w-4 h-4" />
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram" className="hover:opacity-80 border border-gray-500 rounded-full p-1">
              <FaTelegramPlane className="w-4 h-4" />
            </a>
            <a href="https://www.pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest" className="hover:opacity-80 border border-gray-500 rounded-full p-1">
              <FaPinterestP className="w-4 h-4 " />
            </a>
          </div>
              </div>
         </Container>
        </div>

     <div className=" border-b border-gray-100">
      <Container className="w-full font-inter">
      {/* Main navigation */}
      <nav className="bg-white">
        <div className="flex items-center justify-between px-6 py-5">
          {/* Logo */}
         <div className="flex items-center gap-6 lg:gap-18">
            <Link to='/'>
              <img src={logo} alt="logo" />
            </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 primaryTxt ">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `hover:text-black transition-colors ${isActive ? "text-black font-semibold" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
         </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              <Link to='/login' className="px-5 py-2.5 text-sm font-medium text-primary border cursor-pointer border-primary rounded-full hover:bg-gray-50 transition-colors">
                Sign in
              </Link>
              <Link to='/registration' className="px-5 py-2.5 cursor-pointer text-sm font-medium text-white bg-[#002E25] rounded-full hover:bg-[#003d30] transition-colors">
                Sign up for free
              </Link>
            </div>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="md:hidden p-2 text-[#002E25]"
            >
              {open ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {open && (
          <div className="md:hidden border-t border-gray-100 px-6 py-4">
            <div className="flex flex-col gap-4 primaryTxt">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `hover:text-black transition-colors ${isActive ? "text-black font-semibold" : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="flex flex-col gap-3 mt-5">
              <Link to='/login' onClick={closeMenu} className="px-5 py-2.5 text-sm font-medium text-center text-primary border border-primary rounded-full hover:bg-gray-50 transition-colors">
                Sign in
              </Link>
              <Link to='/registration' onClick={closeMenu} className="px-5 py-2.5 text-center text-sm font-medium text-white bg-[#002E25] rounded-full hover:bg-[#003d30] transition-colors">
                Sign up for free
              </Link>
            </div>
          </div>
        )}
      </nav>
    </Container>
     </div>
       </>
  );
}


export default Navbar
