import React from "react";
import { useTranslation } from "react-i18next";

export default function WhatWeDo() {
    const { t } = useTranslation();

    const services = [
        {
            titleKey: "whatwedo.services.1.title",
            descriptionKey: "whatwedo.services.1.description"
        },
        {
            titleKey: "whatwedo.services.2.title",
            descriptionKey: "whatwedo.services.2.description"
        },
        {
            titleKey: "whatwedo.services.3.title",
            descriptionKey: "whatwedo.services.3.description"
        },
        {
            titleKey: "whatwedo.services.4.title",
            descriptionKey: "whatwedo.services.4.description"
        },
        {
            titleKey: "whatwedo.services.5.title",
            descriptionKey: "whatwedo.services.5.description"
        },
        {
            titleKey: "whatwedo.services.6.title",
            descriptionKey: "whatwedo.services.6.description"
        }
    ];

    return (
        <section className="bg-white py-16 px-6 md:px-12 lg:px-20">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#E9B22C] mb-4">
                        {t("whatwedo.main_title")}
                    </h2>
                    <p className="text-gray-700 text-sm md:text-base max-w-4xl leading-relaxed">
                        {t("whatwedo.intro")}
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div key={index} className="flex">
                            {/* Black left border */}
                            <div className="w-3 bg-black flex-shrink-0"></div>

                            {/* Yellow card content */}
                            <div className="bg-[#E9B22C] p-6 flex-1">
                                <h3 className="text-[#2F2F2D] font-bold text-lg mb-4 leading-tight">
                                    • {t(service.titleKey)}
                                </h3>
                                <p className="text-[#2F2F2D] text-sm leading-relaxed">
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