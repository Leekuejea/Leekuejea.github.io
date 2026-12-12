import { useEffect, useState } from 'react'
import { content, notes, projects } from './content.jsx'
import { pickLang } from './lang.js'

const languages = [
  ['ko', '한국어'],
  ['en', 'English'],
]

export default function App() {
  const [lang, setLang] = useState(() => pickLang(location.search, navigator.language))
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
  }, [lang, t.title])

  // 전환하면 주소의 lang도 바꿔서 그 링크를 그대로 보낼 수 있게 한다.
  function switchTo(next) {
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    history.replaceState(null, '', url)
    setLang(next)
  }

  return (
    <main className="shell">
      <div className="layout">
        <div className="copy">
          <h1>{t.name}</h1>

          <section className="bio" aria-label={t.about}>
            <div className="toggle">
              <span>{t.about}</span>
              <div className="toggle-options" aria-label="Language">
                {languages.map(([code, label]) => (
                  <button
                    type="button"
                    key={code}
                    lang={code}
                    aria-pressed={lang === code}
                    onClick={() => switchTo(code)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {t.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </section>

          <section aria-labelledby="experience-heading">
            <h2 id="experience-heading">{t.experienceHeading}</h2>
            <ul className="bullets">
              {t.experience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="projects-heading">
            <h2 id="projects-heading">{t.projectsHeading}</h2>
            <div className="rows">
              {projects.map(({ ko, tags, href, ...titles }) => {
                const Row = href ? 'a' : 'div'
                return (
                  <Row className="row" href={href} key={ko}>
                    <span>{lang === 'ko' ? ko : titles.en}</span>
                    {tags.length > 0 && <small>{tags.join(' · ')}</small>}
                  </Row>
                )
              })}
            </div>
          </section>

          <section aria-labelledby="notes-heading">
            <h2 id="notes-heading">{t.notesHeading}</h2>
            <div className="rows">
              {notes.map((note) => (
                <div className="row" key={note.ko}>
                  <span>
                    {note[lang]}
                    {!note.slug && <small>{t.comingSoon}</small>}
                  </span>
                  <small>{note.topics[lang]}</small>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="visual">
          {/* public/photo.jpg 가 없으면 빈 칸(배경색)만 보인다. 파일을 넣으면 사진이 나온다. */}
          <img src="/photo.jpg" alt={t.name} onError={(e) => (e.currentTarget.hidden = true)} />
        </aside>
      </div>
    </main>
  )
}
