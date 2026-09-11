/**
 * Hypnotic full-screen radio-wave field with vertical scroll.
 *
 * Concentric ASCII radio-wave rings expand outward from one or more moving
 * centers while the whole field drifts vertically — a text-free, full-screen
 * terminal animation. Ring expansion and vertical scroll are independent, so
 * the crests sweep outward as the field transports past the viewport.
 */
export const waveSettings = {
  // Timing
  normalDelayMs: 55,
  fastDelayMs: 1,
  /** Normal run loops forever until Ctrl+C. */
  loopForever: true,
  /** Used when loopForever is false, or for --fast previews. */
  frameCount: 180,
  fastFrameCount: 36,

  // Field
  backgroundCharacter: " ",
  /** Brightness ramp mapped from ring intensity (dim → bright). */
  waveCharacters: [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"],
  /** Horizontal scale so rings read as circles (terminal cells are taller). */
  aspectRatio: 0.52,

  // Classic radio-wave ring parameters (the motion under the mesh)
  /** How fast rings expand outward (cells per frame). */
  waveSpeed: 0.85,
  /** Distance between successive ring crests. */
  wavelength: 7.5,
  /** Crest width; lower = thinner arcs, higher = denser bands. */
  thickness: 0.42,
  /** How quickly intensity falls off with distance from center. */
  decay: 0.018,
  /** Soft edge floor so the field stays filmably full. */
  fillFloor: 0.08,
  /** Extra mid-field wash so troughs aren't empty voids. */
  wash: 0.22,
  /** Lightweight grain on the field (0 = clean rings). */
  noise: 0.07,

  // Vertical scroll (independent of wave expansion)
  /**
   * How fast the field drifts vertically (cells per frame).
   * Positive = content scrolls upward; set 0 to freeze scroll.
   */
  scrollSpeed: 0.42,
  /**
   * Scroll direction multiplier: 1 = up, -1 = down.
   * Combined with scrollSpeed for the vertical transport.
   */
  scrollDirection: 1,
  /**
   * Vertical tiling period as a multiple of viewport height.
   * Lets rings scroll off-screen and reappear without emptying the field.
   */
  scrollTileScale: 1.15,

  // Center(s)
  /** One or more pulse origins. Positions are 0–1 fractions of the viewport. */
  centers: [
    { x: 0.5, y: 0.5, weight: 1 },
    { x: 0.28, y: 0.38, weight: 0.55 },
    { x: 0.72, y: 0.62, weight: 0.55 }
  ],
  /**
   * Center motion: "fixed" | "wobble" | "orbit"
   * Keeps the field alive like classic radio-wave demos.
   */
  centerMotion: "wobble",
  centerAmount: 0.07,
  centerSpeed: 0.035
};
