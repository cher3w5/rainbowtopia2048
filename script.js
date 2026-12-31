/* 🌈 UNRESTRICTED 2048 | CHER. STUDIOS */

:root {
  --board-size: min(92vw, 500px);
  --gap: 10px;
  --board: #5132a0;
  --text: #ffffff;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: "Clear Sans", Arial, sans-serif;
  color: var(--text);

  background:
    radial-gradient(circle at 15% 15%, #ff70d9, transparent 30%),
    radial-gradient(circle at 85% 20%, #46dfff, transparent 30%),
    radial-gradient(circle at 50% 90%, #a44dff, transparent 40%),
    linear-gradient(135deg, #302080, #5936ba, #164cba);
  background-attachment: fixed;
}

/* 🎮 GAME LAYOUT */

.game {
  width: min(94vw, 920px);
  padding: 20px 0;
}

.top-bar,
.actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.top-bar h1 {
  margin: 0 0 12px;
  font-size: clamp(40px, 8vw, 76px);
  line-height: 1;
  color: white;
  text-shadow:
    0 3px 0 #7635bd,
    0 6px 15px #241052,
    0 0 20px #f9a8ff;
}

.actions {
  margin: 12px 0 20px;
}

.actions p {
  margin: 0;
}

.scores {
  display: flex;
  gap: 8px;
}

.score-box {
  min-width: 85px;
  padding: 10px;
  text-align: center;
  text-transform: uppercase;
  font-size: 13px;
  font-weight: bold;
  border-radius: 14px;
  border: 2px solid #c5a6ff;
  background: linear-gradient(#8d6be4, #51329e);
  box-shadow: 0 4px 0 #35206b;
}

.score-box strong {
  display: block;
  font-size: 24px;
}

/* 🌈 BUTTONS */

button {
  padding: 12px 16px;
  border: 1px solid #e2baff;
  border-radius: 12px;
  background: linear-gradient(#bb71ff, #7431d1);
  box-shadow: 0 4px 0 #49208c;
  color: white;
  font: inherit;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: linear-gradient(#d395ff, #9146e8);
}

/* 🎲 BOARD */

.game-layout {
  display: grid;
  grid-template-columns: var(--board-size) minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}

.board-column {
  position: relative;
  min-width: 0;
}

.board {
  width: 100%;
  aspect-ratio: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: var(--gap);
  padding: 12px;
  border: 3px solid #d5b5ff;
  border-radius: 22px;
  background: linear-gradient(145deg, #7454c9, #352078);
  touch-action: none;

  box-shadow:
    0 8px 0 #29175c,
    0 12px 25px rgba(20, 5, 65, 0.5),
    0 0 25px rgba(190, 130, 255, 0.6);
}

/* ✨ 3D TILES */

.tile {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  min-width: 0;
  border-radius: 14px;
  background: rgba(24, 12, 65, 0.4);
  color: white;
  font-size: clamp(24px, 6vw, 52px);
  font-weight: 900;
  text-shadow: 0 2px 3px rgba(0,0,0,0.35);
}

.tile[data-value] {
  background: linear-gradient(
    155deg,
    var(--light),
    var(--tile-color) 48%,
    var(--dark)
  );

  border: 2px solid rgba(255,255,255,0.65);

  box-shadow:
    inset 0 4px 5px rgba(255,255,255,0.65),
    inset 0 -6px 8px rgba(0,0,0,0.2),
    0 5px 0 var(--dark),
    0 7px 10px rgba(0,0,0,0.3);

  animation: tilePop 160ms ease-out;
}

.tile[data-value]::before {
  content: "";
  position: absolute;
  top: 3%;
  left: 6%;
  width: 88%;
  height: 30%;
  border-radius: 10px 10px 50% 50%;
  background: linear-gradient(
    rgba(255,255,255,0.65),
    rgba(255,255,255,0.05)
  );
  pointer-events: none;
}

/* 🌈 RAINBOW TILE COLORS */

.tile[data-value="2"] {
  --light: #a4b8ff;
  --tile-color: #506bff;
  --dark: #2936bb;
}

.tile[data-value="4"] {
  --light: #9affed;
  --tile-color: #00c9b7;
  --dark: #007e87;
}

.tile[data-value="8"] {
  --light: #ffb4f1;
  --tile-color: #f33cbf;
  --dark: #a41188;
}

.tile[data-value="16"] {
  --light: #ffd4a0;
  --tile-color: #ff8133;
  --dark: #c44212;
}

.tile[data-value="32"] {
  --light: #e1b3ff;
  --tile-color: #a23bff;
  --dark: #6120ba;
}

.tile[data-value="64"] {
  --light: #ffb4cc;
  --tile-color: #ff3974;
  --dark: #b51750;
}

.tile[data-value="128"] {
  --light: #ffc5f4;
  --tile-color: #ec3b99;
  --dark: #a31970;
}

.tile[data-value="256"] {
  --light: #fff4a6;
  --tile-color: #ffbf22;
  --dark: #d67b08;
}

.tile[data-value="512"] {
  --light: #c2ff9b;
  --tile-color: #54d62b;
  --dark: #208b23;
}

.tile[data-value="1024"] {
  --light: #f5aaff;
  --tile-color: #d52eff;
  --dark: #8416b8;
}

.tile[data-value="2048"] {
  --light: #fff9b5;
  --tile-color: #ffcb16;
  --dark: #ed7900;
  box-shadow:
    inset 0 4px 8px white,
    0 5px 0 #c46c00,
    0 0 22px #ffdf4d;
}

.tile[data-value="128"],
.tile[data-value="256"],
.tile[data-value="512"] {
  font-size: clamp(20px, 5vw, 42px);
}

.tile[data-value="1024"],
.tile[data-value="2048"] {
  font-size: clamp(17px, 4vw, 36px);
}

@keyframes tilePop {
  from {
    transform: scale(0.85);
    opacity: 0.7;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* 🐣 VIRTUAL PET */

.pet-panel {
  padding: 20px;
  text-align: center;
  border: 2px solid #d4b5ff;
  border-radius: 22px;
  background: linear-gradient(145deg, #7955c7, #46308d);

  box-shadow:
    0 6px 0 #302064,
    0 0 20px rgba(200,150,255,0.4);
}

.pet-panel h2 {
  margin: 0;
  font-size: 26px;
}

.pet-avatar {
  min-height: 104px;
  display: grid;
  place-items: center;
  font-size: 76px;
}

.pet-stage {
  margin: 0;
  font-size: 20px;
  font-weight: bold;
}

.pet-xp {
  margin: 6px 0 12px;
  font-size: 14px;
}

.growth-track {
  height: 12px;
  overflow: hidden;
  border-radius: 8px;
  background: #d8cfc2;
}

.growth-fill {
  width: 0;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(
    90deg,
    #ff48ba,
    #ffdd43,
    #46e9a2,
    #46baff,
    #bd61ff
  );
  transition: width 180ms ease;
}

.growth p {
  min-height: 34px;
  margin: 6px 0 14px;
  font-size: 13px;
}

.pet-needs {
  display: grid;
  gap: 10px;
  text-align: left;
}

.need {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: bold;
}

.need progress {
  width: 100px;
  height: 12px;
  accent-color: #8fba69;
}

.pet-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 18px;
}

.pet-actions button {
  padding: 10px 5px;
  font-size: 13px;
}

.pet-message {
  min-height: 36px;
  margin: 12px 0 0;
  font-size: 13px;
}

/* 🏆 GAME OVER */

.overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: grid;
  place-items: center;
  text-align: center;
  border-radius: 22px;
  background: rgba(62, 30, 130, 0.85);
}

.overlay[hidden] {
  display: none;
}

.overlay h2 {
  margin: 0 0 20px;
  font-size: clamp(36px, 10vw, 64px);
}

.hint {
  text-align: center;
  font-size: 14px;
}

/* 🌈 HOW TO PLAY POPUP */

.how-modal {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px;
  background: rgba(35, 10, 65, 0.65);
}

.how-modal[hidden] {
  display: none !important;
}

.how-popup {
  position: relative;
  width: 100%;
  max-width: 450px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 30px 22px;
  text-align: center;
  border: 4px solid #ff69d2;
  border-radius: 25px;
  background: linear-gradient(135deg, #fff0fa, #f0e4ff, #e0f7ff);
  box-shadow: 0 0 35px #ff69d2;
}

.how-popup h2 {
  color: #d633a6;
}

.how-popup h3 {
  color: #8540d8;
}

.how-popup p {
  color: #333;
  line-height: 1.6;
}

.close-how {
  position: absolute;
  top: 10px;
  right: 15px;
  width: 35px;
  height: 35px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #ff4db8;
}

.merge-example {
  margin: 20px 0;
  font-size: 22px;
  font-weight: bold;
  color: #8540d8;
}

.merge-example span {
  display: inline-block;
  padding: 12px;
  border-radius: 12px;
  background: #ffb3e6;
  color: #333;
}

.got-it {
  padding: 14px 25px;
  border: none;
  border-radius: 25px;
  background: linear-gradient(90deg, #ff4db8, #974dff);
}

/* 🌈 NAVIGATION */

.website-links button {
  margin: 0;
  padding: 12px 22px;
  border: none;
  border-radius: 25px;
  background: linear-gradient(90deg, #ff65b5, #a56cff);
  box-shadow: none;
}

/* 📱 MOBILE */

@media (max-width: 800px) {
  .game-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .board {
    max-width: 500px;
    margin: auto;
  }

  .pet-panel {
    width: min(100%, 500px);
    justify-self: center;
  }
}

@media (max-width: 600px) {
  .top-bar,
  .actions {
    flex-wrap: wrap;
  }

  .top-bar h1 {
    font-size: clamp(36px, 10vw, 58px);
  }

  .game {
    width: 94vw;
  }

  .how-popup {
    padding: 25px 15px;
  }

  .how-popup h2 {
    font-size: 24px;
  }

  .how-popup h3 {
    font-size: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tile[data-value] {
    animation: none;
  }
}
