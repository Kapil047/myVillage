import { FadeIn, Card, SectionHeader, IconBox, WheatIcon, VegetablesIcon, LeafIcon, GrapesIcon, StarIcon } from "./common";

const farmers = [
  { name: "Ramesh Kumar", crop: "Organic Rice", location: "Varanasi, UP", icon: <WheatIcon className="w-full h-full" />, rating: 4.8 },
  { name: "Lakshmi Devi", crop: "Fresh Vegetables", location: "Patna, Bihar", icon: <VegetablesIcon className="w-full h-full" />, rating: 4.9 },
  { name: "Suresh Patel", crop: "Wheat & Pulses", location: "Indore, MP", icon: <LeafIcon className="w-full h-full" />, rating: 4.7 },
  { name: "Meena Sharma", crop: "Fruits & Berries", location: "Nashik, MH", icon: <GrapesIcon className="w-full h-full" />, rating: 4.9 },
];

export default function FeaturedFarmersSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Featured Farmers"
          title="Meet Our Farmers"
          description="Discover local farmers and their fresh produce directly from the fields"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {farmers.map((farmer, index) => (
            <FadeIn key={farmer.name} delay={index * 100}>
              <Card className="group">
                <IconBox icon={farmer.icon} size="lg" className="mb-4" />
                <h3 className="text-xl font-semibold text-black mb-1">{farmer.name}</h3>
                <p className="text-gray-600 mb-2">{farmer.crop}</p>
                <p className="text-sm text-gray-400 mb-3">{farmer.location}</p>
                <div className="flex items-center gap-1">
                  <StarIcon className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium text-black">{farmer.rating}</span>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
