// 내용은 여기만 고치면 된다. 우측 사진은 public/photo.jpg 파일을 바꾼다.
const experience = [
  'n8n AI Agent 해커톤 최우수상',
  '창업 아이디어 경진대회 최우수상',
  'Flutter/Firebase 앱 개발 및 출시',
  'LG Aimers 수료',
  'UMC 수료',
]

// 순서를 바꾸려면 줄만 옮기면 된다. tags는 오른쪽 작은 글씨, href를 넣으면 행 전체가 링크가 된다.
const projects = [
  { title: 'Upstage AI Agent 해커톤 (최우수상)', tags: ['AI', 'Agent', 'n8n'] },
  { title: '알림it (출시, 최우수상)', tags: ['Flutter', 'PM'] },
  { title: 'Airdrum: 자폐아동을 위한 드럼 (대상)', tags: ['AI', 'Python', 'Computer Vision'] },
  { title: '공연 이해관계자를 위한 LLM (장려상)', tags: ['AI', 'Idea'] },
  { title: '황새 오래 걷기: 강화학습', tags: ['AI', 'Python', 'Reinforcement Learning'] },
  { title: 'ZIC: 연습실 대여 (UMC)', tags: ['PM'] },
  { title: 'KARAJAN: 스마트 팩토리 로봇 관리 Agent', tags: [] },
  { title: '시각 장애인 보행 보조 장치', tags: ['Python', 'Computer Vision', 'TTS'] },
  { title: 'Woof', tags: ['Flutter', 'Firebase'] },
  { title: 'Calendar', tags: ['Flutter', 'Firebase'] },
  { title: '사회문제 해결형 해커톤 (SW중심대학)', tags: ['Idea', 'Data Science', 'App', 'IoT'] },
  { title: '울산 공공데이터 활용 경진대회', tags: ['Data Science', 'App', 'Idea'] },
  { title: 'LG Aimers', tags: ['AI', 'Data Science'] },
  { title: '데이터·AI를 활용한 물가 예측 경진대회 (농산물)', tags: ['AI', 'Data Science'] },
  { title: 'K리그-서울시립대 공개 AI 경진대회 (알고리즘)', tags: ['AI', 'Data Science'] },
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
              앱을 개발해 출시했습니다. 연락은 <a href="mailto:starlee2427@gmail.com">이메일</a>로 주시고,
              코드는{' '}
              <a href="https://github.com/Leekuejea" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              에 있습니다.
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
              {projects.map(({ title, tags, href }) => {
                const Row = href ? 'a' : 'div'
                return (
                  <Row className="row" href={href} key={title}>
                    <span>{title}</span>
                    {tags.length > 0 && <small>{tags.join(' · ')}</small>}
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
