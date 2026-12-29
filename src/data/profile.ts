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
  work: string
  result: string
  detail: string
  link?: string
  image: string
  srcSet: string
  alt: string
}

export const projects: Project[] = [
  {
    id: 'kitchen', title: 'ПРО КУХНИ', niche: 'Мебель на заказ', task: tasks[0],
    work: 'Собрал 3D-анимацию и форму расчёта.',
    result: 'Клиент запрашивает смету на сайте.',
    detail: 'Прокрутка управляет сменой ракурса кухни в серии из 110 кадров.',
    link: 'https://aidarsig.github.io/prokuhni/',
    image: asset('kitchen-1440.webp'), srcSet: variants('kitchen', [720, 1440]),
    alt: 'Главная страница «ПРО КУХНИ» с переходом к расчёту стоимости',
  },
  {
    id: 'market', title: 'Натурица', niche: 'Фермерские продукты', task: tasks[0],
    work: 'Собрал каталог на 259 товаров и корзину.',
    result: 'Заказ с весом и ценой уходит в WhatsApp.',
    detail: 'Корзина пересчитывает цену по весу и формирует список для доставки.',
    link: 'https://aidarsig.github.io/naturitsa/',
    image: asset('market-1440.webp'), srcSet: variants('market', [720, 1440]),
    alt: 'Витрина «Натурицы» с поиском и категориями продуктов',
  },
  {
    id: 'terminal', title: 'Axoloti Terminal', niche: 'Клиентская поддержка', task: tasks[1],
    work: 'Связал ИИ-бота с терминалом оператора.',
    result: 'Оператор перехватывает чат в один клик.',
    detail: 'При подключении оператора бот ставится на паузу, история диалога сохраняется.',
    image: asset('terminal-dialog-1412.webp'), srcSet: variants('terminal-dialog', [706, 1412]),
    alt: 'Клиент просит позвать оператора, ИИ передаёт диалог специалисту',
  },
]
