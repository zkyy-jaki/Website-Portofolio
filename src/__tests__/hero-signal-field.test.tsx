import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { HeroSignalField, SIGNAL_PALETTE } from '../components/HeroSignalField';

describe('HeroSignalField', () => {
  it('exports the dual-tone amber and teal signal palette aligned with dark slate canvas', () => {
    expect(SIGNAL_PALETTE.canvas).toBe('#0E1116');
    expect(SIGNAL_PALETTE.primary).toBe('#E8A838');
    expect(SIGNAL_PALETTE.secondary).toBe('#38B2AC');
  });

  it('renders frameless aria-hidden canvas without emitting console errors in jsdom', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = render(<HeroSignalField />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('canvas')).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
