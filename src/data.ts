import { Project, TimelineItem, SkillCategory } from './types';

export const personalInfo = {
  name: "김도현",
  englishName: "Dohyun Kim",
  title: "Creative Full-Stack Engineer",
  subtitle: "아름다운 인터랙션과 견고한 아키텍처를 설계하는 풀스택 개발자입니다.",
  avatar: "/src/assets/images/profile_avatar_1780991309726.png",
  bio: [
    "안녕하세요! 사용자 중심의 세련된 UI/UX와 확장 가능한 서버 인프라를 유기적으로 연결하는 풀스택 엔지니어 김도현입니다.",
    "정교한 애니메이션, 로딩 상태 설계, 즉각적인 반응성 등 디테일이 주는 뛰어난 사용자 경험에 매료되어 프론트엔드를 깊이 공부하기 시작했으며, 대규모 트래픽 속에서도 견고하게 동작하는 시스템 디자인에 관심을 넓혀 백엔드 역량까지 다진 올라운드 플레이어로 발전하고 있습니다.",
    "빠르게 흘러가는 기술 혁신에 뒤처지지 않고 매일 새로운 도전을 즐기며, 동료들과의 밀도 높은 소통을 통해 비즈니스 문제를 효율적으로 풀어나가는 데 깊은 보람을 느낍니다."
  ],
  stats: [
    { label: "프로젝트 수행", value: "15+" },
    { label: "협업 경험 수", value: "8회" },
    { label: "개발 공식 경력", value: "3년+" },
    { label: "고객 평점", value: "99%" }
  ],
  links: {
    github: "https://github.com/dohyunkim",
    blog: "https://velog.io/@dohyunkim",
    email: "bok4704@gmail.com"
  }
};

