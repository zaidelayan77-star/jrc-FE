import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Language from "../ui/Language";
import { Phone, Mail, Facebook, Linkedin } from "lucide-react";

export default function Header() {
  const { t } = useTranslation();
  const [isMenuActive, setIsMenuActive] = useState(false);

  const toggleMenu = () => setIsMenuActive((prev) => !prev);
  const closeMenu = () => setIsMenuActive(false);

  return (
    <header className="relative z-50 bg-[#2F2F2D] text-white shadow-lg">
      {/* Top Bar - Hidden on Mobile */}
      <div className="bg-[#E9B22C] py-2.5 hidden md:block">
        <div className="container mx-auto px-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-8">
            <a href="tel:+97128784423" className="flex items-center gap-2 hover:opacity-80 transition">
              <Phone size={18} />
              <span>{t("header.phone")}</span>
            </a>
            <a href="mailto:Info@aljurfcontracting.com" className="flex items-center gap-2 hover:opacity-80 transition">
              <Mail size={18} />
              <span>{t("header.email")}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link to="#" aria-label="Facebook" className="hover:opacity-80">
              <Facebook size={20} />
            </Link>
            <Link
              to="https://www.linkedin.com/company/al-jurf-road-contracting/?originalSubdomain=ae"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:opacity-80"
            >
              <Linkedin size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={closeMenu}>
          <img
            src={require("../../assets/logo/logo.svg").default}
            alt="Aljurf Road Contracting Logo"
            className="h-14 md:h-16 w-auto"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-[#E9B22C] font-semibold text-base">
            {[
              { to: "/", label: "header.nav.home" },
              { to: "/about", label: "header.nav.about" },
              { to: "/services", label: "header.nav.services" },
              { to: "/projects", label: "header.nav.projects" },
              { to: "/contact", label: "header.nav.contact" },
            ].map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    isActive
                      ? "text-white font-bold underline underline-offset-4"
                      : "hover:text-white transition"
                  }
                  onClick={closeMenu}
                >
                  {t(item.label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-4">
          <Language />
          <button
            onClick={toggleMenu}
            aria-label={t("header.toggle_menu")}
            className={`md:hidden relative w-8 h-8 flex flex-col justify-center gap-1.5 transition-all ${isMenuActive ? "active" : ""
              }`}
          >
            <span className={`block w-full h-0.5 bg-[#E9B22C] transition-all ${isMenuActive ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-full h-0.5 bg-[#E9B22C] transition-all ${isMenuActive ? "opacity-0" : ""}`} />
            <span className={`block w-full h-0.5 bg-[#E9B22C] transition-all ${isMenuActive ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuActive && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={closeMenu}
          />
          <nav className="absolute top-full left-0 right-0 bg-white shadow-2xl z-50 md:hidden">
            <ul className="py-6 px-8 flex flex-col gap-5 text-lg font-medium">
              {[
                { to: "/", label: "header.nav.home" },
                { to: "/about", label: "header.nav.about" },
                { to: "/services", label: "header.nav.services" },
                { to: "/projects", label: "header.nav.projects" },
                { to: "/contact", label: "header.nav.contact" },
              ].map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#E9B22C] font-bold"
                        : "text-gray-800 hover:text-[#E9B22C] transition"
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}