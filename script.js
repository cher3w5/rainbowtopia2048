// 🌈 UNRESTRICTED 2048 | Cher. Studios

const size = 4;
const $ = id => document.getElementById(id);

const board = $("board");
const overlay = $("overlay");
const modal = $("howToPlayModal");

let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;
let won = false;

// 🐣 PET STAGES
const stages = [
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

// 💾 STORAGE
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

let pet = { ...defaultPet, ...read("2048-pet", {}) };

function save() {
  try {
    localStorage.setItem("2048-game", JSON.stringify({
      grid, score, best, won
    }));
    localStorage.setItem("2048-best", best);
    localStorage.setItem("2048-pet", JSON.stringify(pet));
  } catch (error) {
    console.error("Save failed:", error);
  }
}

// 🐣 PET DISPLAY
const stageIndex = points =>
  stages.reduce((i, stage, n) =>
    points >= stage.points ? n : i, 0);

function renderPet() {
  const index = stageIndex(pet.points);
  const stage = stages[index];
  const next = stages[index + 1];

  $("pet-avatar").textContent = stage.emoji;
  $("pet-avatar").setAttribute("aria-label", `${stage.name} pet`);
  $("pet-stage").textContent = stage.name;
  $("pet-points").textContent = pet.points;

  ["fullness", "cleanliness", "happiness"].forEach((need, i) => {
    $(["hunger-meter", "clean-meter", "happy-meter"][i]).value = pet[need];
  });

  const progress = next
    ? Math.min(100, (pet.points - stage.points) /
      (next.points - stage.points) * 100)
    : 100;

  $("growth-fill").style.width = `${progress}%`;
  $("growth-message").textContent = next
    ? `${next.points - pet.points} points to ${next.name}`
    : "Your pet is all grown up! 💖";

  $("growth-progress").setAttribute("aria-valuenow", Math.round(progress));
  $("growth-progress").setAttribute("aria-valuetext",
    next ? `${Math.round(progress)}% to ${next.name}` : "Fully grown");
}

// 🍎 PET CARE
function care(need, amount, message) {
  const previous = stageIndex(pet.points);

  pet[need] = Math.min(100, pet[need] + amount);
  pet.points += amount;

  $("pet-message").textContent = `${message} +${amount} pet points!`;

  renderPet();

  if (stageIndex(pet.points) > previous) surprise();

  save();
}

// 🌪️ PET SURPRISES
function surprise() {
  if (Math.random() < 0.01) {
    newGame(false);
    $("pet-message").textContent =
      "🌪️ Tornado! Game score reset. Pet points are safe!";
    return;
  }

  const rewards = Math.random() < 0.5 ? [32] : [8, 8];
  let added = 0;

  rewards.forEach(value => {
    const empty = [];

    grid.forEach((row, y) =>
      row.forEach((tile, x) => {
        if (!tile) empty.push([y, x]);
      })
    );

    if (empty.length) {
      const [y, x] = empty[Math.floor(Math.random() * empty.length)];
      grid[y][x] = value;
      added++;
    }
  });

  $("pet-message").textContent =
    `🎁 Surprise! ${added} bonus tile(s) added!`;

  render();
  save();
}

// 🎮 BOARD
const emptyGrid = () =>
  Array.from({ length: size }, () => Array(size).fill(0));

function addTile() {
  const empty = [];

  grid.forEach((row, y) =>
    row.forEach((value, x) => {
      if (!value) empty.push([y, x]);
    })
  );

  if (!empty.length) return;

  const [y, x] = empty[Math.floor(Math.random() * empty.length)];
  grid[y][x] = Math.random() < 0.9 ? 2 : 4;
}

function render() {
  board.replaceChildren();

  grid.flat().forEach(value => {
    const tile = document.createElement("div");
    tile.className = "tile";

    if (value) {
      tile.textContent = value;
      tile.dataset.value = value;
    }

    board.appendChild(tile);
  });

  $("score").textContent = score;
  $("best").textContent = best;
  renderPet();
}

// ✨ MERGING
function merge(line) {
  const numbers = line.filter(Boolean);
  const result = [];
  let points = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === numbers[i + 1]) {
      numbers[i] *= 2;
      points += numbers[i];
      i++;
    }
    result.push(numbers[i]);
  }

  return {
    line: [...result, ...Array(size - result.length).fill(0)],
    points
  };
}

// 🏆 GAME STATUS
function gameOver() {
  if (grid.flat().includes(0)) return false;

  return grid.every((row, y) =>
    row.every((value, x) =>
      (x === size - 1 || value !== row[x + 1]) &&
      (y === size - 1 || value !== grid[y + 1][x])
    )
  );
}

