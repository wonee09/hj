import type { ZoneId } from './zones'

export type Hair = 'short' | 'bob' | 'ponytail' | 'bun' | 'side' | 'curly'
export type Acc = 'backpack' | 'glasses' | 'clipboard' | 'briefcase' | 'tablet' | 'laptop' | 'badge' | 'halo' | 'notebook'
export type Kind = 'me' | 'mentor' | 'ax' | 'hr' | 'hunter' | 'team' | 'crowd'

export type CharDef = {
  id: string
  name: string
  role: string
  line: string
  kind: Kind
  sync: number
  skin: string
  hair: Hair
  hairColor: string
  outfit: string
  pants: string
  accs: Acc[]
  spawn: [number, number]
  heading: number
  home?: ZoneId // 있으면 그 공간 안을 돌아다님
  greet?: string
  bio?: string
  today?: string
}

/** (x,z)에서 (tx,tz)를 바라보는 방향각 */
const face = (x: number, z: number, tx: number, tz: number) => Math.atan2(tx - x, tz - z)

const T = { x: -11, z: 6.5 } // 멘토링 원탁 중심

export const KIND_LABEL: Record<Kind, string> = {
  me: '나',
  mentor: '멘토',
  ax: 'AX 멘토',
  hr: 'HR',
  hunter: '헤드헌터',
  team: '팀원',
  crowd: '아바타',
}

export const KIND_COLOR: Record<Kind, string> = {
  me: '#3f6df2',
  mentor: '#8a63e0',
  ax: '#f2c14e',
  hr: '#19a57a',
  hunter: '#e7823a',
  team: '#4fb3d9',
  crowd: '#9fb3e8',
}

