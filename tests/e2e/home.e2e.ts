import { expect, test } from '@playwright/test';

test('landing page shows Note-on branding and CTAs', async ({ page }) => {
	await page.goto('/');

	await expect(page.getByRole('heading', { name: 'Note-on', exact: true })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Open my notes' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'See how it works' })).toBeVisible();
});

test('can navigate from home to notes workspace', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Open my notes' }).click();

	await expect(page).toHaveURL(/\/notes$/);
	await expect(page.getByRole('heading', { name: 'Your notes' })).toBeVisible();
});
