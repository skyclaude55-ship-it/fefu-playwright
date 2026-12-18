const { test, expect } = require('@playwright/test');
const { NewsPage } = require('../pages/NewsPage');

const searches = [
  { query: 'ШАХМАТАМ', title: 'Стартует турнир по шахматам' },
  { query: '  регата  ', title: 'Парусная регата в бухте' },
];

test('С главной открывается лента новостей', async ({ page }) => {
  const news = new NewsPage(page);
  await news.openHome();
  await news.followNews();
  await expect(page).toHaveURL(/#page=1$/);
  await expect(news.heading).toHaveText('Новости');
  await expect(news.articles.first()).toBeVisible();
});

test('Enter открывает выбранную статью с тем же заголовком', async ({ page }) => {
  const news = new NewsPage(page);
  await news.openFeed();
  const { title, url } = await news.openFirstArticle();
  await expect(page).toHaveURL(url);
  await expect(news.heading).toHaveText(title);
});

test('Вторая страница показывает другие публикации', async ({ page }) => {
  const news = new NewsPage(page);
  await news.openFeed();
  const first = await news.articles.allTextContents();
  expect(first.length).toBeGreaterThan(0);
  await news.goTo(2);
  await expect(news.status).toHaveText('Страница 2');
  await expect(news.articles.first()).toBeVisible();
  for (const title of await news.articles.allTextContents()) {
    expect(first).not.toContain(title);
  }
});

for (const { query, title } of searches) {
  test('Поиск по заголовку «' + query + '»', async ({ page }) => {
    const news = new NewsPage(page);
    await news.openFeed();
    await news.search(query);
    await expect(news.articles).toHaveText([title]);
  });
}

test('Нет совпадений — видим сообщение без старых статей', async ({ page }) => {
  const news = new NewsPage(page);
  await news.openFeed();
  await news.search('несуществующаяновость');
  await expect(news.status).toHaveText('Новостей не найдено');
  await expect(news.articles).toHaveCount(0);
});

test('Запрос из пробелов сбрасывает фильтр и возвращает первую страницу', async ({ page }) => {
  const news = new NewsPage(page);
  await news.openFeed();
  const initial = await news.articles.allTextContents();
  await news.search(searches[1].query);
  await expect(news.articles).toHaveText([searches[1].title]);
  await news.search('   ');
  await expect(news.query).toHaveValue('');
  await expect(news.status).toHaveText('Страница 1');
  await expect(news.articles).toHaveText(initial);
});
