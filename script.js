const size = 4;
let grid = [];
let score = 0;
let best = Number(localStorage.getItem("2048-best")) || 0;

// 🐾 PET FEEDING BONUS TILE SYSTEM

let petFeedingRewards = 0;

// UPDATE PET REWARD COUNTER

function updatePetRewardCounter() {
    const counter = document.getElementById("pet-reward-count");
    const rewardBox = document.querySelector(".pet-reward-counter");

    if (!counter) return;

    counter.textContent = petFeedingRewards;

    if (rewardBox) {
        rewardBox.classList.remove("reward-pop");

        void rewardBox.offsetWidth;

        rewardBox.classList.add("reward-pop");
    }
}

    
// 🐾 PET FEEDING BONUS TILE REWARD SYSTEM

function rewardPetFeeding() {
    const bonusTiles = [2, 4, 8, 16, 32];

    // Find empty spaces on the game board
    const emptyCells = [];

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            if (grid[row][col] === 0) {
                emptyCells.push({ row, col });
            }
        }
    }

    // Check if the board is full
    if (emptyCells.length === 0) {
        showPetRewardMessage(
            "Board full! No bonus tile available."
        );
        return;
    }

    // Choose a random bonus tile
    const randomBonus =
        bonusTiles[Math.floor(Math.random() * bonusTiles.length)];

    // Choose a random empty space
    const randomCell =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    // Add bonus tile to board
    grid[randomCell.row][randomCell.col] = randomBonus;

    // Increase pet reward counter
    petFeedingRewards++;
    updatePetRewardCounter();

    // Save and update game board
    saveGame();
    render();

    // Show rainbow celebration
    showPetRewardMessage(
        `🐾 Pet Fed! You earned a ${randomBonus} bonus tile! 🌈`
    );
}
// 🌈 REWARD MESSAGE

function showPetRewardMessage(message) {
    let rewardBox = document.getElementById("pet-reward-message");

    if (!rewardBox) {
        rewardBox = document.createElement("div");
        rewardBox.id = "pet-reward-message";
        document.body.appendChild(rewardBox);
    }

    rewardBox.textContent = message;

    rewardBox.classList.add("show");

    clearTimeout(showPetRewardMessage.timer);

    showPetRewardMessage.timer = setTimeout(() => {
        rewardBox.classList.remove("show");
    }, 2500);
}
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

      if (isGameOver()) showOverlay("Game Over");
      return;
    }
  } catch (error) {
    console.warn("Could not load saved game:", error);
  }

  startGame();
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

// START NEW GAME
function startGame() {
  grid = createEmptyGrid();
  score = 0;

  overlay.hidden = true;

  addRandomTile();
  addRandomTile();

  saveGame();
  render();
}

// NEW GAME BUTTON
document.querySelector("#new-game")
  .addEventListener("click", startGame);

document.querySelector("#try-again")
  .addEventListener("click", startGame);

// PET BUTTONS
document.querySelector("#feed-pet")
  .addEventListener("click", () => {
    care("Yum! Your pet enjoyed a tasty snack.", {
      fullness: 35
    });

    rewardPetFeeding();
  });

document.querySelector("#bathe-pet")
  .addEventListener("click", () => {
    care("So fresh and clean!", {
      cleanliness: 40
    });
  });

document.querySelector("#play-pet")
  .addEventListener("click", () => {
    care("Your pet had a great time playing!", {
      happiness: 35
    });

    // 🎩 Earn 3 hat points for playing
    earnHatPoints(3);

    // 🌈 Make your pet perform a random trick!
    crazyPetTrick();
  });
// KEYBOARD CONTROLS
window.addEventListener("keydown", event => {
  const directions = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down"
  };

  if (directions[event.key]) {
    event.preventDefault();
    move(directions[event.key]);
  }
});

// MOBILE TOUCH CONTROLS
let touchStart = null;

