export interface NewsItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string[];
  category: string;
  date: string;
  image: string;
  readTime?: string;
}

const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

export const allNewsItems: NewsItem[] = [
  {
    id: 1,
    slug: "gram-sabha-meeting-scheduled-for-january-20th",
    title: "Gram Sabha Meeting Scheduled for January 20th",
    description: "Monthly village assembly meeting to discuss water supply improvements and road repair projects.",
    content: [
      "The Gram Panchayat has announced the monthly Gram Sabha meeting scheduled for January 20th, 2026, at the Community Hall. All village residents above 18 years of age are encouraged to attend and participate in the democratic process.",
      "The primary agenda for this meeting includes discussion on the proposed water supply improvement project, which aims to provide 24/7 water supply to all households in the village. The estimated budget for this project is ₹15 lakhs, and the Panchayat is seeking approval from the Gram Sabha.",
      "Additionally, the meeting will address the long-pending road repair work on the main village road connecting to the highway. The Panchayat has received funds under the Pradhan Mantri Gram Sadak Yojana for this purpose.",
      "Village residents are also invited to raise any concerns or suggestions during the open forum session. The meeting will begin at 10:00 AM and is expected to conclude by 1:00 PM."
    ],
    category: "Panchayat",
    date: "Jan 13, 2026",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80",
    readTime: "4 min read"
  },
  {
    id: 2,
    slug: "annual-harvest-festival-celebrations",
    title: "Annual Harvest Festival Celebrations",
    description: "Join us for the traditional harvest festival with cultural programs, local food stalls, and community activities.",
    content: [
      "The village is gearing up for the annual Harvest Festival, one of the most awaited events of the year. This three-day celebration will showcase our rich agricultural heritage and bring the entire community together.",
      "The festival will feature traditional folk performances, including local dance forms and music that have been passed down through generations. Local artists and cultural groups have been preparing for months to present their best performances.",
      "A special farmers' market will be set up where local farmers can showcase and sell their organic produce directly to consumers. This initiative aims to promote local agriculture and provide farmers with better prices for their crops.",
      "The festival will conclude with a grand community feast where traditional dishes prepared from freshly harvested crops will be served. All village residents and guests are welcome to join the celebrations."
    ],
    category: "Events",
    date: "Jan 12, 2026",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 3,
    slug: "new-organic-farming-training-program",
    title: "New Organic Farming Training Program",
    description: "Free training sessions on organic farming techniques starting next week at the Community Center.",
    content: [
      "The Agriculture Department, in collaboration with the Gram Panchayat, is launching a comprehensive organic farming training program for local farmers. This initiative aims to promote sustainable agriculture practices and reduce dependency on chemical fertilizers.",
      "The training program will cover various aspects of organic farming, including composting techniques, natural pest control methods, crop rotation strategies, and organic certification processes. Expert trainers from the State Agricultural University will conduct the sessions.",
      "Participating farmers will receive free starter kits containing organic seeds, bio-fertilizers, and educational materials. The program also includes field visits to successful organic farms in neighboring districts.",
      "Registration is free and open to all farmers in the village. Interested participants can register at the Panchayat office or through the village agricultural extension officer. The program starts next Monday and will run for four weeks."
    ],
    category: "Farming",
    date: "Jan 11, 2026",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
    readTime: "5 min read"
  },
  {
    id: 4,
    slug: "water-supply-schedule-update",
    title: "Water Supply Schedule Update",
    description: "Revised water distribution timings for all wards effective from January 15th.",
    content: [
      "The Gram Panchayat has announced revised water supply timings effective from January 15th, 2026. This change comes as part of the ongoing efforts to ensure equitable water distribution across all wards of the village.",
      "Under the new schedule, Ward 1 and 2 will receive water supply from 6:00 AM to 9:00 AM, Ward 3 and 4 from 9:30 AM to 12:30 PM, and Ward 5 and 6 from 4:00 PM to 7:00 PM. This rotation will ensure that all households receive adequate water supply.",
      "The Panchayat has also installed new water meters at key distribution points to monitor usage and prevent wastage. Residents are requested to use water judiciously and report any leakages to the Panchayat office immediately.",
      "For any queries or complaints regarding water supply, residents can contact the Panchayat office during working hours or call the dedicated helpline number displayed at all community notice boards."
    ],
    category: "Panchayat",
    date: "Jan 10, 2026",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 5,
    slug: "subsidy-available-for-solar-pumps",
    title: "Subsidy Available for Solar Pumps",
    description: "Government offering 60% subsidy on solar water pumps for agricultural use. Apply before January 31st.",
    content: [
      "The State Government has announced a 60% subsidy on solar water pumps for agricultural use under the PM-KUSUM scheme. This initiative aims to reduce farmers' electricity costs and promote renewable energy in agriculture.",
      "Eligible farmers can apply for solar pumps ranging from 2 HP to 10 HP capacity. The subsidy will be directly credited to the farmer's account after installation and verification. The remaining 40% can be paid upfront or through easy EMI options.",
      "To apply, farmers need to submit their land ownership documents, Aadhaar card, bank account details, and a recent passport-size photograph at the Block Development Office. Online applications are also accepted through the state agriculture portal.",
      "The last date for application is January 31st, 2026. Farmers are advised to apply early as the scheme operates on a first-come-first-served basis with limited allocations per block."
    ],
    category: "Schemes",
    date: "Jan 9, 2026",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
    readTime: "4 min read"
  },
  {
    id: 6,
    slug: "youth-sports-tournament-registration-open",
    title: "Youth Sports Tournament Registration Open",
    description: "Register for the inter-village cricket and kabaddi tournament. Prizes worth ₹50,000.",
    content: [
      "The annual inter-village sports tournament is back! This year's edition promises to be bigger and better with cricket and kabaddi competitions featuring teams from 12 neighboring villages.",
      "The tournament will be held at the village sports ground from February 1st to 7th. Teams can register in two categories: Under-19 and Open. Each team must have a minimum of 11 players for cricket and 7 players for kabaddi.",
      "Attractive prizes await the winners - the cricket champions will receive ₹25,000 and the kabaddi winners will get ₹15,000. Runner-up teams will also receive cash prizes and trophies. Individual awards for best player, best bowler, and best raider will also be given.",
      "Registration forms are available at the Panchayat office and the Youth Club. The registration fee is ₹500 per team. Last date for registration is January 25th. For more information, contact the Youth Club president."
    ],
    category: "Events",
    date: "Jan 8, 2026",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 7,
    slug: "new-primary-health-center-inauguration",
    title: "New Primary Health Center Inauguration",
    description: "State health minister to inaugurate the new PHC with modern facilities and 24/7 emergency services.",
    content: [
      "A new Primary Health Center equipped with modern medical facilities will be inaugurated by the State Health Minister on January 25th, 2026. This marks a significant milestone in improving healthcare access for our village and surrounding areas.",
      "The new PHC will have 10 beds, a well-equipped laboratory, pharmacy, and dedicated maternal and child health wing. It will provide 24/7 emergency services, which was a long-standing demand of the villagers.",
      "The center will be staffed with one medical officer, two nurses, a lab technician, and support staff. Specialist doctors will visit twice a week for consultations. An ambulance service will also be available for emergency patient transfers.",
      "All residents are invited to attend the inauguration ceremony at 11:00 AM. Free health check-up camps will be organized for the first week after inauguration."
    ],
    category: "Panchayat",
    date: "Jan 7, 2026",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    readTime: "4 min read"
  },
  {
    id: 8,
    slug: "kisan-credit-card-camp-this-weekend",
    title: "Kisan Credit Card Camp This Weekend",
    description: "Special camp for KCC applications and renewals. Bring Aadhaar and land documents.",
    content: [
      "A special Kisan Credit Card camp will be organized this weekend at the Panchayat Bhawan. Representatives from the lead bank and cooperative bank will be present to process new applications and renewals on the spot.",
      "The Kisan Credit Card scheme provides farmers with affordable credit for their agricultural needs. The current interest rate is 4% per annum for loans up to ₹3 lakhs, with additional interest subvention for timely repayment.",
      "Farmers applying for new KCC should bring their Aadhaar card, land ownership documents (7/12 extract), passport-size photographs, and existing bank account details. For renewals, bring the existing KCC and latest land records.",
      "The camp will be open from 10:00 AM to 4:00 PM on both Saturday and Sunday. Bank officials will also provide guidance on other agricultural loan schemes and insurance products."
    ],
    category: "Schemes",
    date: "Jan 6, 2026",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 9,
    slug: "drip-irrigation-workshop-for-farmers",
    title: "Drip Irrigation Workshop for Farmers",
    description: "Learn water-efficient farming techniques from agricultural experts. Free registration.",
    content: [
      "The Agriculture Extension Office is organizing a hands-on workshop on drip irrigation systems for interested farmers. This workshop aims to promote water-efficient farming practices and help farmers reduce irrigation costs.",
      "The workshop will cover the basics of drip irrigation, system design and installation, maintenance tips, and cost-benefit analysis. Participants will get practical experience in setting up a demonstration drip system.",
      "Farmers who adopt drip irrigation can avail up to 55% subsidy under the Pradhan Mantri Krishi Sinchayee Yojana. The workshop will also guide farmers on the application process for this subsidy.",
      "The workshop is scheduled for January 18th at the Community Center from 9:00 AM to 3:00 PM. Lunch will be provided. Registration is free but mandatory. Contact the Agriculture Extension Officer to register."
    ],
    category: "Farming",
    date: "Jan 5, 2026",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    readTime: "4 min read"
  },
  {
    id: 10,
    slug: "republic-day-celebration-plans",
    title: "Republic Day Celebration Plans",
    description: "Flag hoisting ceremony followed by cultural programs at the village ground.",
    content: [
      "The village is preparing for grand Republic Day celebrations on January 26th, 2026. The Gram Panchayat, in association with local schools and youth organizations, has planned a day-long program.",
      "The celebrations will begin with the flag hoisting ceremony at 8:00 AM at the village ground. The Sarpanch will hoist the national flag, followed by the national anthem and a march past by school children and NCC cadets.",
      "Cultural programs including patriotic songs, dances, and skits will be performed by students from all village schools. A special program honoring freedom fighters' families from our village is also planned.",
      "The event will conclude with prize distribution for various competitions held during the week. All villagers are cordially invited to participate in the celebrations and honor our nation."
    ],
    category: "Events",
    date: "Jan 4, 2026",
    image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 11,
    slug: "street-light-installation-in-ward-3",
    title: "Street Light Installation in Ward 3",
    description: "New solar street lights to be installed along the main road and market area.",
    content: [
      "The Gram Panchayat has approved the installation of 25 new solar street lights in Ward 3, covering the main road and market area. This project addresses the long-standing demand from residents for better lighting in these areas.",
      "The solar street lights are energy-efficient and will operate automatically from dusk to dawn. Each light has a battery backup of 12 hours, ensuring uninterrupted lighting even during cloudy days.",
      "The installation work will begin next week and is expected to be completed within 10 days. Residents are requested to cooperate with the installation team and report any issues to the Panchayat office.",
      "This project is funded under the State Rural Infrastructure Development Fund. Similar projects for other wards are being planned and will be implemented in phases."
    ],
    category: "Panchayat",
    date: "Jan 3, 2026",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    readTime: "3 min read"
  },
  {
    id: 12,
    slug: "crop-insurance-deadline-extended",
    title: "Crop Insurance Deadline Extended",
    description: "Last date for Pradhan Mantri Fasal Bima Yojana registration extended to February 15th.",
    content: [
      "Good news for farmers! The deadline for registration under the Pradhan Mantri Fasal Bima Yojana (PMFBY) for the Rabi season has been extended to February 15th, 2026. Farmers who haven't enrolled yet can now avail this opportunity.",
      "PMFBY provides comprehensive insurance coverage against crop loss due to natural calamities, pests, and diseases. The premium rates are highly subsidized - farmers pay only 1.5% for Rabi crops and 2% for Kharif crops.",
      "To enroll, farmers need to visit their bank branch or Common Service Center with land records, Aadhaar card, bank passbook, and sowing certificate. Loanee farmers are automatically covered under the scheme.",
      "The scheme covers all food crops, oilseeds, and commercial/horticultural crops. For any queries, farmers can contact the Agriculture Insurance Company representative at the block office."
    ],
    category: "Schemes",
    date: "Jan 2, 2026",
    image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=800&q=80",
    readTime: "4 min read"
  }
];

export const getNewsBySlug = (slug: string): NewsItem | undefined => {
  return allNewsItems.find(item => item.slug === slug);
};

export const getNewsById = (id: number): NewsItem | undefined => {
  return allNewsItems.find(item => item.id === id);
};
