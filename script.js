
const board = document.querySelector("#board");


 

// ==========================================
// 🌈 UNRESTRICTED 2048 | CHER. STUDIOS
// COMPLETE GAME JAVASCRIPT
// ==========================================

// GAME SETTINGS
const size = 4;

let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;
let hasShownWin = false;

// PET GROWTH STAGES
const petStages = [
  { name: "Baby", emoji: "🐣", points: 0 },
  { name: "Young", emoji: "🐥", points: 500 },
  { name: "Grown", emoji: "🐤", points: 2000 },
  { name: "Best Friend", emoji: "🐦", points: 6000 }
];

// DEFAULT PET
const defaultPet = {
  points: 0,
  fullness: 70,
  cleanliness: 80,
  happiness: 70
};

// LOAD PET
let pet;

try {
  pet = JSON.parse(localStorage.getItem("2048-pet")) || {
    ...defaultPet
  };
} catch {
  pet = { ...defaultPet };
}

// HTML ELEMENTS
const board = document.querySelector("#board");
const scoreElement = document.querySelector("#score");
const bestElement = document.querySelector("#best");

const overlay = document.querySelector("#overlay");
const overlayTitle = document.querySelector("#overlay-title");

const petAvatar = document.querySelector("#pet-avatar");
const petStage = document.querySelector("#pet-stage");
const petPoints = document.querySelector("#pet-points");

const growthFill = document.querySelector("#growth-fill");
const growthMessage = document.querySelector("#growth-message");
const petMessage = document.querySelector("#pet-message");

// POPUP ELEMENTS
const howToPlayBtn = document.querySelector("#howToPlayBtn");
const howModal =
