import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from "react-i18next";
import projectsData from "../data/projectsData";

export default function ProjectsSection() {
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);

    const itemsPerPage = 3;
    const maxIndex = Math.max(0, projectsData.length - itemsPerPage);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    };

    return (
        <section className="bg-[#f9f7f3] py-16 md:py-24">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-14">
                    <h2 className="text-[2.5rem] font-bold text-[#2F2F2D] mb-4">
                        {t("home.projects.section_title")}
                    </h2>
                    <p className="text-[#E9B22C] text-lg font-medium uppercase tracking-wider">
                        {t("home.projects.subtitle")}
                    </p>
                </div>

                {/* Slider */}
                <div className="relative max-w-7xl mx-auto">
                    {/* Prev/Next Buttons */}
                    <button
                        onClick={prevSlide}
                        className="d-none absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-20 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all duration-300"
                        aria-label={t("home.projects.prev")}
                    >
                        <ChevronLeft className="w-7 h-7 text-[#2F2F2D]" />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="d-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-20 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all duration-300"
                        aria-label={t("home.projects.next")}
                    >
                        <ChevronRight className="w-7 h-7 text-[#2F2F2D]" />
                    </button>

                    {/* Cards Container */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
                        >
                            {projectsData.map((project) => (
                                <div
                                    key={project.id}
                                    className="w-full md:w-1/3 flex-shrink-0 px-4"
                                >
                                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                                        <div className="relative h-80 overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={t(project.titleKey)}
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

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-3 mt-12">
                        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`transition-all duration-300 ${currentIndex === index
                                    ? 'w-12 h-3 bg-[#E9B22C] rounded-full'
                                    : 'w-3 h-3 bg-gray-400 rounded-full hover:bg-gray-600'
                                    }`}
                                aria-label={t("home.projects.go_to_slide", { number: index + 1 })}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}