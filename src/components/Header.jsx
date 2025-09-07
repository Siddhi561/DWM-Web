import Logo from "@/Logo/web-logo.png"; //local logo img
import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { QuoteModal } from "@/components/QuoteModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { servicesData } from "@/data/services";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Pricing", path: "/pricing" },
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  // const logoUrl = "https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/45b26a78c9e0e07b9150aa38b80ee276.png";

  const logoUrl = Logo;

  const activeLinkStyle = "text-brand-orange font-semibold";
  const inactiveLinkStyle =
    "hover:text-brand-orange transition-colors duration-300";

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMobileMenuOpen(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  const ServicesDropdown = () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-brand-orange transition-colors duration-300">
        Services <ChevronDown className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {servicesData.map((service) => (
          <DropdownMenuItem key={service.id} asChild>
            <Link
              to={service.path}
              className="flex items-center gap-2 py-2 hover:text-brand-orange transition-colors"
            >
              {React.cloneElement(service.icon, { className: "h-4 w-4" })}
              {service.title}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3 }}
        className={`fixed w-full top-0 left-0 z-50 bg-brand-black text-brand-white shadow-lg transform`}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img
              src={logoUrl}
              alt="DigiWebMark Logo"
              className="h-12 md:h-10 mr-3"
            />
          </Link>

          <nav className="hidden md:flex space-x-6 items-center">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${
                  isActive ? activeLinkStyle : inactiveLinkStyle
                } text-sm font-medium`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `${
                  isActive ? activeLinkStyle : inactiveLinkStyle
                } text-sm font-medium`
              }
            >
              Projects
            </NavLink>
            <ServicesDropdown />
            {navLinks.slice(2).map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `${
                    isActive ? activeLinkStyle : inactiveLinkStyle
                  } text-sm font-medium`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              className="bg-brand-orange hover:bg-opacity-80 text-brand-white font-accent rounded-md"
              size="sm"
            >
              <a href="tel:+919588101459" className="flex items-center gap-2">
                <Phone size={16} />
                Call an Expert
              </a>
            </Button>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-white hover:bg-brand-soft-black"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-brand-black w-full shadow-xl"
            >
              <nav className="flex flex-col space-y-2 p-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-2 px-3 rounded-md text-base ${
                        isActive ? activeLinkStyle : inactiveLinkStyle
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <div className="pt-2">
                  <p className="px-3 py-2 text-sm font-semibold text-brand-orange">
                    Services
                  </p>
                  {servicesData.map((service) => (
                    <Link
                      key={service.id}
                      to={service.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 px-6 text-sm hover:text-brand-orange transition-colors"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
                <Button
                  asChild
                  className="bg-brand-orange hover:bg-opacity-80 text-brand-white font-accent w-full mt-4"
                >
                  <a
                    href="tel:+919588101459"
                    className="flex items-center justify-center gap-2"
                  >
                    <Phone size={20} />
                    Call an Expert
                  </a>
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      <div className="h-[72px]" />{" "}
      {/* Spacer to prevent content from jumping */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
};

export default Header;
