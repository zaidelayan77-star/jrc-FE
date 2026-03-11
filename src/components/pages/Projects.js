import React from "react";
import { useTranslation } from "react-i18next";
import ProjectGallery from "../section/ProjectGallerySection";
import projectsData from "../data/projectsData";

export default function Projects() {
    const { t } = useTranslation();

    return (
        <>
            <section className="relative py-[40px] bg-contact">
                <div className="container h-full flex items-center">
                    <div className="relative z-40 text-[5rem] text-[#E9B22C] font-bold">
                        {t("projects.hero_title")}
                    </div>
                </div>
            </section>

            <section className="bg-[#f9f7f3] py-[40px]">
                <div className="container px-4">
                    <div className="text-center mb-14">
                        <h2 className="text-[2.5rem] font-bold text-[#2F2F2D] mb-4">
                            {t("projects.section_title")}
                        </h2>
                        <p className="text-[#E9B22C] text-lg font-medium uppercase tracking-wider">
                            {t("projects.section_subtitle")}
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-[20px]">
                        {projectsData.map((project) => (
                            <div
                                key={project.id}
                                className="w-100 w-[31%] flex-shrink-0 px-4"
                            >
                                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                                    <div className="relative h-80 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                        />
                                        <div className="absolute top-6 right-6 bg-[#E9B22C] text-[#2F2F2D] font-black text-2xl px-5 py-3 rounded-lg shadow-md">
                                            {project.number}
                                        </div>
                                    </div>

                                    <div className="bg-[#E9B22C] p-8 flex flex-col flex-grow">
                                        <h3 className="text-[#2F2F2D] font-bold text-lg uppercase tracking-wide mb-3">
                                            {t(project.titleKey)}
                                        </h3>
                                        <p className="text-gray-800 text-base leading-relaxed flex-grow">
                                            {t(project.companyKey)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ProjectGallery />
        </>
    );
}