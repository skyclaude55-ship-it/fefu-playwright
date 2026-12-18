const { test, expect } = require('@playwright/test');

// Ссылка с заголовком, а не дублирующая её фотография или баннер с датой.
function publications(page) {
  return page.getByRole('link')
    .and(page.locator('a[href*="/news/fefu-news/"]'))
    .filter({ visible: true, hasText: /\S/, hasNot: page.getByRole('img') })
    .filter({ hasNotText: /\b\d{1,2}\s+(января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)/i });
}

test('01. Все новости ведут с главной к ленте публикаций', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: 'Все новости', exact: true }).click();

  await expect(page).toHaveURL('https://www.dvfu.ru/news/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Новости');
  await expect(publications(page).first()).toBeVisible();
});

test('02. Заголовок статьи совпадает с выбранным в ленте', async ({ page }) => {
  await page.goto('/news/', { waitUntil: 'domcontentloaded' });
  const link = publications(page).first();
  await expect(link).toBeVisible();
  const title = (await link.innerText()).trim();
  const destination = new URL(await link.getAttribute('href'), page.url());
  await link.press('Enter');

  await expect(page).toHaveURL(destination.href);
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText(title);
});

test('03. На второй странице появляются другие публикации', async ({ page }) => {
  await page.goto('/news/', { waitUntil: 'domcontentloaded' });
  const links = publications(page);
  await expect(links.first()).toBeVisible();
  const paths = () => links.evaluateAll(items => items.map(a => a.pathname));
  const original = new Set(await paths());
  // В календаре тоже есть число 2. Выбираем его только в списке страниц.
  const second = page.getByRole('list').getByRole('link', { name: '2', exact: true });
  const destination = new URL(await second.getAttribute('href'), page.url());
  await second.press('Enter');

  await expect(page).toHaveURL(destination.href);
  await expect(links.first()).toBeVisible();
  await expect.poll(async () => (await paths()).some(path => !original.has(path)),
    { message: 'Вторая страница должна содержать хотя бы одну новую ссылку' }
  ).toBe(true);
});
