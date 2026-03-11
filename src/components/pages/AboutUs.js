import React from "react";
import { useTranslation } from "react-i18next";
import WhatWeDo from "../section/WhatWeDo";
import OurExpertise from "../section/OurExpertise";

export default function AboutUs() {
    const { t } = useTranslation();

    return (
        <>
            {/* Page Hero */}
            <section className="relative py-32 md:py-40 bg-about bg-cover bg-center bg-no-repeat">
                <div className="absolute inset-0 bg-black/50" />
                <div className="container relative z-10">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#E9B22C] tracking-tight">
                        {t("about.hero_title")}
                    </h1>
                </div>
            </section>

            {/* Who We Are Section */}
            <section className="py-16 md:py-24 bg-[#f9f7f3]">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
                        {/* Content */}
                        <div className="space-y-8 order-2 lg:order-1">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#E9B22C]">
                                {t("about.who_we_are.title")}
                            </h2>

                            <div className="space-y-5 text-[#2F2F2D] text-base md:text-lg leading-relaxed">
                                <p>{t("about.who_we_are.paragraph_1")}</p>
                                <p>{t("about.who_we_are.paragraph_2")}</p>
                                <p>{t("about.who_we_are.paragraph_3")}</p>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="order-1 lg:order-2">
                            <div className="relative rounded-xl overflow-hidden shadow-2xl">
                                <img
                                    src={require("../../assets/images/about-page-section.svg").default}
                                    alt={t("about.who_we_are.image_alt")}
                                    className="w-full h-auto object-cover aspect-video lg:aspect-auto"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reusable Sections */}
            <OurExpertise />
            <WhatWeDo />
        </>
    );
}