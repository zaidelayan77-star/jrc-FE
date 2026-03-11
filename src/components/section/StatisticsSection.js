import React from "react";
import { useTranslation } from "react-i18next";

export default function StatisticsSection() {
    const { t } = useTranslation();

    return (
        <section className="relative bg-[#2F2F2D] py-[40px]">
            <div className="container px-4">
                {/* Title */}
                <div className="text-center mb-12">
                    <h2 className="text-[#E9B22C] text-2xl md:text-3xl font-semibold tracking-wide">
                        {t("stats.title")}
                    </h2>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    {/* Projects Completed */}
                    <div className="text-center">
                        <div className="text-white text-5xl md:text-6xl font-bold mb-3">
                            100+
                        </div>
                        <div className="text-white text-sm md:text-base font-light">
                            {t("stats.projects_completed")}
                        </div>
                    </div>

                    {/* Our Clients */}
                    <div className="text-center">
                        <div className="text-[#E9B22C] text-5xl md:text-6xl font-bold mb-3">
                            50+
                        </div>
                        <div className="text-white text-sm md:text-base font-light">
                            {t("stats.clients")}
                        </div>
                    </div>

                    {/* Branches */}
                    <div className="text-center">
                        <div className="text-white text-5xl md:text-6xl font-bold mb-3">
                            1
                        </div>
                        <div className="text-white text-sm md:text-base font-light">
                            {t("stats.branches")}
                        </div>
                    </div>

                    {/* Years Experience */}
                    <div className="text-center">
                        <div className="text-[#E9B22C] text-5xl md:text-6xl font-bold mb-3">
                            10
                        </div>
                        <div className="text-white text-sm md:text-base font-light">
                            {t("stats.years_experience")}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}