import React from "react";
import { useTranslation } from "react-i18next";

export default function IsoCertificatesSection() {
    const { t } = useTranslation();

    const certificates = [
        {
            id: 1,
            image: require("../../assets/images/1.jpeg"),
            titleKey: "home.iso.list.1.title",
            subtitleKey: "home.iso.list.1.subtitle"
        },
        {
            id: 2,
            image: require("../../assets/images/2.jpeg"),
            titleKey: "home.iso.list.2.title",
            subtitleKey: "home.iso.list.2.subtitle"
        },
        {
            id: 3,
            image: require("../../assets/images/3.jpeg"),
            titleKey: "home.iso.list.3.title",
            subtitleKey: "home.iso.list.3.subtitle"
        },
        {
            id: 4,
            image: require("../../assets/images/4.jpeg"),
            titleKey: "home.iso.list.4.title",
            subtitleKey: "home.iso.list.4.subtitle"
        }
    ];

    return (
        <section className="bg-[#f9f7f3] py-16 md:py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-[#E9B22C] text-3xl md:text-4xl font-bold mb-6">
                        {t("home.iso.section_title")}
                    </h2>

                    <div className="max-w-5xl mx-auto space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
                        <p>
                            {t("home.iso.paragraph_1")}
                        </p>
                        <p>
                            {t("home.iso.paragraph_2")}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
                    {certificates.map((cert) => (
                        <div
                            key={cert.id}
                            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
                        >
                            <div className="relative h-64 overflow-hidden bg-gray-50">
                                <img
                                    src={cert.image}
                                    alt={t(cert.titleKey)}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="bg-[#E9B22C] px-6 py-8 flex flex-col justify-center items-center text-center flex-1">
                                <h3 className="text-[#2F2F2D] font-bold text-base md:text-lg leading-tight">
                                    {t(cert.titleKey)}
                                </h3>
                                <p className="text-gray-800 text-xs md:text-sm font-medium mt-2 uppercase tracking-wider">
                                    {t(cert.subtitleKey)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}