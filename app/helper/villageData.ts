// app/helper/villageData.ts
const sarpanchName = "Shri Ram Singh Rajput";
const servingSince = 2020;

export const villageInfo = {
  name: "Saranpur",
  district: "Hisar",
  state: "Haryana",
  pincode: "125050",
};

export const sarpanchInfo = {
  name: sarpanchName,
  title: "Sarpanch (Panchayat President)",
  servingSince,
  tenureStart: 2024,
  tenureEnd: "Present",
  photoUrl:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  description: `Serving ${villageInfo.name} village since ${servingSince}, ${sarpanchName} has been instrumental in bringing digital initiatives and infrastructure development to our community. Under his leadership, the village has seen significant improvements in roads, water supply, and educational facilities.`,
};

export const exSarpanchInfo = {
  name: "Shri Meherchand",
  title: "Ex-Sarpanch",
  tenureStart: 2015,
  tenureEnd: 2020,
  photoUrl:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
  description: `As the former Sarpanch of ${villageInfo.name} from 2015 to 2020, He played a vital role in laying the foundation for the village's development. He initiated key projects in education, healthcare, and sanitation, including the construction of the primary school building and the village dispensary.`,
};

export const allLeaders = [sarpanchInfo, exSarpanchInfo];