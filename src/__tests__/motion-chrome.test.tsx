import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ScrollProgressRail } from '../components/ScrollProgressRail';
import App from '../App';

describe('ScrollProgressRail and sliding navigation chrome', () => {
  it('renders an aria-hidden progress rail', () => {
    const { container } = render(<ScrollProgressRail />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps Projects tab aria-selected accurate across rapid tab switches', () => {
    render(<App />);
    const dataTab = screen.getByRole('tab', { name: 'Data & ML' });
    const iotTab = screen.getByRole('tab', { name: 'IoT & Otomasi' });
    const allTab = screen.getByRole('tab', { name: 'Semua' });

    fireEvent.click(dataTab);
    expect(dataTab).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(iotTab);
    expect(iotTab).toHaveAttribute('aria-selected', 'true');
    expect(dataTab).toHaveAttribute('aria-selected', 'false');
    fireEvent.click(allTab);
    expect(allTab).toHaveAttribute('aria-selected', 'true');
  });
});
