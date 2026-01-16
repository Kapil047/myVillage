import { FadeIn, Card, SectionHeader, Button, MegaphoneIcon } from "./common";

const notices = [
  { title: "Gram Sabha Meeting", date: "Jan 20, 2026", description: "Monthly village assembly meeting at Community Hall", priority: "high" },
  { title: "Water Supply Schedule", date: "Jan 18, 2026", description: "Updated water distribution timings for all wards", priority: "medium" },
  { title: "Vaccination Camp", date: "Jan 22, 2026", description: "Free vaccination drive for children under 5 years", priority: "high" },
  { title: "Road Repair Notice", date: "Jan 25, 2026", description: "Main road repair work scheduled for next week", priority: "low" },
];

const getPriorityStyles = (priority: string) => {
  switch (priority) {
    case "high": return "bg-black text-white";
    case "medium": return "bg-gray-200 text-black";
    default: return "bg-gray-100 text-gray-600";
  }
};

const getPriorityLabel = (priority: string) => {
  switch (priority) {
    case "high": return "Important";
    case "medium": return "Notice";
    default: return "Info";
  }
};

export default function PanchayatNoticesSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge={<span className="flex items-center gap-2"><MegaphoneIcon className="w-4 h-4" /> Announcements</span>}
          title="Panchayat Notices"
          description="Stay updated with the latest announcements from your local Panchayat"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notices.map((notice, index) => (
            <FadeIn key={notice.title} delay={index * 100}>
              <Card className="group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="flex items-start justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityStyles(notice.priority)}`}>
                    {getPriorityLabel(notice.priority)}
                  </span>
                  <span className="text-sm text-gray-400">{notice.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-black mb-2 group-hover:text-gray-700 transition-colors">
                  {notice.title}
                </h3>
                <p className="text-gray-600">{notice.description}</p>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400}>
          <div className="text-center mt-10">
            <Button variant="outline" className="px-6 py-3 text-base">
              View All Notices →
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
