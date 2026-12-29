import type { Page } from '@playwright/test';
import { afterEach, expect, it } from 'vitest';
import { undoHiddenScroll } from '../e2e/journeys/hiddenScroll';

// A page that runs the function in this document, as a browser does in its own.
const page = {
  evaluate: (run: () => unknown) => Promise.resolve(run()),
} as unknown as Page;

/** Adds a box with the overflow, scrolled to the side by 8 px. */
function scrolledBox(overflowX: string) {
  const box = document.createElement('div');
  box.style.overflowX = overflowX;
  document.body.append(box);
  box.scrollLeft = 8;
  return box;
}

afterEach(() => {
  document.body.innerHTML = '';
});

it('scrolls back a box that a user cannot scroll', async () => {
  // Arrange
  const box = scrolledBox('hidden');

  // Act
  await undoHiddenScroll(page);

  // Assert
  expect(box.scrollLeft).toBe(0);
});

it('leaves a box that a user can scroll', async () => {
  // Arrange
  const box = scrolledBox('auto');

  // Act
  await undoHiddenScroll(page);

  // Assert
  expect(box.scrollLeft).toBe(8);
});
