import { act } from '@testing-library/react';
import { intersectionObservers, media } from './setup';

// pretends the visitor scrolled an element into (or out of) view
export function scrollTo(element, isIntersecting = true) {
  act(() => {
    intersectionObservers
      .filter(o => o.elements.has(element))
      .forEach(o => o.callback([{ target: element, isIntersecting }]));
  });
}

export function setReducedMotion(value) {
  act(() => {
    media.reducedMotion = value;
    media.listeners.forEach(fn => fn());
  });
}
