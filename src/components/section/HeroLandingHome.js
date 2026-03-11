import React from "react";
import { useTranslation } from "react-i18next";

export default function HeroLandingHome() {
    const { t } = useTranslation();

    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={require("../../assets/images/landinghome.svg").default}
                    alt="Construction excavator"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            </div>

            {/* Content Container */}
            <div className="relative h-full flex items-center px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto w-full">
                    {/* Golden Border Box */}
                    <div className="border-4 border-yellow-500 p-8 md:p-12 lg:p-16 max-w-2xl">
                        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                            {t("home.hero.title_line1")}
                            <br />
                            <span className="text-yellow-500">{t("home.hero.title_line2")}</span>
                        </h1>
                        <p className="text-yellow-500 text-lg md:text-xl font-semibold mb-4">
                            {t("home.hero.subtitle")}
                        </p>
                        <p className="text-white text-sm md:text-base leading-relaxed">
                            {t("home.hero.description")}
                        </p>
                    </div>
                </div>
            </div>

            {/* Optional: Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg
                    className="w-6 h-6 text-yellow-500"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </div>
        </section>
    );
}