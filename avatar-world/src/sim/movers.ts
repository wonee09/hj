import { Vector3 } from 'three'
import type { CharDef } from '../data/characters'
import { findPath, heightAt } from '../data/zones'

/** 캐릭터 한 명의 위치·이동 상태. 매 프레임 바뀌므로 React 상태가 아닌 일반 객체로 둔다. */
export type Mover = {
  id: string
  pos: Vector3
  heading: number
  targetHeading: number
  baseHeading: number
  path: Vector3[]
  speed: number
  vel: number
  wave: number
  greetFlag: boolean
  metMe: boolean
  wait: number
  home?: string
}

export const movers = new Map<string, Mover>()

export function createMover(def: CharDef): Mover {
  const [x, z] = def.spawn
  const m: Mover = {
    id: def.id,
    pos: new Vector3(x, heightAt(x, z), z),
    heading: def.heading,
    targetHeading: def.heading,
    baseHeading: def.heading,
    path: [],
    speed: def.id === 'me' ? 2.8 : def.home ? 1.1 : 1.3,
    vel: 0,
    wave: 0,
    greetFlag: false,
    metMe: false,
    wait: 1 + Math.random() * 4,
    home: def.home,
  }
  movers.set(def.id, m)
  return m
}

/** 화면 입력(키보드·조이스틱) */
export const input = {
  keys: new Set<string>(),
  joy: { x: 0, y: 0 },
}

/** 클릭한 지점을 잠깐 표시하는 마커 */
export const marker = { pos: new Vector3(), t: 0 }

export function walkMeTo(x: number, z: number) {
  const me = movers.get('me')
  if (!me) return
  me.path = findPath(me.pos, { x, z })
  marker.pos.set(x, heightAt(x, z), z)
  marker.t = 1
}

export const lerpAngle = (a: number, b: number, t: number) => {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI
  if (d < -Math.PI) d += Math.PI * 2
  return a + d * t
}
