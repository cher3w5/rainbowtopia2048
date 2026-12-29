// ==========================================
// 🌈 UNRESTRICTED 2048
// GAME + PET SYSTEM
// ==========================================

// GAME VARIABLES
const size = 4;
let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;

// PET REWARD VARIABLES
let petFeedingRewards =
  Number(localStorage.getItem("2048-pet-rewards")) || 0;

let hatPoints =
  Number(localStorage.getItem("2048-hat-points")) || 0;

let petAgeStage = "Baby";
let currentHat = "None";

//
