import { FadeIn, Card, SectionHeader, IconBox, SeedlingIcon, StoreIcon, CoinsIcon, SunCloudIcon, TruckIcon, TractorIcon } from "./common";

const services = [
  { title: "Agricultural Support", description: "Expert guidance on farming techniques and crop management", icon: <SeedlingIcon className="w-full h-full" /> },
  { title: "Market Access", description: "Connect directly with buyers and get fair prices", icon: <StoreIcon className="w-full h-full" /> },
  { title: "Financial Services", description: "Easy loans and insurance for farmers", icon: <CoinsIcon className="w-full h-full" /> },
  { title: "Weather Updates", description: "Real-time weather forecasts for better planning", icon: <SunCloudIcon className="w-full h-full" /> },
  { title: "Transport & Logistics", description: "Reliable transport for your produce", icon: <TruckIcon className="w-full h-full" /> },
  { title: "Equipment Rental", description: "Access modern farming equipment on rent", icon: <TractorIcon className="w-full h-full" /> },
];

export default function ServicesSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Our Services"
          title="Services Directory"
          description="Comprehensive services designed to support rural communities"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 80}>
              <Card className="group relative p-8 overflow-hidden hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-100/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <IconBox icon={service.icon} size="sm" className="mb-5" />
                  <h3 className="text-xl font-semibold text-black mb-2">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
