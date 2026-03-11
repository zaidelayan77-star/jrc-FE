import React from "react";
import { useTranslation } from "react-i18next";
import WhatWeOffer from "../section/WhatWeOffer";

export default function OurServices() {
    const { t } = useTranslation();

    return (
        <>
            <section className="relative py-[40px] bg-services">
                <div className="container h-full flex items-center">
                    <div className="relative z-40 text-[5rem] text-[#E9B22C] font-bold">
                        {t("services.hero_title")}
                    </div>
                </div>
            </section>

            <section className="relative bg-[#FAF8F5] py-[40px] h-[40vh]">
                <div className="container h-full flex flex-col justify-center">
                    <div className="text-[2rem] font-bold text-[#E9B22C]">
                        {t("services.page_title")}
                    </div>
                    <p className="text-[#2F2F2D]">
                        {t("services.intro")}
                    </p>
                </div>
            </section>

            <WhatWeOffer />
        </>
    );
}