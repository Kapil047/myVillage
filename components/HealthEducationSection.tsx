import { FadeIn, Card, SectionHeader, IconBox, HospitalIcon, BookIcon, SaladIcon, GraduationIcon, LightbulbIcon } from "./common";

const tips = [
  { category: "Health", title: "Monsoon Health Tips", description: "Protect yourself from waterborne diseases during the rainy season", icon: <HospitalIcon className="w-full h-full" /> },
  { category: "Education", title: "Digital Literacy Program", description: "Free computer training for youth at the village center", icon: <BookIcon className="w-full h-full" /> },
  { category: "Health", title: "Nutrition Guidelines", description: "Balanced diet recommendations for children and mothers", icon: <SaladIcon className="w-full h-full" /> },
  { category: "Education", title: "Scholarship Updates", description: "New government scholarships available for students", icon: <GraduationIcon className="w-full h-full" /> },
];

export default function HealthEducationSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge={<span className="flex items-center gap-2"><LightbulbIcon className="w-4 h-4" /> Tips & Resources</span>}
          title="Health & Education"
          description="Essential tips and resources for a healthier, educated community"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip, index) => (
            <FadeIn key={tip.title} delay={index * 100}>
              <Card className="group flex gap-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <IconBox icon={tip.icon} size="md" className="flex-shrink-0" />
                <div>
                  <span className={`inline-block px-3 py-1 mb-2 text-xs font-medium rounded-full ${
                    tip.category === "Health" ? "bg-gray-100 text-gray-700" : "bg-black/5 text-black"
                  }`}>
                    {tip.category}
                  </span>
                  <h3 className="text-xl font-semibold text-black mb-1">{tip.title}</h3>
                  <p className="text-gray-600">{tip.description}</p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
