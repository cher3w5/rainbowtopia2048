const size = 4;
let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;

const petStages = [
  { name: "Baby", emoji: "🐣", points: 0 },
  { name: "Young", emoji: "🐥", points: 500 },
  { name: "Grown", emoji: "🐤", points: 2000 },
  { name: "Best Friend", emoji: "🐦", points: 6000 },
];

let pet;
try {
  pet = JSON.parse(localStorage.getItem("2048-pet")) || {
    points: 0,
    fullness: 70,
    cleanliness: 80,
    happiness: 70,
  };
} catch {
  pet = {
    points: 0,
    fullness: 70,
    cleanliness: 80,
    happiness: 70,
  };
}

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

// SAVE PET
function savePet() {
  localStorage.setItem("2048-pet", JSON.stringify(pet));
}

// SAVE BOARD AND SCORE
function saveGame() {
  try {
    const gameData = {
      grid: grid,
      score: score,
      best: best,
      savedAt: Date.now()
    };

    localStorage.setItem("2048-game", JSON.stringify(gameData));
    localStorage.setItem("2048-best", best);
  } catch (error) {
    console.error("Could not save game:", error);
  }
}

// LOAD SAVED GAME
function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem("2048-game"));

    if (
      saved &&
      Array.isArray(saved.grid) &&
      saved.grid.length === size &&
      saved.grid.every(row =>
        Array.isArray(row) &&
        row.length === size &&
        row.every(value =>
          Number.isInteger(value) && value >= 0
        )
      ) &&
      Number.isFinite(saved.score) &&
      saved.score >= 0
    ) {
      grid = saved.grid;
      score = saved.score;

      if (Number.isFinite(saved.best)) {
        best = Math.max(best, saved.best);
      }

      localStorage.setItem("2048-best", best);
      overlay.hidden = true;
      render();

    if (isGameOver()) {
  showOverlay("Game Over");
}

return true;
    }
  } catch (error) {
    console.warn("Could not load saved game:", error);
  }

  startGame();
return false;

}

// PET DISPLAY
function renderPet() {
  const stageIndex = petStages.reduce((current, stage, index) => (
    pet.points >= stage.points ? index : current
  ), 0);

  const stage = petStages[stageIndex];
  const nextStage = petStages[stageIndex + 1];

  petAvatar.textContent = stage.emoji;
  petAvatar.setAttribute("aria-label", `${stage.name} pet`);
  petStage.textContent = stage.name;
  petPoints.textContent = pet.points;

  document.querySelector("#hunger-meter").value = pet.fullness;
  document.querySelector("#clean-meter").value = pet.cleanliness;
  document.querySelector("#happy-meter").value = pet.happiness;

  if (nextStage) {
    const progress =
      ((pet.points - stage.points) /
      (nextStage.points - stage.points)) * 100;

    growthFill.style.width = `${progress}%`;
    growthMessage.textContent =
      `${nextStage.points - pet.points} points to ${nextStage.name}`;

    document.querySelector("#growth-progress")
      .setAttribute("aria-valuenow", Math.round(progress));

    document.querySelector("#growth-progress")
      .setAttribute("aria-valuetext", `${Math.round(progress)}% to ${nextStage.name}`);
  } else {
    growthFill.style.width = "100%";
    growthMessage.textContent = "Your pet is all grown up!";

    document.querySelector("#growth-progress")
      .setAttribute("aria-valuenow", "100");

    document.querySelector("#growth-progress")
      .setAttribute("aria-valuetext", "Fully grown");
  }
}

// PET CARE
function care(message, changes) {
  Object.entries(changes).forEach(([need, amount]) => {
    pet[need] = Math.min(100, pet[need] + amount);
  });

  petMessage.textContent = message;
  savePet();
  renderPet();
}

// EMPTY BOARD
function createEmptyGrid() {
  return Array.from(
    { length: size },
    () => Array(size).fill(0)
  );
}

// ADD RANDOM TILE
function addRandomTile() {
  const empty = [];

  grid.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value === 0) empty.push({ x, y });
    });
  });

  if (!empty.length) return;

  const { x, y } =
    empty[Math.floor(Math.random() * empty.length)];

  grid[y][x] = Math.random() < 0.9 ? 2 : 4;
}

