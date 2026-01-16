export interface DirectoryEntry {
  id: string;
  name: string;
  nickname?: string;
  category: "doctor" | "emergency" | "shop" | "villager";
  phone: string;
  description?: string;
  photo?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  icon: string;
}

export const directoryEntries: DirectoryEntry[] = [
  {
    id: "1",
    name: "Dr. Ram Lal",
    nickname: "Vaidya Ji",
    category: "doctor",
    phone: "98765 43210",
    description: "General Physician",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80",
  },
  {
    id: "2",
    name: "Dr. Sunita Devi",
    nickname: "Didi Doctor",
    category: "doctor",
    phone: "98765 43211",
    description: "Ayurvedic Doctor",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80",
  },
  {
    id: "3",
    name: "Dr. Mohan Singh",
    nickname: "Pashu Doctor",
    category: "doctor",
    phone: "98765 43212",
    description: "Veterinary Doctor",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&q=80",
  },
  {
    id: "4",
    name: "Patel General Store",
    nickname: "Patel Dukan",
    category: "shop",
    phone: "98765 43220",
    description: "Groceries & Daily Needs",
    photo: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=200&q=80",
  },
  {
    id: "5",
    name: "Sharma Kirana",
    nickname: "Sharma Ji Ki Dukan",
    category: "shop",
    phone: "98765 43221",
    description: "Provisions & Grains",
    photo: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200&q=80",
  },
  {
    id: "6",
    name: "Gupta Medical Store",
    nickname: "Dawai Wala",
    category: "shop",
    phone: "98765 43222",
    description: "Medicines & Health Products",
    photo: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=200&q=80",
  },
  {
    id: "7",
    name: "Yadav Hardware",
    nickname: "Hardware Wale",
    category: "shop",
    phone: "98765 43223",
    description: "Tools & Building Materials",
    photo: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=200&q=80",
  },
  {
    id: "8",
    name: "Singh Dairy",
    nickname: "Doodh Wala",
    category: "shop",
    phone: "98765 43224",
    description: "Milk & Dairy Products",
    photo: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=200&q=80",
  },
  {
    id: "9",
    name: "Ramesh Kumar",
    nickname: "Sarpanch Ji",
    category: "villager",
    phone: "98765 11111",
    description: "Village Sarpanch",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: "10",
    name: "Suresh Yadav",
    nickname: "Kisan Bhai",
    category: "villager",
    phone: "98765 22222",
    description: "Farmer",
    photo: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&q=80",
  },
  {
    id: "11",
    name: "Geeta Devi",
    nickname: "Amma Ji",
    category: "villager",
    phone: "98765 33333",
    description: "Self Help Group Leader",
    photo: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&q=80",
  },
  {
    id: "12",
    name: "Mukesh Sharma",
    nickname: "Master Ji",
    category: "villager",
    phone: "98765 44444",
    description: "School Teacher",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    id: "13",
    name: "Lakshmi Bai",
    nickname: "Tai Ji",
    category: "villager",
    phone: "98765 55555",
    description: "Anganwadi Worker",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
  },
  {
    id: "14",
    name: "Village Fire Station",
    category: "emergency",
    phone: "101",
    description: "Fire Emergency",
  },
];

export const emergencyContacts: EmergencyContact[] = [
  { id: "e1", name: "Police", phone: "100", icon: "shield" },
  { id: "e2", name: "Ambulance", phone: "108", icon: "ambulance" },
  { id: "e3", name: "Fire", phone: "101", icon: "fire" },
  { id: "e4", name: "Panchayat Office", phone: "98765 00000", icon: "building" },
];

export const categories = [
  { id: "all", label: "All" },
  { id: "villager", label: "Villagers" },
  { id: "doctor", label: "Doctors" },
  { id: "shop", label: "Shops" },
  { id: "emergency", label: "Emergency" },
];
