import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// jsdom has no layout, so the browser features below don't exist in it. These are small stand ins.
export const media = { reducedMotion: false, listeners: new Set() };
export const intersectionObservers = [];

class FakeIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.elements = new Set();
    this.disconnected = false;
    intersectionObservers.push(this);
  }
  observe(el) { this.elements.add(el); }
  unobserve(el) { this.elements.delete(el); }
  disconnect() { this.elements.clear(); this.disconnected = true; }
}

class FakeResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  media.reducedMotion = false;
  media.listeners.clear();
  intersectionObservers.length = 0;

  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  vi.stubGlobal('matchMedia', () => ({
    get matches() { return media.reducedMotion; },
    addEventListener: (_, fn) => media.listeners.add(fn),
    removeEventListener: (_, fn) => media.listeners.delete(fn),
  }));
  // no test may ever reach the network, so a real email can't be sent by accident
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('Network is off in tests'))));

  HTMLCanvasElement.prototype.getContext = () => ({
    clearRect: vi.fn(), beginPath: vi.fn(), arc: vi.fn(), fill: vi.fn(), setTransform: vi.fn(),
  });
  Element.prototype.scrollIntoView = vi.fn();

  localStorage.clear();
  document.documentElement.dataset.theme = 'dark';
  document.head.innerHTML = '<meta name="theme-color" content="#0f172a">';
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
