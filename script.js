// 🌈 UNRESTRICTED 2048
const size = 4;
const $ = id => document.getElementById(id);
const get = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

let grid = [], score = 0, best = get("2048-best", 0);
let rewards = get("2048-pet-rewards", 0);
let hats = get("2048-hat-points", 0);
let pet = get("2048-pet", {
  points: 0, fullness: 70, cleanliness: 80, happiness: 70
});

const stages
