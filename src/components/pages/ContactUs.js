import React from "react";
import { useTranslation } from "react-i18next";
import ContactForm from "../section/ContactForm";

export default function ContactUs() {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative py-[40px] bg-contact">
        <div className="container h-full flex items-center">
          <div className="relative z-40 text-[5rem] text-[#E9B22C] font-bold">
            {t("contact.hero_title")}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f8f8f8]">
        <div className="container px-4 text-center max-w-3xl flex flex-col gap-[8px]">
          <div className='text-[#E9B22C] font-bold text-[3rem]'>
            {t("contact.page_title")}
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            {t("contact.intro")}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="w-full h-96 md:h-[500px] mb-16 rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3635.1299261117583!2d54.470871800000005!3d24.3419664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e41514aed7a5b%3A0xf9e3039036cec4a8!2z2KfZhNis2LHZgSDZhNmF2YLYp9mI2YTYp9iqINin2YbYtNin2KEg2KfZhNi32LHZgiBBbCBKdXJmIFJvYWQgQ29udHJhY3RpbmcgTExD!5e0!3m2!1sar!2sjo!4v1764406156419!5m2!1sar!2sjo"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location - Amman, Jordan"
            ></iframe>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}