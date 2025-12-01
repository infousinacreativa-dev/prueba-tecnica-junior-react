// @ts-check
import { test, expect } from '@playwright/test';

const CAT_PREFIX_IMAGE_URL = 'https://cataas.com';
const LOCALHOST_URL = 'http://localhost:5173/';

test('app shows random fact and image', async ({ page }) => {
  await page.goto(LOCALHOST_URL);

  const text = await page.getByRole('paragraph')
  const image = await page.getByRole('img')
  const button = await page.getByRole('button', { name: 'Get new fact' })


  const textContent = await text.textContent()
  const imageSrc = await image.getAttribute('src')

  const initialSrc = await image.getAttribute('src');

  await button.click();

  await expect(textContent?.length).toBeGreaterThan(0);
  await expect(imageSrc?.startsWith(CAT_PREFIX_IMAGE_URL)).toBeTruthy();
  await expect(button).toBeVisible();
  await expect(image).not.toHaveAttribute('src', initialSrc);

});

