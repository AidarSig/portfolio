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
    benefit: 'Ускоряю путь от каталога до заявки с телефона.',
    example: 'Лендинги, каталоги, редизайн' },
  { title: 'ИИ-ассистенты и чат-боты', task: tasks[1],
    benefit: 'Бот отвечает клиентам по вашей базе знаний 24/7.',
    example: 'RAG для сайта и Telegram' },
  { title: 'Автоматизация и ИИ-агенты', task: tasks[1],
    benefit: 'Собираю заявки и передаю их в CRM автоматически.',
    example: 'Парсинг, сбор и обработка лидов' },
  { title: 'Веб-сервисы, кабинеты и MVP', task: tasks[2],
    benefit: 'Собираю первую версию для проверки спроса.',
    example: 'Личные кабинеты, дашборды, калькуляторы' },
  { title: 'Telegram-боты и Mini Apps', task: tasks[3],
    benefit: 'Клиенты записываются и покупают прямо в Telegram.',
    example: 'Витрина, запись, приём заказов' },
  { title: 'Интеграции и техподдержка', task: tasks[5],
    benefit: 'Подключаю оплату и переношу сайт на ваш сервер.',
    example: 'API, платёжные системы, виджеты' },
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
    work: 'Собрал 3D-анимацию при прокрутке и форму расчёта.',
    result: 'Покупатель рассматривает кухню и запрашивает смету.',
    detail: 'Прокрутка управляет сменой ракурса кухни в серии из 110 кадров.',
    link: 'https://aidarsig.github.io/prokuhni/',
    image: asset('kitchen-1440.webp'), srcSet: variants('kitchen', [720, 1440]),
    alt: 'Главная страница «ПРО КУХНИ» с переходом к расчёту стоимости',
  },
  {
    id: 'market', title: 'Натурица', niche: 'Фермерские продукты', task: tasks[0],
    work: 'Сверстал мобильный каталог на 259 товаров и корзину.',
    result: 'Заказ с учётом веса уходит продавцу в WhatsApp.',
    detail: 'Корзина пересчитывает цену по весу и формирует список для доставки.',
    link: 'https://aidarsig.github.io/naturitsa/',
    image: asset('market-1440.webp'), srcSet: variants('market', [720, 1440]),
    alt: 'Витрина «Натурицы» с поиском и категориями продуктов',
  },
  {
    id: 'terminal', title: 'Axoloti Terminal', niche: 'Клиентская поддержка', task: tasks[1],
    work: 'Связал ИИ-бота на сайте с приложением оператора.',
    result: 'Оператор перехватывает диалог в один клик.',
    detail: 'При подключении оператора бот ставится на паузу, история диалога сохраняется.',
    image: asset('terminal-1164.webp'), srcSet: variants('terminal', [640, 1164]),
    alt: 'Список диалогов и переписка в приложении Axoloti Terminal',
  },
]
