import React from "react";
import { useTranslation } from "react-i18next";

export default function OurExpertise() {
    const { t } = useTranslation();

    return (
        <section className="bg-[#2F2F2D] text-white">
            {/* Our Expertise */}
            <div className="px-6 md:px-12 lg:px-20 py-12">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#E9B22C] mb-4">
                        {t("expertise.section_title")}
                    </h2>
                    <p className="text-gray-300 text-sm mb-6">
                        {t("expertise.intro")}
                    </p>

                    {/* Two column list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                        <ul className="space-y-2 text-sm">
                            <li className="text-[#E9B22C]">• {t("expertise.list.item1")}</li>
                            <li className="text-[#E9B22C]">• {t("expertise.list.item2")}</li>
                            <li className="text-[#E9B22C]">• {t("expertise.list.item3")}</li>
                        </ul>
                        <ul className="space-y-2 text-sm">
                            <li className="text-[#E9B22C]">• {t("expertise.list.item4")}</li>
                            <li className="text-[#E9B22C]">• {t("expertise.list.item5")}</li>
                            <li className="text-[#E9B22C]">• {t("expertise.list.item6")}</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="relative">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Yellow box with text */}
                    <div className="bg-[#E9B22C] text-black p-8 md:p-12 lg:p-16 flex items-center order-2 lg:order-1">
                        <div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                                {t("expertise.mission.title")}
                            </h2>
                            <p className="text-sm md:text-base leading-relaxed">
                                {t("expertise.mission.text")}
                            </p>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="order-1 lg:order-2">
                        <img
                            src={require("../../assets/images/MISSION.png")}
                            alt={t("expertise.mission.image_alt")}
                            className="w-full h-64 lg:h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Vision Section */}
            <div className="relative">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Image */}
                    <div>
                        <img
                            src={require("../../assets/images/VISION.png")}
                            alt={t("expertise.vision.image_alt")}
                            className="w-full h-64 lg:h-full object-cover"
                        />
                    </div>

                    {/* Yellow box with text */}
                    <div className="bg-[#E9B22C] text-black p-8 md:p-12 lg:p-16 flex items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                                {t("expertise.vision.title")}
                            </h2>
                            <p className="text-sm md:text-base leading-relaxed">
                                {t("expertise.vision.text")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}