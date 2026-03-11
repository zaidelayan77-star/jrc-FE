import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#2F2F2D] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-start gap-12 pb-8 border-b border-white/20">
          {/* Logo */}
          <div className="w-full lg:w-[30%]">
            <img
              src={require("../../assets/logo/logo.svg").default}
              alt="Aljurf Road Contracting Logo"
              className="h-20 w-auto"
            />
          </div>

          {/* Links & Contact */}
          <div className="w-full lg:w-[70%] grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold">{t("footer.quick_links")}</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.home")}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.about_us")}
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.our_services")}
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.projects")}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/80 hover:text-white text-sm transition-colors">
                    {t("footer.contact_us")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold">{t("footer.contact")}</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <MapPin className="text-white/80 flex-shrink-0 mt-0.5" size={18} />
                  <a
                    href="https://maps.app.goo.gl/z7M1waREeLS9aBkW6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-white text-sm transition-colors"
                  >
                    {t("footer.address")}
                  </a>
                </li>
                <li className="flex gap-3 items-center">
                  <Phone className="text-white/80 flex-shrink-0" size={18} />
                  <a
                    href="tel:+97128784423"
                    className="text-white/80 hover:text-white text-sm transition-colors"
                  >
                    {t("footer.phone")}
                  </a>
                </li>
                <li className="flex gap-3 items-center">
                  <Mail className="text-white/80 flex-shrink-0" size={18} />
                  <a
                    href="mailto:Info@aljurfcontracting.com"
                    className="text-white/80 hover:text-white text-sm transition-colors break-all"
                  >
                    {t("footer.email")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#E9B22C] py-3 text-center">
        <p className="text-sm text-white/80">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}