// 🌈 UNRESTRICTED 2048 | CHER. STUDIOS

const size = 4;
let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;

// 🐾 PET SYSTEM
const petStages = [
  { name: "Baby", emoji: "🐣", points: 0 },
  { name: "Young", emoji: "🐥", points: 500 },
  { name: "Grown", emoji: "🐤", points: 2000 },
  { name: "Best Friend", emoji: "🐦", points: 6000 }
];

const defaultPet = {
  points: 0,
  fullness: 70,
  cleanliness: 80,
  happiness: 70
};

let pet;

try {
  pet = {
    ...defaultPet,
    ...JSON.parse(localStorage.getItem("2048-pet"))
  };
} catch {
  pet = { ...defaultPet };
}

// 🎁 REWARDS
let petFeedingRewards =
  Number(localStorage.getItem("
