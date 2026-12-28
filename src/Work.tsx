import { ArrowUpRight } from 'lucide-react'
import { services, type Task } from './data/profile'

const stages = [
  ['Задача и смета', 'Фиксирую цену и сроки.'],
  ['Прототип и дизайн', 'Согласуем макет до вёрстки.'],
  ['Разработка', 'Подключаю бота и CRM.'],
  ['Запуск и поддержка', 'Передаю весь код и доступы, без скрытых подписок.'],
]

export function Services({ choose }: { choose: (task: Task) => void }) {
  return <section id="services" className="wrap services" aria-labelledby="services-title">
    <h2 id="services-title">Услуги</h2>
    <div className="service-grid">
      {services.map((service, i) => <a key={service.title} href="#contact" onClick={() => choose(service.task)}>
        <span className="ordinal" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3>{service.title.replaceAll('-', '‑').replace('Mini Apps', 'Mini Apps')}</h3>
          <p>{service.benefit}</p>
          <span className="example">{service.example}</span>
        </div>
        <ArrowUpRight aria-hidden="true" size={26} strokeWidth={1.7}/>
      </a>)}
    </div>
  </section>
}

export function Process() {
  return <section className="process" id="process" aria-labelledby="process-title">
    <div className="wrap">
      <h2 id="process-title">Как строится работа</h2>
      <ol className="stages">
        {stages.map(([title, description], index) => <li key={title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </section>
}

export function Terms() {
  return <section className="wrap terms" id="terms" aria-labelledby="terms-title">
    <h2 id="terms-title">Условия работы</h2>
    <ul>
      <li>Код и сервер на вашей стороне</li>
      <li>Без абонентки за SaaS</li>
      <li>Прямая работа без менеджеров</li>
      <li>Первый рабочий прототип за 3–5 дней</li>
    </ul>
  </section>
}
