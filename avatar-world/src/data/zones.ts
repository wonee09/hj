import { Vector3 } from 'three'

/** 층 높이 (m). 캐릭터 키는 약 1.4m */
export const L1 = 1.6
export const L2 = 3.2

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export type ZoneId = 'lobby' | 'mentor' | 'plaza' | 'interview' | 'hunter' | 'team'
export type FocusId = 'all' | ZoneId

/**
 * 걸을 수 있는 영역. 사각형들의 합집합이 곧 이동 가능한 바닥이고,
 * 두 사각형이 겹치는 부분이 문(통로) 역할을 한다.
 */
export type Rect = {
  id: string
  x0: number
  x1: number
  z0: number
  z1: number
  h: (x: number, z: number) => number
  zone?: ZoneId
}

const flat = (h: number) => () => h

export const RECTS: Rect[] = [
  // 1층(지면): 멘토링 라운지 · 로비 · 광장
  { id: 'mentor', x0: -16, x1: -5.5, z0: 2, z1: 11, h: flat(0), zone: 'mentor' },
  { id: 'lobby', x0: -4.5, x1: 4.5, z0: 2, z1: 11, h: flat(0), zone: 'lobby' },
  { id: 'plaza', x0: 5.5, x1: 16, z0: 2, z1: 11, h: flat(0), zone: 'plaza' },
  { id: 'door-ml', x0: -6, x1: -4, z0: 5.5, z1: 7.5, h: flat(0) },
  { id: 'door-lp', x0: 4, x1: 6, z0: 5.5, z1: 7.5, h: flat(0) },
  // 로비 → 2층 계단
  { id: 'stairA', x0: -1.5, x1: 1.5, z0: -2.5, z1: 2.5, h: (_x, z) => L1 * clamp((2 - z) / 4, 0, 1) },
  // 2층: 면접실 · 헤드헌터 부스
  { id: 'interview', x0: -16, x1: -0.5, z0: -10, z1: -2, h: flat(L1), zone: 'interview' },
  { id: 'hunter', x0: 0.5, x1: 16, z0: -10, z1: -2, h: flat(L1), zone: 'hunter' },
  // 2층 → 3층 계단
  { id: 'stairB', x0: -1.5, x1: 1.5, z0: -14.5, z1: -9.5, h: (_x, z) => L1 + (L2 - L1) * clamp((-10 - z) / 4, 0, 1) },
  // 3층: 팀 회의실
  { id: 'team', x0: -8, x1: 8, z0: -22, z1: -14, h: flat(L2), zone: 'team' },
]

export const contains = (r: Rect, x: number, z: number) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1

export function heightAt(x: number, z: number) {
  let h = -1
  for (const r of RECTS) if (contains(r, x, z)) h = Math.max(h, r.h(x, z))
  return h < 0 ? 0 : h
}

/** 몸 반지름만큼 여유를 두고 바닥 안에 있는지 */
export function walkable(x: number, z: number, rad = 0.28) {
  const pts = [
    [x, z],
    [x + rad, z],
    [x - rad, z],
    [x, z + rad],
    [x, z - rad],
  ]
  return pts.every(([px, pz]) => RECTS.some((r) => contains(r, px, pz)))
}

export function zoneAt(x: number, z: number): ZoneId | null {
  for (const r of RECTS) if (r.zone && contains(r, x, z)) return r.zone
  return null
}

function overlap(a: Rect, b: Rect) {
  const x0 = Math.max(a.x0, b.x0)
  const x1 = Math.min(a.x1, b.x1)
  const z0 = Math.max(a.z0, b.z0)
  const z1 = Math.min(a.z1, b.z1)
  return x1 > x0 && z1 > z0 ? new Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2) : null
}

/** 사각형 그래프를 너비 우선 탐색해 문 중앙을 거쳐 가는 경로를 만든다 */
export function findPath(from: Vector3, to: { x: number; z: number }): Vector3[] {
  const dest = new Vector3(to.x, 0, to.z)
  const start = RECTS.filter((r) => contains(r, from.x, from.z))
  const goal = new Set(RECTS.filter((r) => contains(r, to.x, to.z)))
  if (!start.length || !goal.size) return [dest]
  if (start.some((r) => goal.has(r))) return [dest]

  const prev = new Map<Rect, Rect | null>()
  const queue: Rect[] = []
  for (const s of start) {
    prev.set(s, null)
    queue.push(s)
  }
  let found: Rect | null = null
  while (queue.length) {
    const cur = queue.shift()!
    if (goal.has(cur)) {
      found = cur
      break
    }
    for (const n of RECTS) {
      if (prev.has(n) || !overlap(cur, n)) continue
      prev.set(n, cur)
      queue.push(n)
    }
  }
  if (!found) return [dest]
  const chain: Rect[] = []
  for (let r: Rect | null = found; r; r = prev.get(r) ?? null) chain.unshift(r)
  const pts: Vector3[] = []
  for (let i = 0; i < chain.length - 1; i++) pts.push(overlap(chain[i], chain[i + 1])!)
  pts.push(dest)
  return pts
}

export const ZONES: Record<ZoneId, { name: string; tag: string; center: [number, number, number] }> = {
  lobby: { name: '로비 · 싱크 스튜디오', tag: '아바타 생성 · 연결 게이트', center: [0, 0, 6.5] },
  mentor: { name: '멘토링 라운지', tag: '01 멘토링 · 취업 위원회', center: [-10.75, 0, 6.5] },
  plaza: { name: '커리어 광장', tag: '아바타들이 오가는 공용 공간', center: [10.75, 0, 6.5] },
  interview: { name: '상시 채용 면접실', tag: '02 구직자 ↔ HR', center: [-8.25, L1, -6] },
  hunter: { name: '헤드헌터 부스', tag: '03 헤드헌터 ↔ 현직자', center: [8.25, L1, -6] },
  team: { name: '팀 회의실', tag: '04 팀 케미 시뮬레이션', center: [0, L2, -18] },
}

export const FOCUS: Record<FocusId, { label: string; center: [number, number, number]; dist: number }> = {
  all: { label: '전체 보기', center: [0, 1.2, -5.5], dist: 62 },
  lobby: { label: '로비', center: ZONES.lobby.center, dist: 22 },
  mentor: { label: '멘토링', center: ZONES.mentor.center, dist: 22 },
  plaza: { label: '광장', center: ZONES.plaza.center, dist: 24 },
  interview: { label: '면접실', center: ZONES.interview.center, dist: 24 },
  hunter: { label: '헤드헌터', center: ZONES.hunter.center, dist: 24 },
  team: { label: '팀 회의실', center: ZONES.team.center, dist: 22 },
}
