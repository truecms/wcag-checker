// Stubs for 1.4.3 Contrast (Minimum) and 1.4.11 Non-text Contrast.
// Implement sampling of foreground and background pairs, then compute ratios.
export type ContrastPair = { selector: string; fg: string; bg: string; ratio: number; meets: boolean; note?: string; };

export async function analyzeContrast(_html: string): Promise<{ pairs: ContrastPair[] }> {
  return { pairs: [] };
}
