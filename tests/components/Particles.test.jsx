import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import Particles from '../../src/components/Particles';
import { scrollTo } from '../helpers';
import { media } from '../setup';

describe('Particles', () => {
  let ctx, requestFrame, cancelFrame;

  beforeEach(() => {
    ctx = { clearRect: vi.fn(), beginPath: vi.fn(), arc: vi.fn(), fill: vi.fn(), setTransform: vi.fn() };
    HTMLCanvasElement.prototype.getContext = () => ctx;
    requestFrame = vi.fn(() => 7);
    cancelFrame = vi.fn();
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', cancelFrame);
  });
  afterEach(() => vi.restoreAllMocks());

  it('is hidden from screen readers', () => {
    const { container } = render(<Particles />);
    expect(container.querySelector('canvas').getAttribute('aria-hidden')).toBe('true');
  });

  it('animates only while the hero is on screen', () => {
    const { container } = render(<Particles />);
    expect(requestFrame).not.toHaveBeenCalled();
    scrollTo(container);
    expect(requestFrame).toHaveBeenCalledTimes(1);
    cancelFrame.mockClear();
    scrollTo(container, false);
    expect(cancelFrame).toHaveBeenCalledWith(7);
    expect(requestFrame).toHaveBeenCalledTimes(1);
  });

  it('never animates with reduced motion', () => {
    media.reducedMotion = true;
    const { container } = render(<Particles />);
    scrollTo(container);
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('adds 4 dots per click and stops at 40', () => {
    const { container } = render(<Particles />);
    fireEvent.click(container);
    expect(ctx.arc).toHaveBeenCalledTimes(4);
    for (let i = 0; i < 20; i++) fireEvent.click(container);
    ctx.arc.mockClear();
    fireEvent.click(container);
    expect(ctx.arc).not.toHaveBeenCalled();
  });

  it('stops the animation and the click handler when it is removed', () => {
    const { container, unmount } = render(<Particles />);
    unmount();
    expect(cancelFrame).toHaveBeenCalled();
    fireEvent.click(container);
    expect(ctx.arc).not.toHaveBeenCalled();
  });
});
