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
  task: Task
  description: string
  detail: string
  link?: string
  image: string
  srcSet: string
  alt: string
}

export const projects: Project[] = [
  {
    id: 'kitchen', title: 'ПРО КУХНИ', niche: 'Редизайн сайта · Мебель на заказ', task: tasks[4],
    description: 'Объединил 3D‑обзор кухни и заявку на расчёт стоимости.',
    detail: 'На первом экране кухня меняет ракурс при прокрутке. Для анимации использовал 110 кадров.',
    link: 'https://aidarsig.github.io/prokuhni/',
    image: asset('kitchen-1440.webp'), srcSet: variants('kitchen', [720, 1440]),
    alt: 'Главная страница «ПРО КУХНИ» с переходом к расчёту стоимости',
  },
  {
    id: 'market', title: 'Натурица', niche: 'Редизайн · Фермерский магазин', task: tasks[4],
    description: 'Переработал каталог из 259 товаров и корзину с выбором веса.',
    detail: 'Корзина пересчитывает сумму по весу. С телефона заказ можно отправить в WhatsApp.',
    link: 'https://aidarsig.github.io/naturitsa/',
    image: asset('market-1440.webp'), srcSet: variants('market', [720, 1440]),
    alt: 'Витрина «Натурицы» с поиском и категориями продуктов',
  },
  {
    id: 'terminal', title: 'Axoloti Terminal', niche: 'ИИ · Поддержка клиентов', task: tasks[1],
    description: 'Создал интерфейс для передачи чата от ИИ оператору в один клик.',
    detail: 'Оператор видит всю переписку. Как только он подключается, бот перестаёт отвечать.',
    image: asset('terminal-dialog-1412.webp'), srcSet: variants('terminal-dialog', [706, 1412]),
    alt: 'Клиент просит позвать оператора, ИИ передаёт диалог специалисту',
  },
]
