import { profile } from './data/profile'

// Add src/portrait.webp (or JPG, PNG, AVIF) and Vite will bundle it on the next build.
const portraits = import.meta.glob<string>('./portrait.{webp,jpg,jpeg,png,avif}', {
  eager: true, import: 'default', query: '?url',
})
const portrait = Object.values(portraits)[0]

function Portrait() {
  return <figure className="portrait">
    {portrait
      ? <img src={portrait} loading="lazy" alt={profile.name}/>
      : <svg viewBox="0 0 520 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="engraving" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M0 0V4" stroke="white" opacity=".14"/>
          </pattern>
          <path id="profile-art" d="M44 495Q56 416 121 386L206 345Q226 335 219 288L180 287Q159 287 162 268L165 257Q153 252 160 243Q151 235 156 229L157 222Q134 219 140 207L165 170L160 144Q161 121 173 104Q152 96 162 76Q178 86 208 64Q253 30 302 57Q349 60 372 103Q398 151 363 216Q345 249 350 280L356 305L373 310L387 341Q432 361 473 391Q507 420 532 495Z"/>
        </defs>
        <rect width="520" height="470" fill="var(--color-line)"/>
        <circle cx="233" cy="214" r="175" fill="var(--color-coral)"/>
        <use href="#profile-art" fill="var(--color-ink)"/>
        <use href="#profile-art" fill="url(#engraving)"/>
        <path d="M118 388L203 347Q229 360 281 333L356 305" stroke="var(--color-line)" opacity=".32" fill="none"/>
        <path d="M220 288L256 282L220 312Z" fill="var(--color-rule)"/>
      </svg>}
  </figure>
}

export function About() {
  return <section className="wrap about" id="about" aria-labelledby="about-title">
    <div className="bio-title">
      <p className="micro">О себе · {profile.name}</p>
      <h2 id="about-title">Дизайн и разработка в одних руках</h2>
    </div>
    <Portrait/>
    <div className="bio-copy">
      <p>Проектирую, пишу код и запускаю сайт.</p>
      <p>Проверяю новые подходы на прототипах.</p>
      <p>За результат отвечаю лично.</p>
    </div>
    <ul className="bio-facts">
      <li><strong>6+ лет</strong> в дизайне и разработке</li>
      <li><strong>Полный цикл</strong> от идеи до запуска</li>
      <li><strong>Прямой контакт</strong> без посредников</li>
    </ul>
  </section>
}

const reasons = [
  ['Видимость в поиске', 'Настраиваю структуру сайта, чтобы поисковики находили нужные страницы.'],
  ['Быстрая загрузка', 'Без лишнего кода сайт быстрее открывается даже при слабом сигнале.'],
  ['Свобода от тарифов', 'Код принадлежит вам. Добавляйте функции без подписки на конструктор.'],
  ['Свой дизайн', 'Создаю макет под ваш продукт без ограничений готового шаблона.'],
]

export function CodeBenefits() {
  return <section id="code" className="wrap benefits" aria-labelledby="code-title">
    <div className="benefit-title">
      <h2 id="code-title">Чем свой код лучше конструктора?</h2>
      <span className="code-sign" aria-hidden="true">&lt;/&gt;</span>
    </div>
    <ul>{reasons.map(([title, copy]) => <li key={title}>
      <h3>{title}</h3>
      <p>{copy}</p>
    </li>)}</ul>
  </section>
}
