import React from "react";
import { useTranslation } from "react-i18next";

export default function AboutSection() {
    const { t } = useTranslation();

    return (
        <section className="relative bg-[#f9f7f3] py-[40px] overflow-hidden">
            <div className="absolute left-0 top-0 w-2 md:w-3 h-full bg-[#E9B22C]"></div>

            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-[#E9B22C] text-3xl md:text-4xl font-bold">
                            {t("home.about.title")}
                        </h2>

                        <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
                            <p>
                                {t("home.about.paragraph_1")}
                            </p>

                            <p>
                                {t("home.about.paragraph_2")}
                            </p>

                            <p>
                                {t("home.about.paragraph_3")}
                            </p>
                        </div>

                        <button className="bg-[#E9B22C] text-white px-8 py-3 rounded hover:bg-[#d4a027] transition-colors duration-200 font-semibold mt-4">
                            {t("home.about.read_more")}
                        </button>
                    </div>

                    <div className="relative flex justify-end items-center">
                        <div className="relative w-full max-w-md lg:max-w-lg">
                            <div className="d-none absolute -bottom-7 z-[100] right-0 w-[60%] h-[365px] overflow-hidden rounded-lg shadow-xl z-10">
                                <img
                                    src={require("../../assets/images/about-home-section.svg").default}
                                    alt="Construction site"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-[#E9B22C] opacity-40"></div>
                            </div>

                            <div className="w-100 relative w-[75%] h-[480px] overflow-hidden rounded-lg shadow-2xl z-20">
                                <img
                                    src={require("../../assets/images/about-home-section.svg").default}
                                    alt="Road construction"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}