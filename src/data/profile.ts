import { asset, variants } from '../assets'

export const profile = {
  studio: 'Axoloti',
  name: 'Айдар Кычанов',
  domain: 'axoloti.ru',
  telegram: 'https://t.me/Aidar_Rioi',
}

export const tasks = ['Сайт / Магазин', 'ИИ-бот / Автоматизация', 'Веб-сервис / MVP', 'Telegram Mini App', 'Редизайн', 'Другое'] as const
export type Task = typeof tasks[number]
export const starts = ['Запуск с нуля', 'Нужен редизайн', 'Доработка / интеграция']
export const deadlines = ['Срочно (1–2 недели)', 'В этом месяце', 'Пока прицениваюсь']

export function telegramDraft(text: string) {
  const url = new URL(profile.telegram)
  url.searchParams.set('text', text)
  return url.href
}

export const services = [
  { title: 'Сайты и интернет-магазины', task: tasks[0],
    benefit: 'Ускоряю оформление заказа с телефона.',
    example: 'Лендинги, каталоги, редизайн' },
  { title: 'ИИ-ассистенты и чат-боты', task: tasks[1],
    benefit: 'Бот консультирует и продаёт 24/7.',
    example: 'База знаний (RAG) для сайта и Telegram' },
  { title: 'Автоматизация и ИИ-агенты', task: tasks[1],
    benefit: 'Заявки сразу попадают в CRM.',
    example: 'Парсинг, автосбор и обработка лидов' },
  { title: 'Веб-сервисы, кабинеты и MVP', task: tasks[2],
    benefit: 'Запускаю MVP для проверки спроса.',
    example: 'Личные кабинеты, дашборды, калькуляторы' },
  { title: 'Telegram-боты и Mini Apps', task: tasks[3],
    benefit: 'Клиенты покупают прямо в Telegram.',
    example: 'Витрина, запись, приём заказов' },
  { title: 'Интеграции и техподдержка', task: tasks[5],
    benefit: 'Переношу сайт на ваш сервер.',
    example: 'Подключение API, платежей и виджетов' },
]

export type Project = {
  id: 'kitchen' | 'market' | 'terminal'
  title: string
  niche: string
  industry: string
  task: Task
  fact: { value: number, unit: string }
  description: string
  experience: string
  detail: { heading: string, design: string, feature: string }
  link?: string
  image: string
  srcSet: string
  alt: string
}

export const projects: Project[] = [
  {
    id: 'kitchen', title: 'ПРО КУХНИ', niche: 'Редизайн сайта', industry: 'Мебель на заказ', task: tasks[4],
    fact: { value: 110, unit: 'кадров' },
    description: 'Вынес 3D‑обзор кухни на первый экран.',
    experience: 'Прокрутка меняет ракурс. Здесь же можно запросить расчёт стоимости.',
    detail: {
      heading: 'Как устроен 3D‑обзор',
      design: 'Отдал весь первый экран интерьеру. Поверх снимка разместил предложение и кнопку расчёта.',
      feature: 'Связал 110 кадров с прокруткой. Посетитель сам выбирает темп и может вернуться к любому ракурсу.',
    },
    link: 'https://aidarsig.github.io/prokuhni/',
    image: asset('kitchen-1440.webp'), srcSet: variants('kitchen', [720, 1440]),
    alt: 'Главная страница «ПРО КУХНИ» с переходом к расчёту стоимости',
  },
  {
    id: 'market', title: 'Натурица', niche: 'Редизайн магазина', industry: 'Фермерское мясо', task: tasks[4],
    fact: { value: 259, unit: 'товаров' },
    description: 'Переработал мобильный каталог и корзину.',
    experience: 'Покупатель выбирает вес, видит сумму и отправляет заказ в WhatsApp.',
    detail: {
      heading: 'Как заказать продукты с телефона',
      design: 'Разделил 259 товаров по категориям. Поиск вынес наверх, а корзину оставил в нижнем меню.',
      feature: 'При изменении веса корзина пересчитывает цену. Список товаров и сумма попадают в сообщение продавцу.',
    },
    link: 'https://aidarsig.github.io/naturitsa/',
    image: asset('market-1440.webp'), srcSet: variants('market', [720, 1440]),
    alt: 'Витрина «Натурицы» с поиском и категориями продуктов',
  },
  {
    id: 'terminal', title: 'Axoloti Terminal', niche: 'Разработка', industry: 'Поддержка клиентов', task: tasks[1],
    fact: { value: 1, unit: 'клик' },
    description: 'Разработал ИИ‑бота и пульт оператора.',
    experience: 'Специалист в один клик принимает чат со всей историей переписки.',
    detail: {
      heading: 'Как оператор подключается к чату',
      design: 'Связал виджет на сайте с приложением для компьютера. Оператор видит, о чём клиент спросил бота.',
      feature: 'При подключении специалиста бот перестаёт отвечать. Для клиента разговор продолжается в том же окне.',
    },
    image: asset('terminal-dialog-1412.webp'), srcSet: variants('terminal-dialog', [706, 1412]),
    alt: 'Клиент просит позвать оператора, ИИ передаёт диалог специалисту',
  },
]
