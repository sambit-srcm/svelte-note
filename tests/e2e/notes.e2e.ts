import { expect, test } from '@playwright/test';

test('can create a note and return to the notes list', async ({ page }) => {
	const title = `E2E note ${Date.now()}`;

	await page.goto('/notes/new');
	await page.getByLabel('Title').fill(title);
	await page.getByLabel('Body').fill('Captured from Playwright.');
	await page.getByRole('button', { name: 'Save note' }).click();

	await expect(page).toHaveURL(/\/notes\/?$/);
	await expect(page.getByRole('heading', { name: 'Your notes' })).toBeVisible();
	await expect(page.getByRole('heading', { name: title })).toBeVisible();
});
