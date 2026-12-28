import { useState } from 'react'
import { ArrowUp, Check, Copy } from 'lucide-react'
import { Plane } from './Hero'
import { deadlines, profile, starts, tasks, telegramDraft, type Task } from './data/profile'

function Options({ title, name, items, value, onChange }: {
  title: string, name: string, items: string[], value: string, onChange: (choice: string) => void
}) {
  return <fieldset>
    <legend>{title}</legend>
    <div className="choices">{items.map(item => <label key={item}>
      <input className="sr-only" type="radio" name={name} value={item} checked={value === item} onChange={() => onChange(item)}/>
      <span>{item}</span>
    </label>)}</div>
  </fieldset>
}

export function Contact({ selected, setSelected }: { selected: Task[], setSelected: (next: Task[]) => void }) {
  const [start, setStart] = useState('')
  const [when, setWhen] = useState('')
  const [comment, setComment] = useState('')
  const [contact, setContact] = useState('')
  const [copied, setCopied] = useState('')
  const [manual, setManual] = useState(false)
  const text = [
    'Айдар, здравствуйте! Хочу обсудить проект.',
    'Задачи: ' + (selected.join(', ') || 'уточним при обсуждении'),
    start && 'Текущая точка: ' + start,
    when && 'Сроки: ' + when,
    comment.trim() && 'Описание: ' + comment.trim(),
    contact.trim() && 'Контакт: ' + contact.trim(),
  ].filter(Boolean).join('\n')
  const done = copied === text

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setManual(false)
      setCopied(text)
    } catch {
      setCopied('')
      setManual(true)
    }
  }

  return <footer id="contact">
    <div className="wrap">
      <div className="contact-body">
        <div>
          <h2>Обсудим<br/>проект<span>.</span></h2>
          <p>Прочту бриф и отвечу лично.</p>
          <a className="handle" href={profile.telegram} target="_blank" rel="noopener noreferrer">@{profile.telegram.split('/').pop()}</a>
        </div>
        <form className="contact-form" onSubmit={event => {
          event.preventDefault()
          window.open(telegramDraft(text), '_blank', 'noopener,noreferrer')
        }}>
          <fieldset>
            <legend>Задача <small>Можно несколько</small></legend>
            <div className="choices">{tasks.map(task => <label key={task}>
              <input type="checkbox" className="sr-only" name="task" value={task} checked={selected.includes(task)}
                onChange={event => setSelected(event.target.checked ? [...selected, task] : selected.filter(t => t !== task))}/>
              <span>{task}</span>
            </label>)}</div>
          </fieldset>
          <Options title="Текущая точка" name="start" items={starts} value={start} onChange={setStart}/>
          <Options title="Ориентир по срокам" name="when" items={deadlines} value={when} onChange={setWhen}/>
          <label>Коротко о задаче<textarea rows={2} placeholder="Что нужно сделать?" maxLength={420} value={comment} onChange={e => setComment(e.target.value)}/></label>
          <label>Telegram или телефон<input name="contact" autoComplete="off" maxLength={80} placeholder="@username или +7…" value={contact} onChange={e => setContact(e.target.value)}/></label>
          <div className="actions">
            <button type="submit" className="cta">Открыть Telegram <Plane/></button>
            <button type="button" className="copy" onClick={copy} aria-live="polite">
              {done ? <><Check size={19}/> Бриф скопирован</> : <><Copy size={19}/> Скопировать бриф</>}
            </button>
          </div>
          {manual && <label>Выделите и скопируйте готовый бриф
            <textarea rows={6} readOnly onFocus={e => e.currentTarget.select()} value={text}/>
          </label>}
        </form>
      </div>
      <div className="credits flex items-center justify-between">
        <span>© {profile.studio} · {profile.name}</span>
        <a href={`https://${profile.domain}/`}>{profile.domain}</a>
        <a className="round" aria-label="Наверх" href="#top"><ArrowUp /></a>
      </div>
    </div>
  </footer>
}
