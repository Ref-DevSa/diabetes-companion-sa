// T-A11Y-2 (Section 18, question 43; WCAG 1.4.4 Resize text and 1.4.10 Reflow).
// A person with poor eyesight sets a larger default text size in the browser or phone. The app's
// text must grow with it (rem, not px), and the 360 px screen must still not scroll sideways.
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 360, height: 740 } }); // the design width (PRD 9.3)

const screens =['/', '/learn', '/safety', '/help', '/log-in', '/sign-up'];

for (const path of screens) {
  test(`T-A11Y-2: at double text size, ${path} grows its text and does not scroll sideways`, async ({ page }) => {
    await page.goto(path);
    // Same effect as the person's "default font size" setting: the root size doubles from 16 px to 32 px.
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await page.getByRole('heading', { level: 1 }).first().waitFor();

    const bodySize = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    expect(bodySize, 'body text follows the larger setting').toBe(32);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'no sideways scrolling at 360 px').toBeLessThanOrEqual(1);
  });
}
