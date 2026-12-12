// 내용은 여기만 고치면 된다. 우측 사진은 public/photo.jpg 파일을 바꾼다.
const experience = [
  'n8n AI Agent 해커톤 최우수상',
  '창업 아이디어 경진대회 최우수상',
  'Flutter/Firebase 앱 개발 및 출시',
  'LG Aimers 수료',
  'UMC 수료',
]

// href를 넣으면 행 전체가 링크가 된다.
const projects = [
  { title: '프로젝트 1', note: '준비 중' },
  { title: '프로젝트 2', note: '준비 중' },
  { title: '프로젝트 3', note: '준비 중' },
]

export default function App() {
  return (
    <main className="shell">
      <div className="layout">
        <div className="copy">
          <h1>이규재</h1>

          <section className="bio" aria-label="소개">
            <div className="label">소개</div>
            <p>
              울산대학교 AI융합전공에서 공부하고 있고, 로보틱스 연구실 AiR Lab의 학부연구생으로 AI와
              로보틱스를 다룹니다.
            </p>
            <p>
              n8n AI Agent 해커톤과 창업 아이디어 경진대회에서 최우수상을 받았고, Flutter와 Firebase로
              앱을 개발해 출시했습니다.
            </p>
          </section>

          <section aria-labelledby="experience-heading">
            <h2 id="experience-heading">경험 · 수상</h2>
            <ul className="bullets">
              {experience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="projects-heading">
            <h2 id="projects-heading">프로젝트</h2>
            <div className="rows">
              {projects.map(({ title, note, href }) => {
                const Row = href ? 'a' : 'div'
                return (
                  <Row className="row" href={href} key={title}>
                    <span>{title}</span>
                    <small>{note}</small>
                  </Row>
                )
              })}
            </div>
          </section>
        </div>

        <aside className="visual">
          <img src="/photo.jpg" alt="이규재" />
        </aside>
      </div>
    </main>
  )
}