export const skillsData: SkillCategory[] = [
  {
    category: "프론트엔드 (Frontend)",
    items: [
      { name: "React / Next.js", level: 95, color: "from-cyan-400 to-blue-500" },
      { name: "TypeScript", level: 90, color: "from-blue-500 to-indigo-600" },
      { name: "Tailwind CSS", level: 95, color: "from-indigo-400 to-purple-500" },
      { name: "Framer Motion", level: 85, color: "from-purple-500 to-pink-500" },
      { name: "Recoil / Redux Toolkit", level: 80, color: "from-violet-500 to-purple-700" }
    ]
  },
  {
    category: "백엔드 & 인프라 (Backend & DevOps)",
    items: [
      { name: "Node.js (Express / NestJS)", level: 85, color: "from-green-500 to-emerald-600" },
      { name: "Python (FastAPI)", level: 75, color: "from-emerald-400 to-teal-500" },
      { name: "PostgreSQL / MongoDB", level: 80, color: "from-blue-600 to-cyan-500" },
      { name: "Docker / AWS Nginx", level: 75, color: "from-sky-500 to-blue-600" },
      { name: "Firebase (Auth / Firestore)", level: 85, color: "from-orange-500 to-amber-600" }
    ]
  },
  {
    category: "디자인 & 협업 (Design & Others)",
    items: [
      { name: "Figma UI/UX Design", level: 85, color: "from-pink-500 to-rose-500" },
      { name: "Git / GitHub System", level: 90, color: "from-neutral-700 to-neutral-900" },
      { name: "Agile / Scrum / Jira", level: 80, color: "from-sky-400 to-indigo-500" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "proj1",
    title: "AI 기반 스마트 문서 요약 서비스",
    description: "Gemini API를 통합하여 대용량 PDF 및 텍스트 문서를 핵심 요약 및 테마별로 학습 카드 형태로 요약해 주는 지능형 업무 효율 최적화 웹 솔루션입니다.",
    category: "ai",
    image: "https://picsum.photos/seed/ai-summarizer/600/400",
    tags: ["React", "FastAPI", "Gemini SDK", "Tailwind CSS"],
    link: "https://ai-summarizer.dummy.app",
    github: "https://github.com/dohyunkim/ai-summarizer",
    period: "2025.10 ~ 2025.12",
    highlights: [
      "문서 분석 처리 속도 기존 대비 40% 이상 개선",
      "실시간 인터랙티브 연관 키워드 맵 분석 기능 구축",
      "안전하고 빠른 마크다운 요약본 포맷 및 PDF 다운로드 아키텍처 제공"
    ]
  },
  {
    id: "proj2",
    title: "실시간 협업 가상 드로잉 캔버스 보드",
    description: "원격 회의 환경에서 동료들과 끊김 없는 낙서, 메모 부착, 레이아웃 실시간 설계 및 아이디어 회고 기능 등을 제공하는 리얼타임 협업 보드입니다.",
    category: "web",
    image: "https://picsum.photos/seed/canvas/600/400",
    tags: ["Next.js", "WebSockets", "Canvas API", "Redis"],
    link: "https://collab-board.dummy.app",
    github: "https://github.com/dohyunkim/collab-board",
    period: "2025.04 ~ 2025.08",
    highlights: [
      "Socket.io 상태 충돌 보정 및 스래싱(Thrashing) 방지 기법 도입",
      "캔버스 렌더링 파이프라인 최적화로 복잡한 드로잉 렌더링 성능 극대화",
      "실시간으로 부드러운 다중 커서 포인팅 추적 기능 구현"
    ]
  },
  {
    id: "proj3",
    title: "습관 형성 및 가상 챌린지 추적 모바일 앱",
    description: "게이미피케이션 동기부여를 접목해 일상 루틴을 수립하고, 목표 성공 시 가상 보상 배지와 레벨링 혜택을 주는 크로스 플랫폼 라이프 루틴 서비스입니다.",
    category: "app",
    image: "https://picsum.photos/seed/habit/600/400",
    tags: ["React Native", "Expo", "Firebase", "Zustand"],
    link: "https://habit-hero.dummy.app",
    github: "https://github.com/dohyunkim/habit-hero",
    period: "2024.11 ~ 2025.02",
    highlights: [
      "로컬 내부 DB를 통한 안정적인 오프라인 우선 챌린지 체킹 지원",
      "사용자 맞춤형 정밀 시간 푸시 알림으로 리텐션(Retention) 비율 향상",
      "SVG 기반 주/월별 습관 완료 달성 트랙 그래프 시각화"
    ]
  },
  {
    id: "proj4",
    title: "프리랜서 협업 가치 매칭 시스템 UI/UX",
    description: "디테일이 강조된 다크 디자인 에스테틱과 유려한 마이크로 애니메이션을 적극 적용한 디자이너-클라이언트 매칭 플랫폼 디자인 가이드 및 원형 개발 사례입니다.",
    category: "design",
    image: "https://picsum.photos/seed/matching/600/400",
    tags: ["Figma", "UI/UX", "Framer Motion", "Design System"],
    link: "https://match-ui.dummy.app",
    github: "https://github.com/dohyunkim/match-ui",
    period: "2024.06 ~ 2024.09",
    highlights: [
      "체계적인 반응형 타이포그래피 그리드 및 반응형 변수 설계",
      "프로토타이핑을 적용한 실감나는 유스케이스 목업 애니메이션 제작",
      "사내 컴포넌트 표준 라이브러리 연동으로 제품 론칭 준비 소요 주기 단축"
    ]
  }
];

export const timelineData: TimelineItem[] = [
  {
    id: "time1",
    year: "2025 ~ 현재",
    period: "2025.03 ~ 현재",
    title: "선임 풀스택 개발자 (Lead Full-Stack Developer)",
    organization: "넥스트소프트 테크놀로지 (NextSoft Tech)",
    description: "어플리케이션 시스템 파이프라인 설계 및 반응형 웹 모듈 통합 유지 보수를 책임집니다. 프론트엔드 로딩 최적화를 통한 비즈니스 성능 지표 개선을 성공적으로 성취했습니다.",
    tags: ["Product Scaling", "MSA Architectures", "PostgreSQL", "Next.js Core"]
  },
  {
    id: "time2",
    year: "2023 ~ 2025",
    period: "2023.01 ~ 2025.02",
    title: "프론트엔드 소프트웨어 엔지니어 (Frontend Engineer)",
    organization: "크리에이티브하이브 주식회사 (CreativeHive Inc.)",
    description: "소비자용 스마트 실시간 분석 대시보드 기획 및 핵심 프론트엔드 프레임워크 구현을 핵심 리드했습니다. 컴포넌트 모듈성 강화로 팀의 유지보수 개발 생산성을 대폭 증가시켰습니다.",
    tags: ["React Hooks", "Webpack Tuning", "Aesthetic UI Assembly"]
  },
  {
    id: "time3",
    year: "2022",
    period: "2022.03 ~ 2022.12",
    title: "소프트웨어 솔루션 기술 연구 인턴",
    organization: "디지털 소사이어티 이노베이션 랩 (Innovation Lab)",
    description: "임베디드 웹 및 클라이언트 관리자 컨트롤 보드 웹 포탈 프로토타입 디자인 및 파일럿 구현 업무를 도맡았습니다.",
    tags: ["Vanilla JS Essentials", "Lightweight Canvas", "UI Automation"]
  },
  {
    id: "time4",
    year: "2018 ~ 2022",
    period: "2018.03 ~ 2022.02",
    title: "컴퓨터공학 학사 수석 영예 졸업",
    organization: "한국과학인재대학교 (Korea University of Science & Tech)",
    description: "운영체제, 데이터구조, 알고리즘, 대규모 아키텍처 등 깊이 있는 컴퓨터 전반 이론을 우수하게 정립했습니다. 졸업 논문으로 전국 대학생 경진대회 우수 성과 지표 상을 획득하였습니다.",
    tags: ["Gold Honors", "Data Structures", "System Security", "Capstone Project"]
  }
];
