// =============================================================================
// Read this file top to bottom — that is the order things happen.
// =============================================================================

const terminal = document.getElementById('terminal')
const display = document.getElementById('display')
const statusEl = document.getElementById('status')
const startBtn = document.getElementById('start')

// The phrase the ritual holds on (printed indented to align under "start").
// Starts full; helpers like dissolveToRumination may shrink it.
const FULL_PHRASE = 'End Rumination Through Decisive Acceptance'
let PHRASE = FULL_PHRASE

let output = [] // the lines printed under the prompt
let indent = '    '
let offset = 0 // extra spaces past the indent; where the phrase currently sits
let timer

// The phrase at its current horizontal position.
function line() {
  return indent + ' '.repeat(offset) + PHRASE
}

// Redraw the terminal on screen. After typing, the prompt is always "start";
// the cursor only shows while that word is being typed.
function updateScreen(typed = 'start', showCursor = false) {
  display.replaceChildren()

  const prompt = document.createElement('span')
  prompt.textContent = '  > ' + typed
  display.appendChild(prompt)

  if (showCursor) {
    const cursor = document.createElement('span')
    cursor.className =
      'ml-px inline-block h-[1em] w-[0.6em] translate-y-px bg-white align-text-bottom [animation:cursor-blink_1s_step-end_infinite]'
    display.appendChild(cursor)
  }

  if (output.length) {
    display.appendChild(document.createTextNode('\n' + output.join('\n')))
  }

  terminal.scrollTop = terminal.scrollHeight
}

// -----------------------------------------------------------------------------
// Start button
// -----------------------------------------------------------------------------

startBtn.addEventListener('click', () => {
  clearInterval(timer)
  output = []
  offset = 0
  PHRASE = FULL_PHRASE

  terminal.hidden = false
  startBtn.hidden = true
  statusEl.textContent = 'Ritual started.'

  // Prefer less motion? Show everything at once instead of animating.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    output = Array(34).fill(indent + PHRASE)
    startBtn.hidden = false
    statusEl.textContent = 'Ritual complete.'
    updateScreen()
    return
  }

  typeStartWord()
})

// -----------------------------------------------------------------------------
// Step 1: type the word "start", then start printing the phrase
// -----------------------------------------------------------------------------

function typeStartWord() {
  const word = 'start'
  let charIndex = 0
  let ticks = 0
  const showCursor = true

  // Blink the cursor alone for a moment, then type each letter.
  updateScreen('', showCursor)
  timer = setInterval(() => {
    ticks += 1
    if (ticks <= 4) return

    if (charIndex < word.length) {
      charIndex += 1
      updateScreen(word.slice(0, charIndex), showCursor)
      return
    }

    clearInterval(timer)
    runRitual()
  }, 140)
}

// -----------------------------------------------------------------------------
// Step 2: print the phrase over and over, then finish
// -----------------------------------------------------------------------------

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Each helper only animates itself and awaits until it's done. It reads and
// updates `offset`, so every step continues from where the last one left off.
// None of them touch the buttons or status — that's runRitual's job.
async function printPhrase(n) {
  for (let i = 0; i < n; i += 1) {
    output.push(line())
    updateScreen()
    await wait(45)
  }
}

async function moveRight(n) {
  for (let i = 0; i < n; i += 1) {
    offset += 1
    output.push(line())
    updateScreen()
    await wait(45)
  }
}

async function moveLeft(n) {
  for (let i = 0; i < n; i += 1) {
    offset = Math.max(0, offset - 1)
    output.push(line())
    updateScreen()
    await wait(45)
  }
}

// Rock the whole phrase left and right like a pendulum, then return home.
async function sway(n) {
  const home = offset
  for (let i = 0; i < n; i += 1) {
    offset = Math.max(0, home + Math.round(Math.sin((i / 6) * Math.PI) * 18))
    output.push(line())
    updateScreen()
    await wait(45)
  }
  offset = home
}

// Drop one character per line until only `target` remains:
// first from the right, then from the left (target stays put).
// Updates PHRASE as it goes, so later steps only see what's left.
async function dissolveToWord(target) {
  const targetStart = PHRASE.indexOf(target)
  if (targetStart === -1) return
  const targetEnd = targetStart + target.length

  // Eat characters to the right of the target.
  while (PHRASE.length > targetEnd) {
    PHRASE = PHRASE.slice(0, -1)
    output.push(line())
    updateScreen()
    await wait(45)
  }

  // Eat characters to the left of the target; bump offset so it stays put.
  while (PHRASE.length > target.length) {
    PHRASE = PHRASE.slice(1)
    offset += 1
    output.push(line())
    updateScreen()
    await wait(45)
  }
}

// Rebuild the full phrase around `target`: left side first, then right.
async function restoreFromWord(target) {
  const targetStart = FULL_PHRASE.indexOf(target)
  if (targetStart === -1) return

  const leftPart = FULL_PHRASE.slice(0, targetStart)
  const rightPart = FULL_PHRASE.slice(targetStart + target.length)

  const currentStart = PHRASE.indexOf(target)
  if (currentStart === -1) return

  const currentLeft = PHRASE.slice(0, currentStart)
  const currentRight = PHRASE.slice(currentStart + target.length)

  // Put back missing left characters (closest to the target first).
  const missingLeft = leftPart.slice(0, leftPart.length - currentLeft.length)
  for (let i = missingLeft.length - 1; i >= 0; i -= 1) {
    PHRASE = missingLeft[i] + PHRASE
    offset = Math.max(0, offset - 1)
    output.push(line())
    updateScreen()
    await wait(45)
  }

  // Put back missing right characters.
  const missingRight = rightPart.slice(currentRight.length)
  for (let i = 0; i < missingRight.length; i += 1) {
    PHRASE += missingRight[i]
    output.push(line())
    updateScreen()
    await wait(45)
  }
}

async function dissolveToRumination() {
  await dissolveToWord('Rumination')
}

async function restorePhrase() {
  await restoreFromWord('Rumination')
}

async function dissolveToAcceptance() {
  await dissolveToWord('Acceptance')
}

async function restoreAcceptance() {
  await restoreFromWord('Acceptance')
}

// The order things happen. Add, remove, or reorder these to craft the look.
const ritualSteps = [
  // () => printPhrase(20),
  // () => moveRight(70),
  // () => moveLeft(70),
  // () => moveRight(10),
  // () => moveLeft(10),
  // () => moveRight(10),
  // () => moveLeft(10),
  // () => moveRight(10),
  // () => moveLeft(10),
  // () => sway(97),
  // () => moveRight(30),
  // () => moveLeft(30),
  () => printPhrase(50),
  () => dissolveToRumination(),
  () => moveRight(30),
  () => restorePhrase(),
  () => dissolveToAcceptance(),
  () => printPhrase(5),
  () => moveLeft(62),
  () => moveRight(70),
  () => restoreAcceptance(),

]

// Play each step, waiting for one to finish before starting the next.
async function runRitual() {
  for (const step of ritualSteps) {
    await step()
  }

  startBtn.hidden = false
  statusEl.textContent = 'Ritual complete.'
}