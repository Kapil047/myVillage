"use client";

import { FadeIn } from "../common";
import { CalendarIcon, MapPinIcon, ClockIcon, UsersIcon, ArrowRightIcon } from "../common/Icons";
import { Event, formatEventDate, getCountdownText } from "./eventsData";

interface EventDetailContentProps {
  event: Event;
}

export default function EventDetailContent({ event }: EventDetailContentProps) {
  const countdown = getCountdownText(event.date);
  const isPast = countdown === "Past";

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column - Main Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Live Countdown Banner */}
            {!isPast && (
              <FadeIn>
                <div className="bg-gradient-to-r from-black to-gray-800 rounded-2xl p-6 text-white">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-white/60 text-sm mb-1">Event starts in</p>
                      <p className="text-2xl md:text-3xl font-bold">{countdown}</p>
                    </div>
                    <button className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
                      I'm Interested
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </FadeIn>
            )}

            {/* About Section */}
            <FadeIn delay={100}>
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-black mb-4">About This Event</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{event.description}</p>
                <p className="text-gray-600 leading-relaxed">
                  Join us for this wonderful community event in Sarangpur village. This is a great opportunity 
                  to connect with fellow villagers and participate in meaningful activities that strengthen 
                  our community bonds. All villagers are welcome to attend.
                </p>
              </div>
            </FadeIn>

            {/* Highlights */}
            <FadeIn delay={200}>
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-black mb-4">Event Highlights</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Community gathering",
                    "Cultural programs", 
                    "Refreshments provided",
                    "Important announcements",
                    "Networking opportunity",
                    "Family friendly"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-black rounded-full" />
                      <span className="text-gray-600 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Location Map */}
            <FadeIn delay={300}>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <MapPinIcon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="font-medium text-black text-sm">{event.location}</p>
                      <p className="text-gray-500 text-xs">Sarangpur Village, India</p>
                    </div>
                  </div>
                </div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.8!2d75.8!3d26.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzAwLjAiTiA3NcKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Event Info Card */}
            <FadeIn delay={100}>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-24">
                {/* Header */}
                <div className="bg-gray-50 p-4 border-b border-gray-100">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    isPast ? "bg-gray-200 text-gray-600" : "bg-black text-white"
                  }`}>
                    {isPast ? "Event Ended" : "Upcoming Event"}
                  </span>
                </div>

                {/* Details */}
                <div className="p-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CalendarIcon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-medium text-black text-sm">{formatEventDate(event.date)}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <ClockIcon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="font-medium text-black text-sm">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPinIcon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="font-medium text-black text-sm">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <UsersIcon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Interested</p>
                      <p className="font-medium text-black text-sm">{event.rsvpCount} people</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                {!isPast && (
                  <div className="p-4 border-t border-gray-100">
                    <button className="w-full py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">
                      Mark as Interested
                    </button>
                  </div>
                )}
              </div>
            </FadeIn>

            {/* Category Tag */}
            <FadeIn delay={200}>
              <div className="bg-white rounded-2xl border border-gray-100 p-4">
                <p className="text-xs text-gray-500 mb-2">Category</p>
                <span className="inline-block px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-black capitalize">
                  {event.category}
                </span>
              </div>
            </FadeIn>

            {/* Share */}
            <FadeIn delay={300}>
              <div className="bg-white rounded-2xl border border-gray-100 p-4">
                <p className="text-xs text-gray-500 mb-3">Share this event</p>
                <div className="flex gap-2">
                  {["Copy Link", "WhatsApp"].map((item) => (
                    <button 
                      key={item}
                      className="flex-1 py-2 px-3 bg-gray-100 rounded-lg text-sm font-medium text-black hover:bg-gray-200 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
