import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useTranslation } from "react-i18next";
import galleryData from '../data/galleryData';

export default function ProjectGallery() {
    const { t } = useTranslation();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const itemsPerPage = 3;
    const maxIndex = Math.max(0, galleryData.length - itemsPerPage);

    const nextSlide = () => {
        setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
    };

    const prevSlide = () => {
        setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - 1);
    };

    const openLightbox = (index) => {
        setLightboxIndex(currentIndex + index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
    };

    const nextImage = () => {
        setLightboxIndex(prev => (prev + 1) % galleryData.length);
    };

    const prevImage = () => {
        setLightboxIndex(prev => (prev - 1 + galleryData.length) % galleryData.length);
    };

    return (
        <section className="bg-[#f9f7f3] py-[40px]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-14">
                    <h2 className="text-[2.5rem] font-bold text-[#2F2F2D] mb-4">
                        {t("gallery.section_title")}
                    </h2>
                    <p className="text-[#E9B22C] text-lg font-medium uppercase tracking-wider">
                        {t("gallery.subtitle")}
                    </p>
                </div>

                <div className="relative max-w-7xl mx-auto">
                    <button
                        onClick={prevSlide}
                        className="d-none absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-20 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all duration-300"
                        aria-label={t("gallery.prev")}
                    >
                        <ChevronLeft className="w-7 h-7 text-[#2F2F2D]" />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="d-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-20 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all duration-300"
                        aria-label={t("gallery.next")}
                    >
                        <ChevronRight className="w-7 h-7 text-[#2F2F2D]" />
                    </button>

                    {/* Images Grid */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
                        >
                            {galleryData.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="w-full md:w-1/3 flex-shrink-0 px-4"
                                >
                                    <div
                                        onClick={() => openLightbox(index)}
                                        className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer h-96"
                                    >
                                        <img
                                            src={item.image}
                                            alt={t(item.altKey)}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center">
                                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                <div className="bg-white rounded-full p-4 shadow-2xl">
                                                    <svg className="w-8 h-8 text-[#E9B22C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center gap-3 mt-12">
                        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`transition-all duration-300 ${currentIndex === index
                                    ? 'w-12 h-3 bg-[#E9B22C] rounded-full'
                                    : 'w-3 h-3 bg-gray-400 rounded-full hover:bg-gray-600'
                                    }`}
                                aria-label={t("gallery.go_to_slide", { number: index + 1 })}
                            />
                        ))}
                    </div>
                </div>

                {lightboxOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-95" onClick={closeLightbox}>
                        <div className="relative max-w-6xl w-full mx-4" onClick={e => e.stopPropagation()}>
                            <button
                                onClick={closeLightbox}
                                className="absolute -top-12 right-0 text-white hover:text-[#E9B22C] transition-colors z-10"
                                aria-label={t("gallery.close")}
                            >
                                <X className="w-10 h-10" />
                            </button>

                            <img
                                src={galleryData[lightboxIndex].image}
                                alt={t(galleryData[lightboxIndex].altKey)}
                                className="w-full h-auto max-h-screen object-contain rounded-lg"
                            />

                            <button
                                onClick={prevImage}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full p-4 backdrop-blur-sm transition-all"
                                aria-label={t("gallery.prev")}
                            >
                                <ChevronLeft className="w-8 h-8 text-white" />
                            </button>

                            <button
                                onClick={nextImage}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full p-4 backdrop-blur-sm transition-all"
                                aria-label={t("gallery.next")}
                            >
                                <ChevronRight className="w-8 h-8 text-white" />
                            </button>

                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black bg-opacity-60 text-white px-6 py-3 rounded-full text-sm font-medium">
                                {t("gallery.counter", { current: lightboxIndex + 1, total: galleryData.length })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}