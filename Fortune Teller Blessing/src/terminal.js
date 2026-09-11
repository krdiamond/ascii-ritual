import { waveSettings } from "./blessing.js";

const ansi = {
  reset: "\x1b[0m",
  hideCursor: "\x1b[?25l",
  showCursor: "\x1b[?25h",
  clear: "\x1b[2J",
  home: "\x1b[H",
  dimCyan: "\x1b[2;36m"
};

const isFast = process.argv.includes("--fast");
const delayMs = isFast
  ? waveSettings.fastDelayMs
  : waveSettings.normalDelayMs;
const loopForever = !isFast && waveSettings.loopForever;
const frameLimit = isFast
  ? waveSettings.fastFrameCount
  : waveSettings.frameCount;

let cleanedUp = false;
let frame = 0;

process.on("SIGINT", () => {
  cleanup("\n");
  process.exit(130);
});

try {
  write(ansi.hideCursor);
  await runAnimation();
  cleanup();
} catch (error) {
  cleanup(`\n${error.message}\n`);
  process.exitCode = 1;
}

async function runAnimation() {
  while (loopForever || frame < frameLimit) {
    const { columns, rows } = getViewport();
    write(`${ansi.home}${ansi.clear}${ansi.dimCyan}`);
    write(renderFrame(columns, rows, frame));
    write(ansi.reset);
    frame += 1;
    await pause(delayMs);
  }
}

function cleanup(message = "") {
  if (cleanedUp) {
    return;
  }

  cleanedUp = true;
  write(ansi.reset);
  write(ansi.showCursor);
  if (message) {
    write(message);
  }
}

function pause(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function getViewport() {
  // Leave one row free so the cursor doesn't nudge the viewport on redraw.
  return {
    columns: Math.max(20, process.stdout.columns || 80),
    rows: Math.max(10, (process.stdout.rows || 24) - 1)
  };
}

function renderFrame(columns, rows, frameIndex) {
  const lines = [];

  for (let row = 0; row < rows; row += 1) {
    let line = "";
    for (let column = 0; column < columns; column += 1) {
      const intensity = sampleRadioField(column, row, columns, rows, frameIndex);
      line += getWaveCharacter(intensity);
    }
    lines.push(line);
  }

  return `${lines.join("\n")}\n`;
}

function sampleRadioField(column, row, columns, rows, frameIndex) {
  const centers = waveSettings.centers;
  if (!centers.length) {
    return 0;
  }

  let weighted = 0;
  let totalWeight = 0;
  const t = frameIndex * waveSettings.waveSpeed;
  const scrollOffset = getScrollOffset(frameIndex);
  // Sample in world space so the whole ripple field drifts past the viewport.
  const sampleY = row + scrollOffset;
  const period = Math.max(rows * waveSettings.scrollTileScale, rows);

  for (let index = 0; index < centers.length; index += 1) {
    const center = centers[index];
    const origin = getMovingCenter(center, columns, rows, frameIndex, index);
    const tileBase = Math.floor((sampleY - origin.y) / period);
    let best = 0;

    // Nearby vertical tiles keep rings continuous as they scroll off-screen.
    for (let tile = tileBase - 1; tile <= tileBase + 1; tile += 1) {
      const centerY = origin.y + tile * period;
      const dx = (column - origin.x) * waveSettings.aspectRatio;
      const dy = sampleY - centerY;
      const distance = Math.hypot(dx, dy);

      const phase =
        (distance - t * (0.85 + index * 0.12)) *
        ((Math.PI * 2) / Math.max(waveSettings.wavelength, 0.5));

      // Sharp crests along expanding ring fronts (classic radio ripples).
      const crest = (1 + Math.cos(phase)) * 0.5;
      const sharpened = Math.pow(crest, 1 / Math.max(waveSettings.thickness, 0.05));
      const falloff = Math.exp(-distance * waveSettings.decay);
      const grain =
        waveSettings.noise *
        hashNoise(column, Math.floor(sampleY), frameIndex + index * 17) *
        sharpened;

      best = Math.max(best, sharpened * falloff + grain);
    }

    weighted += best * center.weight;
    totalWeight += center.weight;
  }

  const rings = weighted / totalWeight;
  const ambient =
    waveSettings.wash *
    (0.55 +
      0.45 *
        Math.sin(
          (column + sampleY) * 0.07 + frameIndex * waveSettings.centerSpeed
        ));

  return Math.min(
    1,
    Math.max(rings * 0.92 + ambient * 0.35, waveSettings.fillFloor)
  );
}

/** Vertical transport in cells; independent of waveSpeed. */
function getScrollOffset(frameIndex) {
  return (
    frameIndex *
    waveSettings.scrollSpeed *
    (waveSettings.scrollDirection === 0 ? 0 : Math.sign(waveSettings.scrollDirection) || 1)
  );
}

function getMovingCenter(center, columns, rows, frameIndex, seed) {
  const baseX = center.x * (columns - 1);
  const baseY = center.y * (rows - 1);
  const amount = waveSettings.centerAmount;
  const speed = waveSettings.centerSpeed;
  const motion = waveSettings.centerMotion;

  if (motion === "fixed" || amount <= 0) {
    return { x: baseX, y: baseY };
  }

  const time = frameIndex * speed + seed * 1.7;
  const radiusX = amount * columns;
  const radiusY = amount * rows;

  if (motion === "orbit") {
    return {
      x: baseX + Math.cos(time) * radiusX,
      y: baseY + Math.sin(time) * radiusY
    };
  }

  // Default: gentle wobble
  return {
    x: baseX + Math.sin(time * 1.1) * radiusX,
    y: baseY + Math.cos(time * 0.9 + seed) * radiusY
  };
}

function hashNoise(column, row, frameIndex) {
  const n = Math.sin(column * 12.9898 + row * 78.233 + frameIndex * 0.37) * 43758.5453;
  return n - Math.floor(n);
}

function getWaveCharacter(intensity) {
  const characters = waveSettings.waveCharacters;
  const characterIndex = Math.min(
    characters.length - 1,
    Math.floor(intensity * characters.length)
  );

  if (characterIndex <= 0 && intensity < waveSettings.fillFloor * 1.2) {
    return waveSettings.backgroundCharacter;
  }

  return characters[characterIndex];
}

function write(value) {
  process.stdout.write(value);
}
