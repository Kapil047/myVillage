"use client";

import { useState } from "react";
import { FadeIn } from "../common";
import { ArrowRightIcon, CalendarIcon, MapPinIcon } from "../common/Icons";
import { upcomingEvents } from "../../app/helper/eventsData";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function CalendarViewSection() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(today.getDate());

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth();
  const todayYear = today.getFullYear();

  const monthEvents = upcomingEvents.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
  });

  const eventDatesMap = new Map<number, typeof upcomingEvents>();
  monthEvents.forEach(event => {
    const day = new Date(event.date).getDate();
    if (!eventDatesMap.has(day)) eventDatesMap.set(day, []);
    eventDatesMap.get(day)?.push(event);
  });

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) calendarDays.push(null);
  for (let day = 1; day <= daysInMonth; day++) calendarDays.push(day);

  const selectedEvents = selectedDate ? eventDatesMap.get(selectedDate) || [] : [];

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentMonth(todayMonth);
    setCurrentYear(todayYear);
    setSelectedDate(todayDate);
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-gray-100 rounded-full">
              Plan Your Schedule
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Event Calendar</h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Calendar */}
            <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl shadow-black/5 border border-gray-100 p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-black">{MONTHS[currentMonth]}</h3>
                  <p className="text-gray-400 text-sm">{currentYear}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToToday}
                    className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  >
                    Today
                  </button>
                  <button
                    onClick={prevMonth}
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    <ArrowRightIcon className="w-4 h-4 text-gray-600 rotate-180" />
                  </button>
                  <button
                    onClick={nextMonth}
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    <ArrowRightIcon className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Days Header */}
              <div className="grid grid-cols-7 mb-2">
                {DAYS.map((day, i) => (
                  <div key={i} className="text-center text-xs font-semibold text-gray-400 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  const hasEvent = day && eventDatesMap.has(day);
                  const isSelected = day === selectedDate;
                  const isToday = day === todayDate && currentMonth === todayMonth && currentYear === todayYear;
                  const eventCount = day ? eventDatesMap.get(day)?.length || 0 : 0;

                  return (
                    <div
                      key={index}
                      onClick={() => day && setSelectedDate(isSelected ? null : day)}
                      className={`
                        aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200
                        ${day ? "cursor-pointer" : ""}
                        ${isSelected ? "bg-black text-white shadow-lg scale-105" : "hover:bg-gray-50"}
                        ${isToday && !isSelected ? "bg-gray-100" : ""}
                      `}
                    >
                      {day && (
                        <>
                          <span className={`text-sm font-medium ${isSelected ? "text-white" : isToday ? "text-black font-bold" : "text-gray-700"}`}>
                            {day}
                          </span>
                          {hasEvent && (
                            <div className={`flex gap-0.5 mt-1 ${isSelected ? "opacity-70" : ""}`}>
                              {Array.from({ length: Math.min(eventCount, 3) }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-white" : "bg-black"}`}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Events Panel */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-black to-gray-900 rounded-3xl p-6 h-full min-h-[400px]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider">Selected</p>
                    <h4 className="text-white text-xl font-bold">
                      {selectedDate ? `${MONTHS[currentMonth]} ${selectedDate}` : "Pick a date"}
                    </h4>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {selectedDate && selectedEvents.length > 0 ? (
                  <div className="space-y-3">
                    {selectedEvents.map(event => (
                      <div
                        key={event.id}
                        className="bg-white/10 backdrop-blur rounded-2xl p-4 hover:bg-white/15 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="w-12 h-12 rounded-xl bg-cover bg-center flex-shrink-0"
                            style={{ backgroundImage: `url(${event.image})` }}
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-white text-sm line-clamp-1 group-hover:text-white/90">
                              {event.title}
                            </h5>
                            <div className="flex items-center gap-1 text-white/50 text-xs mt-1">
                              <CalendarIcon className="w-3 h-3" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-1 text-white/50 text-xs mt-0.5">
                              <MapPinIcon className="w-3 h-3" />
                              <span className="line-clamp-1">{event.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : selectedDate ? (
                  <div className="flex flex-col items-center justify-center h-48 text-center">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                      <CalendarIcon className="w-8 h-8 text-white/30" />
                    </div>
                    <p className="text-white/50 text-sm">No events on this day</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-48 text-center">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                      <CalendarIcon className="w-8 h-8 text-white/30" />
                    </div>
                    <p className="text-white/50 text-sm">Select a date to see events</p>
                  </div>
                )}

                {/* Quick Stats */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-white">{monthEvents.length}</p>
                      <p className="text-white/50 text-xs">This Month</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-center">
                      <p className="text-2xl font-bold text-white">{upcomingEvents.length}</p>
                      <p className="text-white/50 text-xs">Total Events</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
