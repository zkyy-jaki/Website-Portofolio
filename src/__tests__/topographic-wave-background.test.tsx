import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import {
  TopographicWaveBackground,
  WAVE_PALETTE,
} from '../components/TopographicWaveBackground';

describe('TopographicWaveBackground', () => {
  it('defines palette tokens aligned with the portfolio obsidian-slate, teal, and amber system', () => {
    expect(WAVE_PALETTE.base).toBe('#0E1116');
    expect(WAVE_PALETTE.valley).toBe('#16202E');
    expect(WAVE_PALETTE.teal).toBe('#38B2AC');
    expect(WAVE_PALETTE.amber).toBe('#E8A838');
  });

  it('renders a fixed aria-hidden non-interactive background layer cleanly in jsdom', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { getByTestId } = render(<TopographicWaveBackground />);
    const layer = getByTestId('topographic-wave-bg');

    expect(layer).toHaveAttribute('aria-hidden', 'true');
    expect(layer).toHaveClass('fixed', 'inset-0', 'z-0', 'pointer-events-none');
    expect(errorSpy).not.toHaveBeenCalled();

    errorSpy.mockRestore();
  });

  it('reflects prefers-reduced-motion media query state', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { getByTestId } = render(<TopographicWaveBackground />);
    expect(getByTestId('topographic-wave-bg')).toHaveAttribute(
      'data-reduced-motion',
      'true'
    );

    window.matchMedia = originalMatchMedia;
  });
});
