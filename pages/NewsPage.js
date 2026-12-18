const { pathToFileURL } = require('node:url');
const path = require('node:path');

const home = pathToFileURL(path.resolve(__dirname, '../campus.html')).href;

class NewsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1 });
    this.allNews = page.getByRole('link', { name: 'Все новости' });
    this.articles = page.getByRole('article').getByRole('link');
    this.pagination = page.getByRole('navigation', { name: 'Страницы' });
    this.query = page.getByRole('textbox', { name: 'Поиск по заголовку' });
    this.submit = page.getByRole('button', { name: 'Найти' });
    this.status = page.getByRole('status');
  }

  async openHome() { await this.page.goto(home); }
  async openFeed() { await this.page.goto(home + '#page=1'); }
  async followNews() { await this.allNews.click(); }

  async openFirstArticle() {
    const link = this.articles.first();
    const title = await link.innerText();
    const url = await link.evaluate(a => a.href);
    await link.press('Enter');
    return { title, url };
  }

  async goTo(number) {
    await this.pagination.getByRole('link', { name: String(number), exact: true }).press('Enter');
  }

  async search(text) {
    await this.query.fill(text);
    await this.submit.click();
  }
}

module.exports = { NewsPage };
