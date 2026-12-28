# Axoloti

[Портфолио студии и её основателя Айдара Кычанова](https://aidarsig.github.io/portfolio/). React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React и Lenis. Локальные шрифты Manrope и Onest.

## Запуск

- `npm ci` устанавливает зависимости.
- `npm run dev` запускает разработку по пути `/portfolio/`.
- `npm run build` проверяет типы и собирает статический сайт в `dist/`.
- `npm run preview` запускает сборку на http://127.0.0.1:4187/portfolio/.
- `npx playwright install chromium` устанавливает браузер для тестирования.
- `npm run qa` проверяет сборку на ширине 1440 и 390px. Для проверки публикации запустите `QA_URL=https://aidarsig.github.io/portfolio/ QA_PASS=1 npm run qa`. Скриншоты сохраняются в `temp/screenshots/`.

## Контент и публикация

Контакты, услуги, кейсы и варианты ответа для брифа находятся в `src/data/profile.ts`. Компонент `src/Contact.tsx` формирует сообщение в браузере. Посетитель отправляет его в Telegram самостоятельно. Серверной обработки заявок нет.

Изображения в формате WebP находятся в `public/`. Ссылки на них собирают функции из `src/assets.ts` с учётом базового пути Vite. После пуша в main GitHub Actions собирает и публикует только `dist/`.
