import React from "react";
import { useTranslation } from "react-i18next";

export default function WhatWeOffer() {
    const { t } = useTranslation();

    const services = [
        { number: "01", titleKey: "offer.services.1.title", descriptionKey: "offer.services.1.description", image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=600&h=400&fit=crop" },
        { number: "02", titleKey: "offer.services.2.title", descriptionKey: "offer.services.2.description", image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=600&h=400&fit=crop" },
        { number: "03", titleKey: "offer.services.3.title", descriptionKey: "offer.services.3.description", image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&h=400&fit=crop" },
        { number: "04", titleKey: "offer.services.4.title", descriptionKey: "offer.services.4.description", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop" },
        { number: "05", titleKey: "offer.services.5.title", descriptionKey: "offer.services.5.description", image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&h=400&fit=crop" },
        { number: "06", titleKey: "offer.services.6.title", descriptionKey: "offer.services.6.description", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop" }
    ];

    return (
        <section className="relative py-[40px]">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#E9B22C] mb-6">
                        {t("offer.main_title")}
                    </h2>
                    <p className="text-gray-700 text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
                        {t("offer.intro")}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={t(service.titleKey)}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-6 right-6 bg-[#E9B22C] text-[#2F2F2D] font-black text-3xl px-5 py-3 rounded-lg shadow-lg">
                                    {service.number}
                                </div>
                            </div>

                            <div className="bg-[#E9B22C] p-8 flex flex-col justify-center flex-grow">
                                <h3 className="text-[#2F2F2D] font-bold text-lg uppercase tracking-wide mb-4">
                                    {t(service.titleKey)}
                                </h3>
                                <p className="text-gray-800 text-base leading-relaxed">
                                    {t(service.descriptionKey)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}