"use client";

import { FadeIn } from "../common";
import { emergencyContacts } from "./directoryData";
import { PhoneIcon, ShieldIcon, AmbulanceIcon, FireIcon, BuildingIcon } from "../common/Icons";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: ShieldIcon,
  ambulance: AmbulanceIcon,
  fire: FireIcon,
  building: BuildingIcon,
};

export default function EmergencyContactsSection() {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 mb-4 text-sm font-medium text-gray-700 bg-gray-200 rounded-full">
              <PhoneIcon className="w-4 h-4" />
              24/7 Available
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Emergency Contacts</h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Important numbers for emergencies. Save these contacts for quick access.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {emergencyContacts.map((contact, index) => {
            const IconComponent = iconMap[contact.icon] || ShieldIcon;
            return (
              <FadeIn key={contact.id} delay={index * 100}>
                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-sm hover:shadow-xl hover:border-gray-300 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <IconComponent className="w-7 h-7 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{contact.name}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{contact.phone}</p>
                  <button className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-all duration-300">
                    <PhoneIcon className="w-4 h-4" />
                    Call Now
                  </button>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
