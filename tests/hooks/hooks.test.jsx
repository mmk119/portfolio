import { describe, expect, it } from 'vitest';
import { render, renderHook, screen } from '@testing-library/react';
import { useReducedMotion } from '../../src/hooks/useReducedMotion';
import { useScrollReveal } from '../../src/hooks/useScrollReveal';
import { intersectionObservers, media } from '../setup';
import { scrollTo, setReducedMotion } from '../helpers';

describe('useReducedMotion', () => {
  it('follows the system setting, also when it changes', () => {
    const { result, unmount } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
    setReducedMotion(true);
    expect(result.current).toBe(true);
    unmount();
    expect(media.listeners.size).toBe(0);
  });
});

describe('useScrollReveal', () => {
  function Box() {
    return <div ref={useScrollReveal()} data-testid="box" />;
  }

  it('shows the element once it scrolls into view, then stops watching', () => {
    render(<Box />);
    const box = screen.getByTestId('box');
    scrollTo(box, false);
    expect(box.classList.contains('visible')).toBe(false);
    scrollTo(box);
    expect(box.classList.contains('visible')).toBe(true);
    expect(intersectionObservers[0].disconnected).toBe(true);
  });
});
