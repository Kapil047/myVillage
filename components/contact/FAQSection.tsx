"use client";

import { useState } from "react";
import { FadeIn, SectionHeader } from "../common";

const ChevronDownIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const HelpCircleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
);

const faqs = [
  {
    question: "How to post news?",
    answer: "To post news on the village portal, contact the Panchayat office with your news content. The office staff will review and publish approved news items on the website. You can also submit news via WhatsApp or email.",
  },
  {
    question: "How to contact Panchayat?",
    answer: "You can contact the Panchayat office by visiting during working hours (Mon–Sat, 10 AM – 5 PM), calling the office phone number, sending an email, or using the WhatsApp contact option on this page.",
  },
  {
    question: "How to report an issue?",
    answer: "To report any village-related issue (roads, water, electricity, etc.), fill out the contact form on this page with details of the problem. You can also visit the Panchayat office in person or call during working hours for urgent matters.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge={<><HelpCircleIcon className="w-4 h-4 inline mr-2" />Help</>}
          title="Common Questions"
          description="Find answers to frequently asked questions"
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FadeIn key={index} delay={100 + index * 50}>
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <div className={`flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
                    <ChevronDownIcon className="w-5 h-5 text-gray-600" />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-48" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
