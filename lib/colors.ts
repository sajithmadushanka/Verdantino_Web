

export const colors = {
  // Core brand palette
  canvas: "#EBEBD8",     // Warm ivory background
  primary: "#527D43",   // Main botanical green
  forest: "#527D43",    //Main green background
  sage: "#A8B99A",      // Soft sage green

  // Supporting tones
  mist: "#F2F2E5",      // Light background / surface
  ink: "#242C1B",       // Primary text
  muted: "#5B6846",     // Secondary text

  // Additional accents
  botanical: "#6F9958", // Fresh green highlights
  border: "#D8DDCC",    // Subtle borders
} as const;


export type ThemeColors = typeof colors;
export type ColorKey = keyof ThemeColors;
