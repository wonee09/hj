import { useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { AdditiveBlending, Group, Vector3 } from 'three'
import { KIND_COLOR, KIND_LABEL, type CharDef } from '../data/characters'
import { findPath, heightAt, RECTS, contains, walkable } from '../data/zones'
import { createMover, input, lerpAngle, movers, type Mover } from '../sim/movers'
import { useStore } from '../store'
import { Chibi } from './Chibi'

const NEAR = 2.4
const tmp = new Vector3()

export function Agent({ def }: { def: CharDef }) {
  const mover = useMemo(() => createMover(def), [def])
  const root = useRef<Group>(null!)
  const reveal = useRef(0)
  const selected = useStore((s) => s.selected === def.id)
  const revealed = useStore((s) => !!s.revealed[def.id])
  const near = useStore((s) => s.near === def.id)
  const hideTag = useStore((s) => def.id === 'me' && s.mode === 'tpv')
  const [bubble, setBubble] = useState(false)
  const bubbleTimer = useRef(0)
  const named = def.kind !== 'crowd'

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05)
    if (def.id === 'me') controlMe(mover, dt, state.camera)
    else npc(mover, def, dt)
    followPath(mover, dt)
    mover.pos.y = heightAt(mover.pos.x, mover.pos.z)
    mover.heading = lerpAngle(mover.heading, mover.targetHeading, 1 - Math.exp(-dt * 10))
    root.current.position.copy(mover.pos)
    root.current.rotation.y = mover.heading

    const target = revealed ? 1 : 0
    reveal.current += Math.sign(target - reveal.current) * Math.min(Math.abs(target - reveal.current), dt / 1.6)

    if (mover.greetFlag) {
      mover.greetFlag = false
      if (def.greet) {
        setBubble(true)
        bubbleTimer.current = 3.2
      }
    }
    if (bubbleTimer.current > 0) {
      bubbleTimer.current -= dt
      if (bubbleTimer.current <= 0) setBubble(false)
    }
  })

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > 6) return
    useStore.getState().select(def.id)
  }

  const color = KIND_COLOR[def.kind]

  return (
    <group
      ref={root}
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => (document.body.style.cursor = '')}
    >
      <Chibi def={def} mover={mover} reveal={reveal} />

      {/* 발밑 빛 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.32, selected ? 0.56 : 0.44, 40]} />
        <meshBasicMaterial
          color={selected ? '#ffffff' : near ? '#7fe6ff' : color}
          transparent
          opacity={selected ? 0.95 : named ? 0.7 : 0.35}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {named && !hideTag && (
        <Html position={[0, 1.78, 0]} center distanceFactor={14} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`tag tag-${def.kind}${selected ? ' on' : ''}`}>
            <b>{def.name}</b>
            <span>
              {def.kind === 'me' ? '내 아바타' : KIND_LABEL[def.kind]} · {def.sync}%
            </span>
          </div>
        </Html>
      )}

      {bubble && def.greet && (
        <Html position={[0, 2.35, 0]} center distanceFactor={14} zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
          <div className="bubble3d">{def.greet}</div>
        </Html>
      )}
    </group>
  )
}

/* ---------------- 행동 ---------------- */

function followPath(m: Mover, dt: number) {
  if (!m.path.length) return
  const t = m.path[0]
  const dx = t.x - m.pos.x
  const dz = t.z - m.pos.z
  const dist = Math.hypot(dx, dz)
  if (dist < 0.06) {
    m.path.shift()
    if (!m.path.length) m.vel = 0
    return
  }
  const step = Math.min(dist, m.speed * dt)
  m.pos.x += (dx / dist) * step
  m.pos.z += (dz / dist) * step
  m.targetHeading = Math.atan2(dx, dz)
  m.vel = m.speed
}

function tryMove(m: Mover, dx: number, dz: number) {
  const { x, z } = m.pos
  if (walkable(x + dx, z + dz)) {
    m.pos.x += dx
    m.pos.z += dz
  } else if (walkable(x + dx, z)) m.pos.x += dx
  else if (walkable(x, z + dz)) m.pos.z += dz
}

const down = (...codes: string[]) => codes.some((c) => input.keys.has(c))

function controlMe(m: Mover, dt: number, camera: { position: Vector3; getWorldDirection: (v: Vector3) => Vector3 }) {
  const mode = useStore.getState().mode
  const up = (down('KeyW', 'ArrowUp') ? 1 : 0) - (down('KeyS', 'ArrowDown') ? 1 : 0) + input.joy.y
  const right = (down('KeyD', 'ArrowRight') ? 1 : 0) - (down('KeyA', 'ArrowLeft') ? 1 : 0) + input.joy.x
  const active = Math.abs(up) > 0.05 || Math.abs(right) > 0.05

  if (active) m.path = []
  if (!active && !m.path.length) m.vel = 0

  if (active && mode === 'tpv') {
    // 3인칭: 좌우로 방향을 돌리고 앞뒤로 걷는다
    m.heading -= right * 2.4 * dt
    m.targetHeading = m.heading
    if (Math.abs(up) > 0.05) {
      const s = Math.max(-0.6, Math.min(1, up)) * m.speed * dt
      tryMove(m, Math.sin(m.heading) * s, Math.cos(m.heading) * s)
    }
    m.vel = Math.abs(up) > 0.05 ? m.speed * Math.min(1, Math.abs(up)) : 0
  } else if (active) {
    // 쿼터뷰: 화면 기준 상하좌우
    camera.getWorldDirection(tmp)
    tmp.y = 0
    tmp.normalize()
    const fx = tmp.x
    const fz = tmp.z
    let mx = fx * up + -fz * right
    let mz = fz * up + fx * right
    const len = Math.hypot(mx, mz)
    if (len > 1) {
      mx /= len
      mz /= len
    }
    tryMove(m, mx * m.speed * dt, mz * m.speed * dt)
    m.targetHeading = Math.atan2(mx, mz)
    m.vel = m.speed * Math.min(1, len)
  }

  // 가장 가까운 아바타 찾기
  let best: string | null = null
  let bestD = NEAR
  for (const o of movers.values()) {
    if (o.id === 'me' || o.id.startsWith('c')) continue
    const d = Math.hypot(o.pos.x - m.pos.x, o.pos.z - m.pos.z) + Math.abs(o.pos.y - m.pos.y)
    if (d < bestD) {
      bestD = d
      best = o.id
    }
  }
  const st = useStore.getState()
  if (st.near !== best) st.setNear(best)
}

function npc(m: Mover, def: CharDef, dt: number) {
  const me = movers.get('me')
  if (me) {
    const d = Math.hypot(me.pos.x - m.pos.x, me.pos.z - m.pos.z) + Math.abs(me.pos.y - m.pos.y)
    if (d < NEAR) {
      // 가까이 오면 멈춰서 바라보고 손을 흔든다
      m.path = []
      m.vel = 0
      m.targetHeading = Math.atan2(me.pos.x - m.pos.x, me.pos.z - m.pos.z)
      if (!m.metMe) {
        m.metMe = true
        m.wave = 1.6
        m.greetFlag = true
      }
      return
    }
    if (d > NEAR + 1) {
      if (m.metMe && !m.home) m.targetHeading = m.baseHeading
      m.metMe = false
    }
  }

  if (!m.home || m.path.length) return
  m.wait -= dt
  if (m.wait > 0) return
  const rect = RECTS.find((r) => r.zone === m.home)!
  for (let i = 0; i < 10; i++) {
    const x = rect.x0 + 0.8 + Math.random() * (rect.x1 - rect.x0 - 1.6)
    const z = rect.z0 + 0.8 + Math.random() * (rect.z1 - rect.z0 - 1.6)
    if (walkable(x, z, 0.5) && contains(rect, x, z)) {
      m.path = findPath(m.pos, { x, z })
      break
    }
  }
  m.wait = 2 + Math.random() * 5
  void def
}