function showOverlay(message) {
  $("overlay-title").textContent = message;
  overlay.hidden = false;
}

// ⬅️➡️ MOVEMENT
function move(direction) {
  if ((modal && !modal.hidden) || !overlay.hidden) return;

  const before = JSON.stringify(grid);
  let gained = 0;

  for (let i = 0; i < size; i++) {
    const horizontal = ["left", "right"].includes(direction);
    const reverse = ["right", "down"].includes(direction);

    let line = horizontal
      ? [...grid[i]]
      : grid.map(row => row[i]);

    if (reverse) line.reverse();

    const merged = merge(line);
    gained += merged.points;

    if (reverse) merged.line.reverse();

    merged.line.forEach((value, j) => {
      if (horizontal) grid[i][j] = value;
      else grid[j][i] = value;
    });
  }

  if (before === JSON.stringify(grid)) {
    ["fullness", "cleanliness", "happiness"].forEach(need => {
      pet[need] = Math.max(0, pet[need] - 2);
    });

    $("pet-message").textContent =
      "💔 Blocked move! -2 to all pet needs.";
  } else {
    score += gained;
    best = Math.max(best, score);
    addTile();
  }

  render();
  save();

  if (gameOver()) showOverlay("Game Over");
  else if (!won && grid.flat().includes(2048)) {
    won = true;
    save();
    showOverlay("You Win!");
  }
}

// 🎮 NEW GAME
function newGame(showTutorial = true) {
  grid = emptyGrid();
  score = 0;
  won = false;
  overlay.hidden = true;

  addTile();
  addTile();

  render();
  save();

  if (showTutorial) openTutorial();
}

// 🌈 HOW TO PLAY
let previousFocus;

function openTutorial() {
  if (!modal) return;
  previousFocus = document.activeElement;
  modal.hidden = false;
  $("closeHowToPlay")?.focus();
}

function closeTutorial() {
  if (!modal) return;
  modal.hidden = true;
  if (previousFocus?.isConnected) previousFocus.focus();
}

$("howToPlayBtn")?.addEventListener("click", openTutorial);
$("closeHowToPlay")?.addEventListener("click", closeTutorial);
$("gotItBtn")?.addEventListener("click", closeTutorial);

modal?.addEventListener("click", e => {
  if (e.target === modal) closeTutorial();
});

// ⌨️ KEYBOARD
document.addEventListener("keydown", e => {
  if (modal && !modal.hidden && e.key === "Escape") {
    e.preventDefault();
    closeTutorial();
    return;
  }

  const directions = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down"
  };

  if (directions[e.key]) {
    e.preventDefault();
    move(directions[e.key]);
  }
});

// 🎮 BUTTONS
$("new-game")?.addEventListener("click", () => newGame());
$("try-again")?.addEventListener("click", () => newGame());

[
  ["feed-pet", "fullness", 35, "🍎 Yum!"],
  ["bathe-pet", "cleanliness", 40, "🫧 So clean!"],
  ["play-pet", "happiness", 35, "🎾 So fun!"]
].forEach(([id, need, amount, message]) => {
  $(id)?.addEventListener("click", () => care(need, amount, message));
});

$("save-game")?.addEventListener("click", () => {
  save();
  alert("💾 Game saved!");
});

// 📱 MOBILE SWIPE
let touchStart;

board.addEventListener("touchstart", e => {
  touchStart = {
    x: e.changedTouches[0].clientX,
    y: e.changedTouches[0].clientY
  };
}, { passive: true });

board.addEventListener("touchend", e => {
  if (!touchStart) return;

  const dx = e.changedTouches[0].clientX - touchStart.x;
  const dy = e.changedTouches[0].clientY - touchStart.y;
  touchStart = null;

  if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;

  move(Math.abs(dx) > Math.abs(dy)
    ? dx > 0 ? "right" : "left"
    : dy > 0 ? "down" : "up");
});

// 💾 LOAD SAVED GAME
const saved = read("2048-game", null);

if (
  saved &&
  Array.isArray(saved.grid) &&
  saved.grid.length === size &&
  saved.grid.every(row =>
    Array.isArray(row) &&
    row.length === size &&
    row.every(n => Number.isInteger(n) && n >= 0)
  )
) {
  grid = saved.grid;
  score = Number.isFinite(saved.score) ? saved.score : 0;
  best = Math.max(best, Number(saved.best) || 0);
  won = saved.won ?? saved.hasShownWin ?? false;

  render();

  if (gameOver()) showOverlay("Game Over");
} else {
  newGame(false);
}

// 🌈 SHOW TUTORIAL ON PAGE LOAD
openTutorial();

// 💾 AUTO SAVE
setInterval(save, 5000);
window.addEventListener("pagehide", save);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) save();
});