export const CHARS: CharDef[] = [
  {
    id: 'me', name: '이서연', role: '나 · 구직자', line: '그로스 마케터 4년차', kind: 'me', sync: 92,
    skin: '#f7d4bc', hair: 'bob', hairColor: '#3b2a25', outfit: '#3f6df2', pants: '#2c3a66', accs: ['backpack'],
    spawn: [0, 7.6], heading: Math.PI / 4,
    bio: '커머스 그로스 마케터 4년차. 재직 중이며 좋은 제안이 오면 이직을 고려합니다.',
    today: '어젯밤 41건 대화 · 실제 만남 3건 확정',
  },
  {
    id: 'm1', name: '박정우', role: '멘토', line: '커머스 그로스 리드 · 12년차', kind: 'mentor', sync: 94,
    skin: '#f1c9a8', hair: 'short', hairColor: '#232323', outfit: '#8a63e0', pants: '#3a3350', accs: ['glasses', 'notebook'],
    spawn: [T.x + 1.75, T.z], heading: face(T.x + 1.75, T.z, T.x, T.z),
    greet: '이력서 가져왔어요? 첫 줄부터 볼게요.',
    bio: '커머스 그로스 리드. 아바타가 멘토링한 만큼 지식 인세를 받습니다.',
    today: '아바타 세션 1,240회 · 이번 달 지식 인세 38.4만 원',
  },
  {
    id: 'm2', name: '최민지', role: '멘토', line: '채용 매니저 · 9년차', kind: 'mentor', sync: 90,
    skin: '#f8d8c4', hair: 'ponytail', hairColor: '#5a3825', outfit: '#e06aa4', pants: '#4a3045', accs: ['notebook'],
    spawn: [T.x - 1.75, T.z], heading: face(T.x - 1.75, T.z, T.x, T.z),
    greet: '채용 담당자는 첫 화면을 6초 안에 판단해요.',
    bio: '9년차 채용 매니저. 이력서 첫인상과 면접 답변 구조를 봅니다.',
    today: '아바타 세션 860회 · 이번 달 지식 인세 26.1만 원',
  },
  {
    id: 'ax', name: 'AX 멘토', role: '1호 슈퍼 멘토', line: '기업 AX 강의·컨설팅', kind: 'ax', sync: 97,
    skin: '#f3cfb3', hair: 'side', hairColor: '#1d1d2b', outfit: '#23306b', pants: '#1a2148', accs: ['halo', 'tablet'],
    spawn: [T.x, T.z - 1.75], heading: face(T.x, T.z - 1.75, T.x, T.z),
    greet: 'AI로 무엇을 줄였는지, 숫자로 말해 볼까요?',
    bio: '대표의 기업 AX 강의·컨설팅 노하우를 학습한 핵심 엔진. 모든 공간에 특별 면접관으로 합석합니다.',
    today: '아바타 세션 3,120회 · 면접 합석 214회',
  },
  {
    id: 'hr1', name: '윤소희', role: '누리커머스 HR', line: '인재상·KPI 학습 완료', kind: 'hr', sync: 91,
    skin: '#f6d3bd', hair: 'bun', hairColor: '#2d1f1a', outfit: '#19a57a', pants: '#24403a', accs: ['clipboard', 'badge'],
    spawn: [-13.5, -9.1], heading: 0,
    greet: '누리커머스 1차 면접 보러 오셨죠?',
    bio: '누리커머스의 인재상과 올해 KPI(신규 고객 획득 비용 20% 절감)를 학습한 HR 아바타.',
    today: '아바타 면접 38회 · 실제 연결 요청 4건',
  },
  {
    id: 'hr2', name: '강도윤', role: '하이브릿지 소프트 HR', line: 'AI 마케팅 PM 채용', kind: 'hr', sync: 89,
    skin: '#eec39f', hair: 'short', hairColor: '#252525', outfit: '#14889c', pants: '#21384a', accs: ['badge', 'tablet'],
    spawn: [-10, -9.1], heading: 0,
    greet: 'AI 마케팅 PM 포지션에 관심 있으세요?',
    bio: 'AI 마케팅 PM을 찾는 하이브릿지 소프트의 HR 아바타.',
    today: '아바타 면접 22회 · 2차 면접 6건',
  },
  {
    id: 'hr3', name: '서예린', role: '블루핀테크 HR', line: '퍼포먼스 마케터 채용', kind: 'hr', sync: 90,
    skin: '#f8dac6', hair: 'bob', hairColor: '#4a3020', outfit: '#3d5fb0', pants: '#26304f', accs: ['badge'],
    spawn: [-6.5, -9.1], heading: 0,
    greet: '연봉 범위부터 맞춰 볼까요?',
    bio: '블루핀테크의 HR 아바타. 연봉 범위와 역량을 함께 봅니다.',
    today: '아바타 면접 17회',
  },
  {
    id: 'hr4', name: '남궁현', role: '모아헬스케어 HR', line: 'CRM 마케터 채용', kind: 'hr', sync: 88,
    skin: '#e9bd98', hair: 'curly', hairColor: '#3a2a1f', outfit: '#a07b3c', pants: '#3d3424', accs: ['clipboard', 'badge'],
    spawn: [-3, -9.1], heading: 0,
    greet: 'CRM 자동화 툴 운영 경험이 있으신가요?',
    bio: '모아헬스케어의 HR 아바타. CRM 툴 운영 경험을 중요하게 봅니다.',
    today: '아바타 면접 12회',
  },
  {
    id: 'hh1', name: '이민호', role: '헤드헌터', line: '브릿지서치 · 핀테크 전문', kind: 'hunter', sync: 93,
    skin: '#f0c7a6', hair: 'short', hairColor: '#1f1f1f', outfit: '#e7823a', pants: '#3b2c22', accs: ['briefcase', 'glasses'],
    spawn: [4.5, -6.5], heading: 0, home: 'hunter',
    greet: '핀테크 그로스 리드 자리가 있어요. 조건 들어 보실래요?',
    bio: '핀테크 전문 헤드헌터의 아바타. 조건이 맞는 현직자만 찾아갑니다.',
    today: '현직자 아바타 접촉 64회 · 1차 협상 9건',
  },
  {
    id: 'hh2', name: '오세린', role: '헤드헌터', line: '탤런트온 · 커머스 전문', kind: 'hunter', sync: 90,
    skin: '#f7d6c0', hair: 'ponytail', hairColor: '#2b1d18', outfit: '#d9653b', pants: '#40281f', accs: ['briefcase'],
    spawn: [8.5, -9.1], heading: 0,
    greet: '커머스 팀장급 포지션 보실래요?',
    bio: '커머스 직군 전문 헤드헌터의 아바타.',
    today: '현직자 아바타 접촉 41회',
  },
  {
    id: 'hh3', name: '김태오', role: '헤드헌터', line: '넥스트커리어 · 개발 직군', kind: 'hunter', sync: 89,
    skin: '#eab995', hair: 'curly', hairColor: '#222222', outfit: '#c99a2e', pants: '#3b3320', accs: ['briefcase', 'glasses'],
    spawn: [13, -9.1], heading: 0,
    greet: '저는 개발 직군 전문이라, 맞는 분을 소개해 드릴게요.',
    bio: '개발 직군 전문 헤드헌터의 아바타.',
    today: '현직자 아바타 접촉 55회',
  },
  {
    id: 'tl', name: '정한결', role: '누리커머스 팀장', line: '그로스팀', kind: 'team', sync: 92,
    skin: '#f1c8a7', hair: 'short', hairColor: '#2a2a2a', outfit: '#1f9d6b', pants: '#263a33', accs: ['laptop'],
    spawn: [-3.6, -18], heading: Math.PI / 2,
    greet: '블랙프라이데이 D-3이에요. 같이 봐요.',
    bio: '입사 후 함께 일할 팀장의 아바타. 결정 전에 근거를 먼저 기록하는 스타일.',
    today: '팀 케미 시뮬레이션 7회',
  },
  {
    id: 'dv', name: '오지훈', role: '누리커머스 개발', line: '결제 개발', kind: 'team', sync: 90,
    skin: '#eec29f', hair: 'curly', hairColor: '#1c1c1c', outfit: '#555d73', pants: '#2b2f3d', accs: ['laptop'],
    spawn: [0, -19.4], heading: 0,
    greet: '결제 오류 원인 찾는 중이에요.',
    bio: '결제 개발 담당 팀원의 아바타.',
    today: '팀 케미 시뮬레이션 7회',
  },
  {
    id: 'ds', name: '한유나', role: '누리커머스 디자인', line: '프로덕트 디자인', kind: 'team', sync: 91,
    skin: '#f9dcc8', hair: 'bob', hairColor: '#6b3b2a', outfit: '#ef7b6c', pants: '#45302e', accs: ['tablet'],
    spawn: [1.6, -16.6], heading: Math.PI,
    greet: '배너 문구 같이 고민해 줄래요?',
    bio: '프로덕트 디자이너 팀원의 아바타.',
    today: '팀 케미 시뮬레이션 7회',
  },
]

