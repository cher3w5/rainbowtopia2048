// UNRESTRICTED 2048 | Cher. Studios

const size = 4;
let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;

const petStages = [
  { name: "Baby", emoji: "🐣", points: 0 },
  { name: "Young", emoji: "🐥", points: 500 },
  { name: "Grown", emoji: "🐤", points: 2000 },
  { name: "Best Friend", emoji: "🐦", points: 6000 }
];

const petHats = [
  { points: 5, name: "Baby Bow", emoji: "🎀" },
  { points: 15, name: "Rainbow Cap", emoji: "🧢" },
  { points: 30, name: "Sparkle Crown", emoji: "👑" },
  { points: 50, name: "Magic Top Hat", emoji: "🎩" }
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

let petFeedingRewards =
  Number(localStorage.getItem("2048-pet-rewards")) || 0;

let hatPoints =
  Number(localStorage.getItem("2048-hat-points")) || 0;

const $ = id => document.getElementById(id);

const board = $("board");
const scoreElement = $("score");
const bestElement = $("best");
const overlay = $("overlay");
const overlayTitle = $("overlay-title");
const petAvatar = $("pet-avatar");
const petStage = $("pet-stage");
const petPoints = $("pet-points");
const growthFill = $("growth-fill");
const growthMessage = $("growth-message");
const petMessage = $("pet-message");

function savePet() {
  localStorage.setItem("2048-pet", JSON.stringify(pet));
}

function saveGame() {
  try {
    localStorage.setItem("2048-game", JSON.stringify({
      grid, score, best, savedAt: Date.now()
    }));
    localStorage.setItem("2048-best", best);
  } catch (error) {
    console.error("Could not save game:", error);
  }
}

function saveRewards() {
  localStorage.setItem("2048-pet-rewards", petFeedingRewards);
  localStorage.setItem("2048-hat-points", hatPoints);
}

function saveAll() {
  saveGame();
  savePet();
  saveRewards();
}

function createEmptyGrid() {
  return Array.from({ length: size }, () => Array(size).fill(0));
}

function addRandomTile() {
  const empty = [];
  grid.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value === 0) empty.push({ x, y });
    });
  });

  if (!empty.length) return false;

  const { x, y } = empty[Math.floor(Math.random() * empty.length)];
  grid[y][x] = Math.random() < 0.9 ? 2 : 4;
  return true;
}

function renderPet() {
  const stageIndex = petStages.reduce(
    (current, stage, index) =>
      pet.points >= stage.points ? index : current, 0
  );

  const stage = petStages[stageIndex];
  const nextStage = petStages[stageIndex + 1];

  petAvatar.textContent = stage.emoji;
  petAvatar.setAttribute("aria-label", `${stage.name} pet`);
  petStage.textContent = stage.name;
  petPoints.textContent = pet.points;

  $("hunger-meter").value = pet.fullness;
  $("clean-meter").value = pet.cleanliness;
  $("happy-meter").value = pet.happiness;

  if (nextStage) {
    const progress =
      ((pet.points - stage.points) /
      (nextStage.points - stage.points)) * 100;

    growthFill.style.width = `${progress}%`;
    growthMessage.textContent =
      `${nextStage.points - pet.points} points to ${nextStage.name}`;

    $("growth-progress").setAttribute(
      "aria-valuenow", Math.round(progress)
    );
    $("growth-progress").setAttribute(
      "aria-valuetext", `${Math.round(progress)}% to ${nextStage.name}`
    );
  } else {
    growthFill.style.width = "100%";
    growthMessage.textContent = "Your pet is all grown up!";
    $("growth-progress").setAttribute("aria-valuenow", "100");
    $("growth-progress").setAttribute("aria-valuetext", "Fully grown");
  }

  updateHatDisplay();
}

function render() {
  board.innerHTML = "";

  grid.flat().forEach(value => {
    const tile = document.createElement("div");
    tile.className = "tile";

    if (value) {
      tile.textContent = value;
      tile.dataset.value = value;
    }

    board.appendChild(tile);
  });

  scoreElement.textContent = score;
  bestElement.textContent = best;
  renderPet();
}

function collapseLine(line) {
  const compact = line.filter(Boolean);
  const result = [];
  let gained = 0;

  for (let i = 0; i < compact.length; i++) {
    if (compact[i] === compact[i + 1]) {
      const merged = compact[i] * 2;
      result.push(merged);
      gained += merged;
      i++;
    } else {
      result.
// 🎁 REWARDS
let petFeedingRewards =
  Number(localStorage.getItem("
