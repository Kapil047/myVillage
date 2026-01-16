"use client";

import { FadeIn, SectionHeader, Card } from "../common";
import { BuildingIcon, PhoneIcon, MailIcon, ClockIcon, MapPinIcon } from "../common/Icons";

const officeDetails = [
  {
    icon: MapPinIcon,
    label: "Address",
    value: "Kalirawan Village, Haryana",
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: "98XXXXXXXX",
  },
  {
    icon: MailIcon,
    label: "Email",
    value: "panchayat@kalirawan.in",
  },
  {
    icon: ClockIcon,
    label: "Working Hours",
    value: "Mon–Sat, 10:00 AM – 5:00 PM",
  },
];

export default function PanchayatOfficeSection() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge={<><BuildingIcon className="w-4 h-4 inline mr-2" />Office Details</>}
          title="Panchayat Office"
          description="Visit us or reach out through any of these channels"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {officeDetails.map((detail, index) => {
            const IconComponent = detail.icon;
            return (
              <FadeIn key={detail.label} delay={100 + index * 50}>
                <Card className="text-center h-full">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-gray-100 text-gray-700">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{detail.label}</p>
                  <p className="font-semibold text-gray-900">{detail.value}</p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
