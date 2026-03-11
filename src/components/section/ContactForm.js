import React, { useState } from "react";
import { Phone, Mail, User, MessageSquare, Send } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useTranslation } from "react-i18next";

export default function ContactForm() {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        inquiry: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('https://api.jrc-ae.com/api/contacts', {
                name: formData.name,
                email: formData.email,
                phone: formData.phone || null,
                message: formData.inquiry
            });

            Swal.fire({
                icon: 'success',
                title: t("contact.form.success_title"),
                text: t("contact.form.success_text"),
                confirmButtonColor: '#E9B22C',
                timer: 5000
            });

            setFormData({
                name: '',
                email: '',
                phone: '',
                inquiry: ''
            });

        } catch (error) {
            const errorMsg = error.response?.data?.message ||
                error.response?.data?.errors ?
                Object.values(error.response.data.errors).flat().join(', ') :
                t("contact.form.error_default");

            Swal.fire({
                icon: 'error',
                title: t("contact.form.error_title"),
                text: errorMsg,
                confirmButtonColor: '#E9B22C'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <h2 className="text-4xl font-bold text-[#2F2F2D] text-center mb-12">
                {t("contact.form.title")}
            </h2>

            <form onSubmit={handleSubmit} className="grid gap-8 max-w-2xl mx-auto">

                {/* Name Field */}
                <div className="relative">
                    <User className="absolute left-4 top-5 h-5 w-5 text-[#E9B22C]" />
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-5 py-5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E9B22C] focus:border-transparent transition-all duration-300 peer"
                        placeholder=" "
                    />
                    <label className="absolute left-12 top-5 text-gray-500 pointer-events-none transition-all duration-300 peer-focus:-translate-y-8 peer-focus:left-3 peer-focus:text-[#E9B22C] peer-focus:text-sm peer-focus:bg-white peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-8 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-[#E9B22C] peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2">
                        {t("contact.form.name_label")}
                    </label>
                </div>

                {/* Email Field */}
                <div className="relative">
                    <Mail className="absolute left-4 top-5 h-5 w-5 text-[#E9B22C]" />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-5 py-5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E9B22C] focus:border-transparent transition-all duration-300 peer"
                        placeholder=" "
                    />
                    <label className="absolute left-12 top-5 text-gray-500 pointer-events-none transition-all duration-300 peer-focus:-translate-y-8 peer-focus:left-3 peer-focus:text-[#E9B22C] peer-focus:text-sm peer-focus:bg-white peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-8 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-[#E9B22C] peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2">
                        {t("contact.form.email_label")}
                    </label>
                </div>

                {/* Phone Field */}
                <div className="relative">
                    <Phone className="absolute left-4 top-5 h-5 w-5 text-[#E9B22C]" />
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-12 pr-5 py-5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E9B22C] focus:border-transparent transition-all duration-300 peer"
                        placeholder=" "
                    />
                    <label className="absolute left-12 top-5 text-gray-500 pointer-events-none transition-all duration-300 peer-focus:-translate-y-8 peer-focus:left-3 peer-focus:text-[#E9B22C] peer-focus:text-sm peer-focus:bg-white peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-8 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-[#E9B22C] peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2">
                        {t("contact.form.phone_label")}
                    </label>
                </div>

                {/* Message Field */}
                <div className="relative">
                    <MessageSquare className="absolute left-4 top-5 h-5 w-5 text-[#E9B22C]" />
                    <textarea
                        name="inquiry"
                        value={formData.inquiry}
                        onChange={handleChange}
                        rows="6"
                        required
                        className="w-full pl-12 pr-5 py-5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E9B22C] focus:border-transparent resize-none transition-all duration-300 peer"
                        placeholder=" "
                    ></textarea>
                    <label className="absolute left-12 top-5 text-gray-500 pointer-events-none transition-all duration-300 peer-focus:-translate-y-8 peer-focus:left-3 peer-focus:text-[#E9B22C] peer-focus:text-sm peer-focus:bg-white peer-focus:px-2 peer-[:not(:placeholder-shown)]:-translate-y-8 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-[#E9B22C] peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2">
                        {t("contact.form.message_label")}
                    </label>
                </div>

                <div className="text-center">
                    <button
                        type="submit"
                        disabled={loading}
                        className={`inline-flex items-center gap-3 px-10 py-4 bg-[#E9B22C] hover:bg-[#d4a027] text-white font-semibold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {loading ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            <Send className="h-5 w-5" />
                        )}
                        {loading ? t("contact.form.sending") : t("contact.form.send_button")}
                    </button>
                </div>
            </form>
        </div>
    );
}