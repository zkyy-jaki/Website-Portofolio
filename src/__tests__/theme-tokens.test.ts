import { describe, expect, it } from 'vitest';
// @ts-expect-error Tailwind JS config has no .d.ts declaration
import tailwindConfig from '../../tailwind.config.js';

describe('Dual-tone dark slate theme tokens', () => {
  it('defines obsidian-slate surfaces and complementary amber + teal accents', () => {
    const colors = tailwindConfig.theme.extend.colors;
    expect(colors.deep).toBe('#0A0D12');
    expect(colors.canvas).toBe('#0E1116');
    expect(colors.surface).toBe('#151A22');
    expect(colors.elevated).toBe('#1D2430');
    expect(colors.primary).toBe('#F1F3F5');
    expect(colors.accent).toBe('#E8A838');
    expect(colors['accent-hover']).toBe('#F2B84B');
    expect(colors.cool).toBe('#38B2AC');
    expect(colors.ink).toBe('#0E1116');
  });
});
