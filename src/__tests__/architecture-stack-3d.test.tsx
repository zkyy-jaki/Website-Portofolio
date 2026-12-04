import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import {
  ArchitectureStack3D,
  STACK_PALETTE,
} from '../components/ArchitectureStack3D';
import { Hero } from '../components/Hero';
import { LanguageProvider } from '../context/LanguageContext';

describe('ArchitectureStack3D', () => {
  it('defines the matte dark, cyan, and amber palette tokens', () => {
    expect(STACK_PALETTE.background).toBe('#0b0e14');
    expect(STACK_PALETTE.cyan).toBe('#2dd4bf');
    expect(STACK_PALETTE.amber).toBe('#f59e0b');
  });

  it('renders an aria-hidden container cleanly in jsdom without console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = render(<ArchitectureStack3D />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('renders the translucent matte dark Hero background and 32px dot-matrix overlay', () => {
    const { container } = render(
      <LanguageProvider>
        <Hero />
      </LanguageProvider>
    );
    const section = container.querySelector('section#home');
    expect(section).toHaveClass('bg-[#0b0e14]/45');
    const dotOverlay = section?.querySelector('[aria-hidden="true"]') as HTMLElement | null;
    expect(dotOverlay).not.toBeNull();
    expect(dotOverlay?.style.backgroundSize).toBe('32px 32px');
    expect(dotOverlay?.style.opacity).toBe('0.035');
  });
});
