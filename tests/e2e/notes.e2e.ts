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

test('shows a validation message for an empty note', async ({ page }) => {
	await page.goto('/notes/new');
	await page.getByRole('button', { name: 'Save note' }).click();

	await expect(page.getByRole('alert')).toHaveText('Add a title or some body text');
	await expect(page).toHaveURL(/\/notes\/new$/);
});

test('can edit and delete a note', async ({ page }) => {
	const title = `Edit me ${Date.now()}`;
	const renamed = `${title} (edited)`;

	await page.goto('/notes/new');
	await page.getByLabel('Title').fill(title);
	await page.getByRole('button', { name: 'Save note' }).click();
	await expect(page.getByRole('heading', { name: title })).toBeVisible();

	await page.getByRole('link', { name: title }).click();
	await page.getByLabel('Title').fill(renamed);
	await page.getByRole('button', { name: 'Save changes' }).click();
	await expect(page.getByRole('heading', { name: renamed })).toBeVisible();

	await page.getByRole('link', { name: renamed }).click();
	await page.getByRole('button', { name: 'Delete note' }).click();
	await expect(page).toHaveURL(/\/notes\/?$/);
	await expect(page.getByRole('heading', { name: renamed })).toHaveCount(0);
});

test('server-renders the notes list for crawlers and first paint', async ({ request }) => {
	const title = `SSR note ${Date.now()}`;
	await request.post('/api/notes', { data: { title, body: 'visible in HTML' } });

	const html = await (await request.get('/notes')).text();
	expect(html).toContain(title);
});
