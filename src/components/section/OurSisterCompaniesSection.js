import React from "react";
import { useTranslation } from "react-i18next";
import companies from "../data/companies";

export default function OurSisterCompaniesSection() {
    const { t } = useTranslation();

    return (
        <section className="bg-[#f9f7f3] py-16 md:py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-[#E9B22C] text-3xl md:text-4xl font-bold mb-4">
                        {t("sister_companies.section_title")}
                    </h2>
                    <p className="text-gray-700 text-sm md:text-base max-w-4xl mx-auto">
                        {t("sister_companies.description")}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
                    {companies.map((company) => (
                        <div
                            key={company.id}
                            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
                        >
                            <div className="relative h-56 md:h-64 bg-[#2F2F2D] overflow-hidden flex-shrink-0">
                                <img
                                    src={company.image}
                                    alt={t(company.nameKey)}
                                    className="w-full h-full object-cover opacity-40 hover:opacity-60 transition-opacity duration-500"
                                />
                            </div>

                            <div className="bg-[#E9B22C] px-6 py-8 flex items-center justify-center flex-grow">
                                <h3 className="text-[#2F2F2D] font-bold text-base md:text-lg text-center leading-tight whitespace-pre-line">
                                    {t(company.nameKey)}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}