// DISPLAY BOARD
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

// MERGE TILES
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
      result.push(compact[i]);
    }
  }

  while (result.length < size) result.push(0);

  return { line: result, gained };
}

// MOVE TILES
function move(direction) {

  // Don't move tiles while tutorial is open
  if (howModal && !howModal.hidden) {
    return;
  }
  const previous = JSON.stringify(grid);
  let gained = 0;

  for (let i = 0; i < size; i++) {
    let line;

    if (direction === "left" || direction === "right") {
      line = [...grid[i]];
      if (direction === "right") line.reverse();
    } else {
      line = grid.map(row => row[i]);
      if (direction === "down") line.reverse();
    }

    const collapsed = collapseLine(line);
    gained += collapsed.gained;

    let result = collapsed.line;

    if (direction === "right" || direction === "down") {
      result = result.reverse();
    }

    if (direction === "left" || direction === "right") {
      grid[i] = result;
    } else {
      result.forEach((value, rowIndex) => {
        grid[rowIndex][i] = value;
      });
    }
  }

  if (previous !== JSON.stringify(grid)) {
    score += gained;
    pet.points += gained;

    pet.fullness = Math.max(0, pet.fullness - 2);
    pet.cleanliness = Math.max(0, pet.cleanliness - 1);
    pet.happiness = Math.max(0, pet.happiness - 2);

    savePet();

    if (score > best) {
      best = score;
    }

    addRandomTile();
    saveGame();
    renderSliding(direction);
  }

  if (isGameOver()) {
    showOverlay("Game Over");
  } else if (hasWon() && overlay.hidden) {
    showOverlay("You Win!");
  }
}

// CHECK GAME OVER
function isGameOver() {
  if (grid.flat().includes(0)) return false;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (x < size - 1 && grid[y][x] === grid[y][x + 1]) {
        return false;
      }

      if (y < size - 1 && grid[y][x] === grid[y + 1][x]) {
        return false;
      }
    }
  }

  return true;
}

// CHECK WIN
function hasWon() {
  return grid.flat().includes(2048);
}

// GAME OVER MESSAGE
function showOverlay(title) {
  overlayTitle.textContent = title;
  overlay.hidden = false;
}

// 🌈 HOW TO PLAY POPUP

const howToPlayBtn = document.getElementById("howToPlayBtn");
const howModal = document.getElementById("howToPlayModal");
const closeHow = document.getElementById("closeHowToPlay");
const gotItBtn = document.getElementById("gotItBtn");

let previousFocus = null;

// OPEN POPUP
function openHowToPlay() {
  if (!howModal) return;

  previousFocus = document.activeElement;
  howModal.hidden = false;

  closeHow?.focus();
}

// CLOSE POPUP
function closeHowToPlay() {
  if (!howModal) return;

  howModal.hidden = true;

  if (previousFocus?.isConnected) {
    previousFocus.focus();
  }
}

// HOW TO PLAY BUTTON
howToPlayBtn?.addEventListener("click", openHowToPlay);

// CLOSE X
closeHow?.addEventListener("click", closeHowToPlay);

// GOT IT BUTTON
gotItBtn?.addEventListener("click", closeHowToPlay);

// CLICK OUTSIDE TO CLOSE
howModal?.addEventListener("click", function(event) {
  if (event.target === howModal) {
    closeHowToPlay();
  }
});

// ESCAPE KEY AND TAB NAVIGATION
document.addEventListener("keydown", function(event) {
  if (!howModal || howModal.hidden) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeHowToPlay();
  }

  if (event.key === "Tab") {
    const focusable = [closeHow, gotItBtn].filter(Boolean);

    if (!focusable.length) return;

    const current = focusable.indexOf(document.activeElement);

    if (event.shiftKey && current <= 0) {
      event.preventDefault();
      focusable[focusable.length - 1].focus();
    } else if (!event.shiftKey && current >= focusable.length - 1) {
      event.preventDefault();
      focusable[0].focus();
    }
  }
});

// 🌈 SHOW POPUP WHEN PAGE LOADS
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", openHowToPlay);
} else {
  openHowToPlay();
}
