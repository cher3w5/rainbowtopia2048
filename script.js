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
  width: min(94vw
