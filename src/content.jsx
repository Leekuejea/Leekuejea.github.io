// 모든 문구는 이 파일에 ko/en 두 벌로 둔다. 우측 사진은 public/photo.jpg 파일을 바꾼다.

const EMAIL = 'mailto:starlee2427@gmail.com'
const GITHUB = 'https://github.com/Leekuejea'
const external = { target: '_blank', rel: 'noopener noreferrer' }

export const content = {
  ko: {
    name: '이규재',
    title: '이규재',
    about: '소개',
    bio: [
      <>
        울산대학교 AI융합전공에서 공부하고 있고, 로보틱스 연구실 AiR Lab의 학부연구생으로 AI와
        로보틱스를 다룹니다.
      </>,
      <>
        n8n AI Agent 해커톤과 창업 아이디어 경진대회에서 최우수상을 받았고, Flutter와 Firebase로 앱을
        개발해 출시했습니다. 연락은 <a href={EMAIL}>이메일</a>로 주시고, 코드는{' '}
        <a href={GITHUB} {...external}>
          GitHub
        </a>
        에 있습니다.
      </>,
    ],
    experienceHeading: '경험 · 수상',
    experience: ['창업 아이디어 경진대회 최우수상', 'Flutter/Firebase 앱 개발 및 출시'],
    projectsHeading: '프로젝트',
    notesHeading: 'AI 노트',
    comingSoon: '준비 중',
  },
  en: {
    name: 'Kuejea Lee',
    title: 'Kuejea Lee',
    about: 'About',
    bio: [
      <>
        I study AI Convergence at the University of Ulsan and work on AI and robotics as an
        undergraduate researcher at AiR Lab, a robotics lab.
      </>,
      <>
        I received the Top Excellence Award at the n8n AI Agent Hackathon and at a startup idea
        competition, and I built and released an app with Flutter and Firebase. You can reach me by{' '}
        <a href={EMAIL}>email</a>, and my code is on{' '}
        <a href={GITHUB} {...external}>
          GitHub
        </a>
        .
      </>,
    ],
    experienceHeading: 'Experience · Awards',
    experience: [
      'Top Excellence Award, Startup Idea Competition',
      'Built and released an app with Flutter/Firebase',
    ],
    projectsHeading: 'Projects',
    notesHeading: 'AI Notes',
    comingSoon: 'Coming soon',
  },
}

// 순서를 바꾸려면 줄만 옮기면 된다. tags는 오른쪽 작은 글씨, href를 넣으면 행 전체가 링크가 된다.
// 상 이름: 대상 = Grand Prize, 최우수상 = Top Excellence Award, 장려상 = Encouragement Award
export const projects = [
  { ko: 'Upstage AI Agent 해커톤 (최우수상)', en: 'Upstage AI Agent Hackathon (Top Excellence Award)', tags: ['AI', 'Agent', 'n8n'] },
  { ko: '알림it (출시, 최우수상)', en: '알림it (Released, Top Excellence Award)', tags: ['Flutter', 'PM'] },
  { ko: 'Airdrum: 자폐아동을 위한 드럼 (대상)', en: 'Airdrum: Drums for Children with Autism (Grand Prize)', tags: ['AI', 'Python', 'Computer Vision'] },
  { ko: '공연 이해관계자를 위한 LLM (장려상)', en: 'LLM for Live Performance Stakeholders (Encouragement Award)', tags: ['AI', 'Idea'] },
  { ko: '황새 오래 걷기: 강화학습', en: 'Making a Stork Walk Longer: Reinforcement Learning', tags: ['AI', 'Python', 'Reinforcement Learning'] },
  { ko: 'ZIC: 연습실 대여 (UMC)', en: 'ZIC: Practice Room Rental (UMC)', tags: ['PM'] },
  { ko: 'KARAJAN: 스마트 팩토리 로봇 관리 Agent', en: 'KARAJAN: Robot Management Agent for Smart Factories', tags: [] },
  { ko: '시각 장애인 보행 보조 장치', en: 'Walking Aid for the Visually Impaired', tags: ['Python', 'Computer Vision', 'TTS'] },
  { ko: 'Woof', en: 'Woof', tags: ['Flutter', 'Firebase'] },
  { ko: 'Calendar', en: 'Calendar', tags: ['Flutter', 'Firebase'] },
  { ko: '사회문제 해결형 해커톤 (SW중심대학)', en: 'Social Problem-Solving Hackathon (SW-Centered University)', tags: ['Idea', 'Data Science', 'App', 'IoT'] },
  { ko: '울산 공공데이터 활용 경진대회', en: 'Ulsan Public Data Utilization Competition', tags: ['Data Science', 'App', 'Idea'] },
  { ko: 'LG Aimers', en: 'LG Aimers', tags: ['AI', 'Data Science'] },
  { ko: '데이터·AI를 활용한 물가 예측 경진대회 (농산물)', en: 'Data & AI Price Forecasting Competition (Agricultural Products)', tags: ['AI', 'Data Science'] },
  { ko: 'K리그-서울시립대 공개 AI 경진대회 (알고리즘)', en: 'K League–University of Seoul Open AI Competition (Algorithm)', tags: ['AI', 'Data Science'] },
]

// AI 공부 노트 챕터. topics는 오른쪽 작은 글씨. slug가 비어 있으면 "준비 중"으로 표시된다.
// 글을 쓰면 slug를 채운다 (글 페이지는 아직 없다).
export const notes = [
  { ko: '머신러닝 기초', en: 'ML Fundamentals', topics: { ko: '회귀·분류, 경사하강, 정규화', en: 'Regression, classification, gradient descent' }, slug: '' },
  { ko: '딥러닝 기초', en: 'Deep Learning Basics', topics: { ko: 'MLP, 역전파, 최적화', en: 'MLP, backpropagation, optimization' }, slug: '' },
  { ko: '비전', en: 'Vision', topics: { ko: 'CNN, YOLO', en: 'CNN, YOLO' }, slug: '' },
  { ko: '시퀀스와 어텐션', en: 'Sequence & Attention', topics: { ko: 'RNN, LSTM, Attention, Transformer', en: 'RNN, LSTM, Attention, Transformer' }, slug: '' },
  { ko: '파운데이션 모델', en: 'Foundation Models', topics: { ko: 'GPT, ViT·CLIP, VLM', en: 'GPT, ViT·CLIP, VLM' }, slug: '' },
  { ko: '그래프', en: 'Graphs', topics: { ko: 'GNN, GAT', en: 'GNN, GAT' }, slug: '' },
  { ko: '생성 모델', en: 'Generative Models', topics: { ko: 'AE, VAE, GAN, Diffusion', en: 'AE, VAE, GAN, Diffusion' }, slug: '' },
  { ko: '로봇 정책', en: 'Robot Policy', topics: { ko: '모방 학습, Diffusion Policy, VLA', en: 'Imitation learning, Diffusion Policy, VLA' }, slug: '' },
]
