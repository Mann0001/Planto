import plant1 from "@/assets/svgs/plant1.svg";
import plant2 from "@/assets/svgs/plant2.svg";
import plant3 from "@/assets/svgs/plant3.svg";
import plant4 from "@/assets/svgs/plant4.svg";
import plant5 from "@/assets/svgs/plant5.svg";
import plant6 from "@/assets/svgs/plant6.svg";
import plant7 from "@/assets/svgs/plant7.svg";
import plant8 from "@/assets/svgs/plant8.svg";
import profile1 from "@/assets/svgs/profilePic/profile1.jpg";
import profile2 from "@/assets/svgs/profilePic/profile2.jpg";
import profile3 from "@/assets/svgs/profilePic/profile3.jpg";
import profile4 from "@/assets/svgs/profilePic/profile4.jpg";

export type PlantTone = "lime" | "mint" | "cactus" | "leaf" | "palm" | "aloe";

export const featuredPlant = {
  eyebrow: "Trendy House Plant",
  name: "Calathea plant",
  tone: "lime" as PlantTone,
  image: plant1,
};

export const heroReview = {
  name: "alena Patel",
  image: profile1,
  rating: 5,
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt...",
};

export const trendingPlants = [
  {
    name: "For Small Decs Ai Plat",
    price: "Rs. 599/-",
    tone: "mint" as PlantTone,
    image: plant8,
  },
  {
    name: "For Fresh Decs Ai Plat",
    price: "Rs. 579/-",
    tone: "aloe" as PlantTone,
    image: plant7,
  },
];

export const topSellingPlants = [
  {
    name: "Calathea plant",
    price: "Rs. 359/-",
    tone: "lime" as PlantTone,
    image: plant1,
  },

  {
    name: "Calathea plant",
    price: "Rs. 359/-",
    tone: "mint" as PlantTone,
    image: plant2,
  },

  {
    name: "Calathea plant",
    price: "Rs. 359/-",
    tone: "cactus" as PlantTone,
    image: plant3,
  },

  {
    name: "Calathea plant",
    price: "Rs. 359/-",
    tone: "leaf" as PlantTone,
    image: plant4,
  },

  {
    name: "Calathea plant",
    price: "Rs. 359/-",
    tone: "palm" as PlantTone,
    image: plant5,
  },

  {
    name: "Calathea plant",
    price: "Rs. 359/-",
    tone: "aloe" as PlantTone,
    image: plant6,
  },
];

export const reviews = [
  { name: "Maxn Raval", tone: "from-amber-200 to-stone-700", image: profile2 },
  { name: "venely k", tone: "from-sky-200 to-rose-300", image: profile3 },
  { name: "Lii thakur", tone: "from-stone-100 to-zinc-600", image: profile4 },
];
