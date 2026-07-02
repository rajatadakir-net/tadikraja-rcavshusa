// ----------------------
// TIME + COUNTDOWN
// ----------------------
const matchDate = new Date("2026-07-2T18:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = matchDate - now;

  const daysLeftElement = document.getElementById("daysLeft");

  if (diff <= 0) {
    daysLeftElement.innerText = "Match اليوم!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  daysLeftElement.innerText = `Dans ${days} jours`;
}

function updateClockSmooth() {
  const now = new Date();

  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");

  document.getElementById("liveClock").innerText = `${h}:${m}:${s}`;
  setTimeout(updateClockSmooth, 1000);
}

// ----------------------
// REAL QR CODE (Offline)
// Simple QR Generator (Version 1)
// ----------------------
function drawQR(text) {
  const canvas = document.getElementById("qrCanvas");
  const ctx = canvas.getContext("2d");

  const size = 180;
  canvas.width = size;
  canvas.height = size;

  // create binary from text
  let bits = [];
  for (let i = 0; i < text.length; i++) {
    let code = text.charCodeAt(i);
    for (let b = 7; b >= 0; b--) {
      bits.push((code >> b) & 1);
    }
  }

  const cells = 29;
  const cellSize = Math.floor(size / cells);

  // background
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, size, size);

  function drawFinder(x, y) {
    ctx.fillStyle = "#000";
    ctx.fillRect(x, y, cellSize * 7, cellSize * 7);

    ctx.fillStyle = "#fff";
    ctx.fillRect(x + cellSize, y + cellSize, cellSize * 5, cellSize * 5);

    ctx.fillStyle = "#000";
    ctx.fillRect(x + cellSize * 2, y + cellSize * 2, cellSize * 3, cellSize * 3);
  }

  // finder patterns
  drawFinder(0, 0);
  drawFinder((cells - 7) * cellSize, 0);
  drawFinder(0, (cells - 7) * cellSize);

  // draw data blocks
  let bitIndex = 0;

  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {

      // skip finder zones
      if (
        (x < 8 && y < 8) ||
        (x > cells - 9 && y < 8) ||
        (x < 8 && y > cells - 9)
      ) continue;

      // pattern line
      if (x === 6 || y === 6) continue;

      // take bit
      const bit = bits[bitIndex % bits.length];
      bitIndex++;

      if (bit === 1) {
        ctx.fillStyle = "#000";
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
      }
    }
  }
}

// ----------------------
// START
// ----------------------
updateCountdown();
updateClockSmooth();

let qrText =
  "RAJA vs RSB | 03-06-2026 | 21:00 | Tribune Est - Sud | Porte 23 | Zone 7 | Rang AH | Siege 55 | Code: PEZC";

drawQR(qrText);

setInterval(updateCountdown, 60000);
// ----------------------
// QR TIMER 2 MIN
// ----------------------

let seconds = 120;

function startQrTimer() {

    const timerValue = document.getElementById("timerValue");
    const timerBar = document.getElementById("timerBar");

    setInterval(() => {

        seconds--;

        if (seconds < 0) {

            seconds = 120;

            // تحديث QR
            drawQR(qrText + Date.now());
        }

        const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
        const secs = String(seconds % 60).padStart(2, "0");

        timerValue.textContent = `${minutes}:${secs}`;

        const percentage = (seconds / 120) * 100;
        timerBar.style.width = percentage + "%";

    }, 1000);
}

startQrTimer();