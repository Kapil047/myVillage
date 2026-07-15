export interface Event {
  id: number;
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: "festival" | "panchayat" | "health" | "community";
  rsvpCount: number;
  isPast?: boolean;
}

export const upcomingEvents: Event[] = [
  {
    id: 1,
    slug: "republic-day-celebration-2026",
    title: "Republic Day Celebration",
    date: "2026-01-26",
    time: "08:00 AM",
    location: "Sarangpur Primary School",
    description:
      "Flag hoisting ceremony and cultural programs by school children.",
    image:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&q=80",
    category: "community",
    rsvpCount: 189,
  },
  {
    id: 2,
    slug: "monthly-panchayat-meeting-jan",
    title: "Monthly Panchayat Meeting",
    date: "2026-01-20",
    time: "10:00 AM",
    location: "Sarangpur Panchayat Bhawan",
    description:
      "Monthly meeting to discuss village development projects and community issues.",
    image:
      "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=800&q=80",
    category: "panchayat",
    rsvpCount: 89,
  },
  {
    id: 3,
    slug: "free-health-camp-jan",
    title: "Free Health Check-up Camp",
    date: "2026-01-22",
    time: "08:00 AM",
    location: "Primary Health Center",
    description:
      "Free health screening including blood pressure, diabetes, and eye check-up for all villagers.",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80",
    category: "health",
    rsvpCount: 156,
  },
  {
    id: 4,
    slug: "farmers-training-workshop",
    title: "Organic Farming Workshop",
    date: "2026-01-28",
    time: "02:00 PM",
    location: "Krishi Vigyan Kendra",
    description:
      "Learn modern organic farming techniques and sustainable agriculture practices.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    category: "community",
    rsvpCount: 78,
  },
  {
    id: 5,
    slug: "basant-panchami-celebration",
    title: "Basant Panchami Celebration",
    date: "2026-02-02",
    time: "06:00 AM",
    location: "Saraswati Mandir, Sarangpur",
    description:
      "Traditional Basant Panchami celebration with Saraswati Puja and cultural programs.",
    image:
      "https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=800&q=80",
    category: "festival",
    rsvpCount: 312,
  },
  {
    id: 6,
    slug: "youth-sports-meet",
    title: "Village Youth Sports Meet",
    date: "2026-02-15",
    time: "07:00 AM",
    location: "Sarangpur Sports Ground",
    description:
      "Annual sports competition for village youth including cricket, kabaddi, and athletics.",
    image:
      "https://images.unsplash.com/photo-1461896836934-28f9c9fba8f5?w=800&q=80",
    category: "community", 
    rsvpCount: 134,
  },
  {
    id: 7,
    slug: "holi-celebration-2026",
    title: "Holi Festival Celebration",
    date: "2026-03-17",
    time: "09:00 AM",
    location: "Sarangpur Village Ground",
    description:
      "Join us for the colorful celebration of Holi with music, dance, and traditional sweets.",
    image:
      "https://images.unsplash.com/photo-1576398289164-c48dc021b4e1?w=800&q=80",
    category: "festival",
    rsvpCount: 245,
  },
];

export const pastEvents: Event[] = [
  {
    id: 101,
    slug: "new-year-celebration-2026",
    title: "New Year Celebration",
    date: "2026-01-01",
    time: "12:00 AM",
    location: "Sarangpur Village Ground",
    description: "New Year celebration with fireworks and community gathering.",
    image:
      "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800&q=80",
    category: "community",
    rsvpCount: 320,
    isPast: true,
  },
  {
    id: 102,
    slug: "makar-sankranti-2026",
    title: "Makar Sankranti Festival",
    date: "2026-01-14",
    time: "10:00 AM",
    location: "Village Temple Ground",
    description: "Kite flying and traditional til-gur distribution.",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    category: "festival",
    rsvpCount: 267,
    isPast: true,
  },
  {
    id: 103,
    slug: "vaccination-drive-jan",
    title: "Health Vaccination Drive",
    date: "2026-01-10",
    time: "09:00 AM",
    location: "Primary Health Center",
    description: "Free vaccination for all eligible villagers.",
    image:
      "https://images.unsplash.com/photo-1615631648086-325025c9e51e?w=800&q=80",
    category: "health",
    rsvpCount: 145,
    isPast: true,
  },
  {
    id: 104,
    slug: "gram-sabha-jan",
    title: "Gram Sabha Meeting",
    date: "2026-01-05",
    time: "11:00 AM",
    location: "Panchayat Bhawan",
    description:
      "Annual Gram Sabha for budget discussion and development planning.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
    category: "panchayat",
    rsvpCount: 98,
    isPast: true,
  },
];

export const allEvents = [...upcomingEvents, ...pastEvents];

// Helper function to get event by slug
export function getEventBySlug(slug: string): Event | undefined {
  return allEvents.find((event) => event.slug === slug);
}

// Helper function to get countdown text
export function getCountdownText(dateStr: string): string {
  const eventDate = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  eventDate.setHours(0, 0, 0, 0);

  const diffTime = eventDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return "Past";
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays <= 7) return `${diffDays} days left`;
  if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} weeks left`;
  return `${Math.ceil(diffDays / 30)} month${diffDays > 60 ? "s" : ""} left`;
}

// Helper function to format date
export function formatEventDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