// 공간을 채우는 익명 아바타들
const CROWD_STYLE: [Hair, string, string][] = [
  ['short', '#2a2a2a', '#5b8def'],
  ['bob', '#4a2f24', '#7aa7ff'],
  ['ponytail', '#3a261c', '#6fc3b2'],
  ['curly', '#1f1f1f', '#8d9bd6'],
  ['bun', '#5a3a2a', '#b48be8'],
  ['side', '#2b2b38', '#58b0e0'],
  ['short', '#3b2b22', '#9cc06a'],
  ['bob', '#222222', '#e59a74'],
  ['curly', '#4b3326', '#7b8cff'],
  ['ponytail', '#2d2d2d', '#f08fb0'],
]
const CROWD_HOME: ZoneId[] = ['plaza', 'plaza', 'plaza', 'lobby', 'hunter', 'interview', 'mentor', 'plaza', 'lobby', 'hunter']
const CROWD_SPAWN: [number, number][] = [
  [8, 6], [12, 8], [14, 4], [-3, 9.5], [10, -4], [-12, -4], [-14, 9.5], [9, 9.6], [3, 9.2], [14, -4],
]
const SKINS = ['#f7d4bc', '#eec29f', '#f1c9a8', '#e6b38f', '#f9dcc8']

CROWD_STYLE.forEach(([hair, hairColor, outfit], i) => {
  CHARS.push({
    id: `c${i}`, name: '익명 아바타', role: '아바타', line: '공용 공간 이동 중', kind: 'crowd', sync: 85 + ((i * 7) % 12),
    skin: SKINS[i % SKINS.length], hair, hairColor, outfit, pants: '#2e3650', accs: i % 3 === 0 ? ['backpack'] : [],
    spawn: CROWD_SPAWN[i], heading: (i * 1.7) % (Math.PI * 2), home: CROWD_HOME[i],
  })
})

export const CHAR_BY_ID = Object.fromEntries(CHARS.map((c) => [c.id, c])) as Record<string, CharDef>
