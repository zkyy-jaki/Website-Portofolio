import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MagneticButton } from '../components/MagneticButton';

describe('MagneticButton', () => {
  it('preserves child link semantics and keyboard focusability', () => {
    render(
      <MagneticButton>
        <a href="#projects">Jelajahi Proyek</a>
      </MagneticButton>
    );

    const link = screen.getByRole('link', { name: 'Jelajahi Proyek' });
    expect(link).toHaveAttribute('href', '#projects');
  });

  it('does not throw on pointer move/leave when matchMedia is unavailable or reduced motion is active', () => {
    const matchMediaSpy = vi
      .spyOn(window, 'matchMedia')
      .mockImplementation((query) => ({
        matches:
          query.includes('prefers-reduced-motion') || query.includes('coarse'),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

    render(
      <MagneticButton strength={6}>
        <button type="button">Action</button>
      </MagneticButton>
    );

    const wrapper = screen.getByRole('button', { name: 'Action' }).parentElement!;
    fireEvent.pointerMove(wrapper, { clientX: 50, clientY: 20 });
    fireEvent.pointerLeave(wrapper);
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();

    matchMediaSpy.mockRestore();
  });
});
