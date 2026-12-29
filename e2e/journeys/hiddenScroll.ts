import type { Page } from '@playwright/test';

/**
 * Scrolls each box with `overflow-x: hidden` back to its left edge.
 *
 * A user cannot scroll such a box, but Playwright does so to bring a control
 * into view before a click. With the icon font blocked, the icons show as words
 * that make the panes wider than a phone, so there is room to scroll. How far
 * the box ends up depends on timing: a click that Playwright tries again aligns
 * the control with another edge than the first try.
 */
export async function undoHiddenScroll(page: Page) {
  await page.evaluate(() => {
    for (const box of document.querySelectorAll('*')) {
      if (box.scrollLeft !== 0 && getComputedStyle(box).overflowX === 'hidden')
        box.scrollLeft = 0;
    }
  });
}
