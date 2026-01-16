"use client";

import { useState } from "react";
import { FadeIn, SectionHeader } from "../common";
import { MailIcon } from "../common/Icons";

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, boolean> = {};

    if (!formData.name.trim()) newErrors.name = true;
    if (!formData.phone.trim()) newErrors.phone = true;
    if (!formData.message.trim()) newErrors.message = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate form submission (UI only)
    setSubmitted(true);
    setFormData({ name: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge={<><MailIcon className="w-4 h-4 inline mr-2" />Send a Message</>}
          title="Contact Form"
          description="Fill out the form below and we will get back to you soon"
        />

        <FadeIn delay={100}>
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-lg">
            {submitted && (
              <div className="mb-6 p-4 bg-gray-100 border border-gray-200 rounded-2xl text-gray-700 text-center">
                Thank you! Your message has been sent successfully.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full px-5 py-4 rounded-2xl border ${
                    errors.name 
                      ? "border-gray-400 bg-gray-50 focus:border-gray-500 focus:ring-gray-200" 
                      : "border-gray-200 bg-white focus:border-gray-400 focus:ring-gray-100"
                  } outline-none transition-all duration-300 focus:ring-4`}
                />
                {errors.name && (
                  <p className="mt-2 text-sm text-gray-600">Please enter your name</p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={`w-full px-5 py-4 rounded-2xl border ${
                    errors.phone 
                      ? "border-gray-400 bg-gray-50 focus:border-gray-500 focus:ring-gray-200" 
                      : "border-gray-200 bg-white focus:border-gray-400 focus:ring-gray-100"
                  } outline-none transition-all duration-300 focus:ring-4`}
                />
                {errors.phone && (
                  <p className="mt-2 text-sm text-gray-600">Please enter your phone number</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write your message here..."
                  className={`w-full px-5 py-4 rounded-2xl border resize-none ${
                    errors.message 
                      ? "border-gray-400 bg-gray-50 focus:border-gray-500 focus:ring-gray-200" 
                      : "border-gray-200 bg-white focus:border-gray-400 focus:ring-gray-100"
                  } outline-none transition-all duration-300 focus:ring-4`}
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-gray-600">Please enter your message</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
