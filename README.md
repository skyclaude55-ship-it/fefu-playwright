# Новости кампуса · Практика 15 · 01.12.2026

Команда № 8 · БИН-24-1 · Юрмазов Кирилл, Синяков Сергей, Малышев Никита, Сазаев Никита

**[Финальный отчёт](REPORT.md) · [Word](docs/report.docx) · [Скриншот](docs/report.png) · [GitHub Actions](.github/workflows/playwright.yml)**

Семь проверок локального учебного стенда из практики 14. Страница campus.html открывается напрямую. Веб-сервер не нужен.

## Запуск с нуля

Node.js 22 и Git. Для ветки practice-15 выполните команды ниже. После слияния в main можно убрать --branch practice-15.

```sh
git clone --branch practice-15 https://github.com/skyclaude55-ship-it/fefu-playwright.git
cd fefu-playwright
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```

По умолчанию используется Chromium. Для повторения прогона со скриншота задайте в PowerShell перед тестами `$env:PW_CHANNEL='chrome'` при установленном Google Chrome.

## Результаты

![Семь успешных тестов](docs/report.png)

В playwright-report/index.html выберите View Trace у нужного теста. Для просмотра используйте команду show-report. Файлы прогона создаются заново и исключены из Git.

В Actions откройте Campus news → нужный запуск → Artifacts → playwright-report. Распакуйте архив и выполните `npx playwright show-report путь-к-папке`, указав каталог с index.html.