board.addEventListener("touchstart", event => {
  const touch = event.changedTouches[0];

  touchStart = {
    x: touch.clientX,
    y: touch.clientY
  };
}, { passive: true });

board.addEventListener("touchend", event => {
  if (!touchStart) return;

  const touch = event.changedTouches[0];

  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;

  touchStart = null;

  if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;

  if (Math.abs(dx) > Math.abs(dy)) {
    move(dx > 0 ? "right" : "left");
  } else {
    move(dy > 0 ? "down" : "up");
  }
});

// SLIDING ANIMATION
function renderSliding(direction) {
  const oldTiles = Array.from(
    board.querySelectorAll(".tile[data-value]")
  ).map(tile => ({
    value: tile.dataset.value,
    rect: tile.getBoundingClientRect(),
    used: false
  }));

  render();

  board.querySelectorAll(".tile[data-value]")
    .forEach(tile => {
      const match = oldTiles.find(old =>
        !old.used && old.value === tile.dataset.value
      );

      if (!match) return;

      match.used = true;

      const rect = tile.getBoundingClientRect();
      const dx = match.rect.left - rect.left;
      const dy = match.rect.top - rect.top;

      if (dx === 0 && dy === 0) return;

      tile.animate([
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: "translate(0, 0)" }
      ], {
        duration: 140,
        easing: "ease-out"
      });
    });
}

// BACKUP AUTOSAVE
window.addEventListener("pagehide", saveGame);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    saveGame();
  }
});

setInterval(saveGame, 5000);
// MOBILE SWIPE SUPPORT

let touchStartX = 0;
let touchStartY = 0;

const mobileBoard = document.querySelector(
  "#game-board, .game-board, .grid-container"
);

if (mobileBoard) {
  mobileBoard.style.touchAction = "none";

  mobileBoard.addEventListener("touchstart", function(e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  mobileBoard.addEventListener("touchend", function(e) {
    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;

    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (Math.max(Math.abs(diffX), Math.abs(diffY)) < 30) {
      return;
    }

    let direction;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      direction = diffX > 0 ? "right" : "left";
    } else {
      direction = diffY > 0 ? "down" : "up";
    }

    // Connect to your existing movement function
    if (typeof move === "function") {
      move(direction);
    }
  }, { passive: true });
}
// LOAD SAVED GAME
loadGame();

// 🌈 PET HAT REWARD SYSTEM

let hatPoints = 0;
let petAgeStage = "Baby";
let currentHat = "None";

const petHats = [
    { age: "Baby", points: 5, hat: "🎀 Baby Bow" },
    { age: "Child", points: 15, hat: "🧢 Rainbow Cap" },
    { age: "Teen", points: 30, hat: "👑 Sparkle Crown" },
    { age: "Adult", points: 50, hat: "🎩 Magic Top Hat" }
];

function earnHatPoints(amount) {
    hatPoints += amount;

    const ageIndex = Math.min(
        Math.floor(hatPoints / 15),
        3
    );

    petAgeStage = ["Baby", "Child", "Teen", "Adult"][ageIndex];

    petHats.forEach(item => {
        if (
            item.age === petAgeStage &&
            hatPoints >= item.points
        ) {
            currentHat = item.hat;
        }
    });

    updateHatDisplay();
}

function updateHatDisplay() {
    document.getElementById("hat-points").textContent = hatPoints;
    document.getElementById("pet-age").textContent = petAgeStage;
    document.getElementById("current-hat").textContent = currentHat;
}
function crazyPetTrick() {
    const pet = document.querySelector(".pet-character");

    if (!pet) return;

    const tricks = [
        "pet-spin",
        "pet-flip",
        "pet-bounce",
        "pet-wiggle"
    ];

    const trick = tricks[Math.floor(Math.random() * tricks.length)];

    pet.classList.remove(...tricks);

    void pet.offsetWidth;

    pet.classList.add(trick);

    pet.addEventListener("animationend", () => {
        pet.classList.remove(trick);
    }, { once: true });
}
