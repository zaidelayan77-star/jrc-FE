import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from "react-i18next";

export default function OurClientsSection() {
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const autoplayRef = useRef(null);

    const clients = [
        { id: 1, name: "Client 1", logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=300&h=300&fit=crop" },
        { id: 2, name: "Client 2", logo: "https://images.unsplash.com/photo-1599305446868-59e861c58c32?w=300&h=300&fit=crop" },
        { id: 3, name: "Client 3", logo: "https://images.unsplash.com/photo-1549923747-6e9c4992e9bc?w=300&h=300&fit=crop" },
        { id: 4, name: "Client 4", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=300&fit=crop" },
        { id: 5, name: "Client 5", logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=300&h=300&fit=crop" },
        { id: 6, name: "Client 6", logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=300&fit=crop" },
        { id: 7, name: "Client 7", logo: "https://images.unsplash.com/photo-1516321310764-9f3c956d8c8c?w=300&h=300&fit=crop" },
        { id: 8, name: "Client 8", logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=300&h=300&fit=crop" },
        { id: 9, name: "Client 9", logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=300&fit=crop" },
    ];

    const extendedClients = [...clients, ...clients, ...clients];
    const totalSlides = clients.length;

    useEffect(() => {
        autoplayRef.current = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % totalSlides);
        }, 3000);

        return () => clearInterval(autoplayRef.current);
    }, [totalSlides]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
        resetAutoplay();
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
        resetAutoplay();
    };

    const resetAutoplay = () => {
        clearInterval(autoplayRef.current);
        autoplayRef.current = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % totalSlides);
        }, 3000);
    };

    const handleMouseEnter = () => clearInterval(autoplayRef.current);
    const handleMouseLeave = () => resetAutoplay();

    return (
        <section className="bg-[#2F2F2D] py-16 md:py-24 relative overflow-hidden">
            {/* Gold accent bar */}
            <div className="absolute right-0 top-0 w-3 h-full bg-[#E9B22C]"></div>

            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#E9B22C] mb-6">
                        {t("home.clients.section_title")}
                    </h2>
                    <p className="text-white text-lg max-w-4xl mx-auto leading-relaxed">
                        {t("home.clients.description")}
                    </p>
                </div>

                {/* Slider */}
                <div
                    className="relative max-w-7xl mx-auto"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    {/* Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 md:-translate-x-12 z-10 bg-white rounded-full p-3 shadow-2xl hover:scale-110 transition"
                        aria-label={t("home.clients.prev")}
                    >
                        <ChevronLeft className="w-7 h-7 text-[#2F2F2D]" />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 md:translate-x-12 z-10 bg-white rounded-full p-3 shadow-2xl hover:scale-110 transition"
                        aria-label={t("home.clients.next")}
                    >
                        <ChevronRight className="w-7 h-7 text-[#2F2F2D]" />
                    </button>

                    {/* Carousel */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * (100 / 5)}%)` }}
                        >
                            {extendedClients.map((client, index) => (
                                <div
                                    key={`${client.id}-${index}`}
                                    className="flex-shrink-0 px-4 md:px-6 lg:w-1/5 md:w-1/4 sm:w-1/3 w-1/2"
                                >
                                    <div className="flex justify-center">
                                        <div className="group relative w-32 h-32 md:w-40 md:h-40 lg:w-44 lg:h-44 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
                                            <div className="w-full h-full p-6 rounded-2xl overflow-hidden">
                                                <img
                                                    src={client.logo}
                                                    alt={client.name}
                                                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                                                />
                                            </div>
                                            <div className="absolute inset-0 rounded-2xl ring-4 ring-transparent group-hover:ring-[#E9B22C]/50 transition-all duration-500 pointer-events-none"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center gap-3 mt-12">
                        {Array.from({ length: totalSlides }).map((_, i) => (
                            <div
                                key={i}
                                className={`h-2 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-12 bg-[#E9B22C]' : 'w-2 bg-gray-600'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}