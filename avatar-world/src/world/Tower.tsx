import { useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { AdditiveBlending, DoubleSide, Group, Mesh, MeshBasicMaterial } from 'three'
import { heightAt, L1, L2, walkable, ZONES, type ZoneId } from '../data/zones'
import { marker, walkMeTo } from '../sim/movers'
import { useStore } from '../store'

/* ---------- 공통 재질 색 ---------- */
const C = {
  side: '#aebbe0',
  sideDark: '#8f9dc6',
  trim: '#7fe6ff',
  glass: '#bfe0ff',
  frame: '#f4f7ff',
  wood: '#d9b48a',
  white: '#f3f6fc',
  leaf: '#5fbf8f',
  leafDark: '#3f9a6e',
  pot: '#e6ebf5',
  trunk: '#8a6a4f',
}

/** 바닥 클릭 → 내 아바타 이동 */
function onFloorClick(e: ThreeEvent<MouseEvent>) {
  if (e.delta > 6) return
  const { x, y, z } = e.point
  if (!walkable(x, z, 0.2)) return
  if (Math.abs(heightAt(x, z) - y) > 0.25) return
  e.stopPropagation()
  walkMeTo(x, z)
}

function Block({ x0, x1, z0, z1, y0 = 0, y1, top, side = C.side, click = true }: {
  x0: number; x1: number; z0: number; z1: number; y0?: number; y1: number; top: string; side?: string; click?: boolean
}) {
  const w = x1 - x0
  const d = z1 - z0
  const h = y1 - y0
  return (
    <group position={[(x0 + x1) / 2, 0, (z0 + z1) / 2]}>
      <mesh position={[0, y0 + h / 2 - 0.01, 0]} receiveShadow>
        <boxGeometry args={[w, h - 0.02, d]} />
        <meshStandardMaterial color={side} roughness={0.85} />
      </mesh>
      <mesh position={[0, y1 - 0.01, 0]} receiveShadow onClick={click ? onFloorClick : undefined}>
        <boxGeometry args={[w, 0.02, d]} />
        <meshStandardMaterial color={top} roughness={0.7} />
      </mesh>
      {/* 앞 모서리 발광선 */}
      <mesh position={[0, y1 - 0.01, d / 2]}>
        <boxGeometry args={[w, 0.035, 0.035]} />
        <meshBasicMaterial color={C.trim} />
      </mesh>
      <mesh position={[w / 2, y1 - 0.01, 0]}>
        <boxGeometry args={[0.035, 0.035, d]} />
        <meshBasicMaterial color={C.trim} />
      </mesh>
    </group>
  )
}

function Wall({ a, b, y, h = 1.3 }: { a: [number, number]; b: [number, number]; y: number; h?: number }) {
  const dx = b[0] - a[0]
  const dz = b[1] - a[1]
  const len = Math.hypot(dx, dz)
  const rot = Math.atan2(dx, dz) + Math.PI / 2
  return (
    <group position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation={[0, rot, 0]}>
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[len, h, 0.05]} />
        <meshStandardMaterial color={C.glass} transparent opacity={0.22} roughness={0.1} metalness={0.1} depthWrite={false} />
      </mesh>
      <mesh position={[0, h, 0]}>
        <boxGeometry args={[len, 0.06, 0.08]} />
        <meshStandardMaterial color={C.frame} />
      </mesh>
    </group>
  )
}

function Stairs({ x0, x1, zTop, zBottom, yTop, yBottom }: { x0: number; x1: number; zTop: number; zBottom: number; yTop: number; yBottom: number }) {
  const n = 8
  const depth = (zBottom - zTop) / n
  const rise = (yTop - yBottom) / n
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const top = yBottom + rise * (i + 1)
        const z = zBottom - depth * (i + 0.5)
        return (
          <mesh key={i} position={[(x0 + x1) / 2, (yBottom + top) / 2, z]} receiveShadow castShadow onClick={onFloorClick}>
            <boxGeometry args={[x1 - x0, top - yBottom, depth]} />
            <meshStandardMaterial color={i % 2 ? '#e7edf9' : '#dfe6f6'} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ---------- 가구 ---------- */
function Plant({ p, s = 1 }: { p: [number, number, number]; s?: number }) {
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.17, 0.44, 16]} />
        <meshStandardMaterial color={C.pot} />
      </mesh>
      <mesh position={[0, 0.72, 0]} castShadow>
        <sphereGeometry args={[0.38, 16, 12]} />
        <meshStandardMaterial color={C.leaf} roughness={0.9} />
      </mesh>
      <mesh position={[0.15, 0.95, 0.05]} castShadow>
        <sphereGeometry args={[0.24, 14, 10]} />
        <meshStandardMaterial color={C.leafDark} roughness={0.9} />
      </mesh>
    </group>
  )
}

function Tree({ p, s = 1 }: { p: [number, number, number]; s?: number }) {
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.2, 10]} />
        <meshStandardMaterial color={C.trunk} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.85, 18, 14]} />
        <meshStandardMaterial color={C.leaf} roughness={0.9} />
      </mesh>
      <mesh position={[0.35, 2.1, 0.2]} castShadow>
        <sphereGeometry args={[0.55, 16, 12]} />
        <meshStandardMaterial color={C.leafDark} roughness={0.9} />
      </mesh>
    </group>
  )
}

function Desk({ p, w = 1.6, d = 0.7, rot = 0, color = C.white }: { p: [number, number, number]; w?: number; d?: number; rot?: number; color?: string }) {
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.66, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.06, d]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.33, -d / 2 + 0.05]} castShadow>
        <boxGeometry args={[w - 0.1, 0.62, 0.05]} />
        <meshStandardMaterial color="#c9d3ec" />
      </mesh>
    </group>
  )
}

function Monitor({ p, rot = 0 }: { p: [number, number, number]; rot?: number }) {
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[0.5, 0.32, 0.03]} />
        <meshStandardMaterial color="#1c2440" emissive="#3d7bff" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <boxGeometry args={[0.05, 0.12, 0.05]} />
        <meshStandardMaterial color="#9aa6c6" />
      </mesh>
    </group>
  )
}

function Bench({ p, rot = 0 }: { p: [number, number, number]; rot?: number }) {
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.08, 0.5]} />
        <meshStandardMaterial color={C.wood} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 0.19, 0]} castShadow>
          <boxGeometry args={[0.08, 0.38, 0.4]} />
          <meshStandardMaterial color="#9aa6c6" />
        </mesh>
      ))}
    </group>
  )
}

function Sofa({ p, rot = 0, color = '#a99be6' }: { p: [number, number, number]; rot?: number; color?: string }) {
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.4, 0.8]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.6, -0.32]} castShadow>
        <boxGeometry args={[2, 0.5, 0.18]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
    </group>
  )
}

/** 싱크 스튜디오: 내 아바타를 학습시키는 스캔 링 */
function SyncStudio({ p }: { p: [number, number, number] }) {
  const ring = useRef<Group>(null!)
  const beam = useRef<Mesh>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    ring.current.position.y = 0.2 + (Math.sin(t * 1.2) * 0.5 + 0.5) * 1.5
    ring.current.rotation.y = t
    ;(beam.current.material as MeshBasicMaterial).opacity = 0.1 + Math.sin(t * 2) * 0.04
  })
  return (
    <group position={p}>
      <mesh position={[0, 0.06, 0]} receiveShadow onClick={onFloorClick}>
        <cylinderGeometry args={[1.1, 1.2, 0.12, 40]} />
        <meshStandardMaterial color="#dfe9ff" />
      </mesh>
      <mesh position={[0, 0.125, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 1.0, 48]} />
        <meshBasicMaterial color={C.trim} />
      </mesh>
      <group ref={ring}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.85, 0.035, 8, 48]} />
          <meshBasicMaterial color="#9ff0ff" />
        </mesh>
      </group>
      <mesh ref={beam} position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 2.2, 32, 1, true]} />
        <meshBasicMaterial color="#7fe6ff" transparent opacity={0.12} side={DoubleSide} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

/** 연결 게이트: 검증을 마친 아바타가 실제 사람으로 바뀌는 문 (M3에서 연출 추가) */
function Gate({ p, color = '#3ad6a0', label }: { p: [number, number, number]; color?: string; label?: string }) {
  const veil = useRef<Mesh>(null!)
  useFrame(({ clock }) => {
    ;(veil.current.material as MeshBasicMaterial).opacity = 0.16 + Math.sin(clock.elapsedTime * 2.4) * 0.06
  })
  return (
    <group position={p}>
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 1.1, 0]} castShadow>
          <boxGeometry args={[0.18, 2.2, 0.3]} />
          <meshStandardMaterial color={C.white} />
        </mesh>
      ))}
      <mesh position={[0, 2.25, 0]} castShadow>
        <boxGeometry args={[2.1, 0.18, 0.3]} />
        <meshStandardMaterial color={C.white} />
      </mesh>
      {[-0.86, 0.86].map((x) => (
        <mesh key={x} position={[x, 1.1, 0.16]}>
          <boxGeometry args={[0.03, 2.1, 0.02]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <mesh position={[0, 2.16, 0.16]}>
        <boxGeometry args={[1.75, 0.03, 0.02]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={veil} position={[0, 1.08, 0]}>
        <planeGeometry args={[1.7, 2.1]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} side={DoubleSide} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
      {label && (
        <Html position={[0, 2.65, 0]} center distanceFactor={14} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div className="mini-sign" style={{ borderColor: color }}>{label}</div>
        </Html>
      )}
    </group>
  )
}

/** 헤드헌터 부스 위를 떠다니는 제안 카드 */
function FloatingCards({ p }: { p: [number, number, number] }) {
  const g = useRef<Group>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    g.current.children.forEach((c, i) => {
      const a = t * 0.6 + (i / 5) * Math.PI * 2
      c.position.set(Math.cos(a) * 1.3, 2.4 + Math.sin(t * 1.5 + i) * 0.15, Math.sin(a) * 0.5)
      c.rotation.y = -a
    })
  })
  return (
    <group ref={g} position={p}>
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i}>
          <planeGeometry args={[0.36, 0.48]} />
          <meshBasicMaterial color={i % 2 ? '#ffb27a' : '#ffd2a8'} side={DoubleSide} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function WallScreen({ p, w, h, text }: { p: [number, number, number]; w: number; h: number; text: string }) {
  return (
    <group position={p}>
      <mesh>
        <boxGeometry args={[w, h, 0.06]} />
        <meshStandardMaterial color="#141b35" emissive="#ff4d6d" emissiveIntensity={0.35} />
      </mesh>
      <Html position={[0, 0, 0.05]} center transform distanceFactor={6} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        <div className="screen-text">{text}</div>
      </Html>
    </group>
  )
}

function ZoneSign({ id, p }: { id: ZoneId; p: [number, number, number] }) {
  const z = ZONES[id]
  return (
    <Html position={p} center distanceFactor={20} zIndexRange={[15, 0]}>
      <button className={`zone-sign zone-${id}`} onClick={() => useStore.getState().setFocus(id)}>
        <b>{z.name}</b>
        <span>{z.tag}</span>
      </button>
    </Html>
  )
}

function ClickMarker() {
  const ref = useRef<Mesh>(null!)
  useFrame((_, dt) => {
    marker.t = Math.max(0, marker.t - dt * 1.4)
    const m = ref.current
    m.visible = marker.t > 0
    m.position.set(marker.pos.x, marker.pos.y + 0.03, marker.pos.z)
    const s = 0.6 + (1 - marker.t) * 0.8
    m.scale.set(s, s, s)
    ;(m.material as MeshBasicMaterial).opacity = marker.t
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.35, 0.45, 40]} />
      <meshBasicMaterial color="#ffffff" transparent blending={AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

/* ---------- 타워 전체 ---------- */
const BOOTHS = [-13.5, -10, -6.5, -3]
const BOOTH_NAMES = ['누리커머스', '하이브릿지 소프트', '블루핀테크', '모아헬스케어']
const HUNTER_DESKS = [4.5, 8.5, 13]

export function Tower() {
  return (
    <group>
      {/* 지면 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, -5]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#17214a" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, -5]} receiveShadow>
        <planeGeometry args={[36, 38]} />
        <meshStandardMaterial color="#25336a" roughness={1} />
      </mesh>

      {/* 1층 */}
      <Block x0={-16} x1={-5.5} z0={2} z1={11} y0={-0.14} y1={0} top="#ece6fb" />
      <Block x0={-4.5} x1={4.5} z0={2} z1={11} y0={-0.14} y1={0} top="#e8eefc" />
      <Block x0={5.5} x1={16} z0={2} z1={11} y0={-0.14} y1={0} top="#d6efe2" />
      <Block x0={-6} x1={-4} z0={5.5} z1={7.5} y0={-0.14} y1={0} top="#e8eefc" />
      <Block x0={4} x1={6} z0={5.5} z1={7.5} y0={-0.14} y1={0} top="#e8eefc" />

      {/* 2층 */}
      <Block x0={-16} x1={-0.5} z0={-10} z1={-2} y1={L1} top="#e2f3ee" />
      <Block x0={-0.5} x1={0.5} z0={-10} z1={-2} y1={L1} top="#d5dcef" click={false} />
      <Block x0={0.5} x1={16} z0={-10} z1={-2} y1={L1} top="#fbebdd" />
      {/* 3층 */}
      <Block x0={-8} x1={8} z0={-22} z1={-14} y1={L2} top="#e3eafd" />

      <Stairs x0={-1.5} x1={1.5} zTop={-2} zBottom={2} yTop={L1} yBottom={0} />
      <Stairs x0={-1.5} x1={1.5} zTop={-14} zBottom={-10} yTop={L2} yBottom={L1} />

      {/* 1층 벽 */}
      <Wall a={[-16, 2]} b={[-5.5, 2]} y={0} />
      <Wall a={[-16, 2]} b={[-16, 11]} y={0} />
      <Wall a={[-5, 2]} b={[-5, 5.5]} y={0} />
      <Wall a={[-5, 7.5]} b={[-5, 11]} y={0} />
      <Wall a={[-4.5, 2]} b={[-1.5, 2]} y={0} />
      <Wall a={[1.5, 2]} b={[4.5, 2]} y={0} />
      <Wall a={[5, 2]} b={[5, 5.5]} y={0} />
      <Wall a={[5, 7.5]} b={[5, 11]} y={0} />
      <Wall a={[5.5, 2]} b={[16, 2]} y={0} h={0.5} />
      <Wall a={[16, 2]} b={[16, 11]} y={0} h={0.5} />
      {/* 2층 벽 */}
      <Wall a={[-16, -10]} b={[-1.5, -10]} y={L1} />
      <Wall a={[1.5, -10]} b={[16, -10]} y={L1} />
      <Wall a={[-16, -10]} b={[-16, -2]} y={L1} />
      <Wall a={[16, -10]} b={[16, -2]} y={L1} />
      <Wall a={[0, -9.5]} b={[0, -2.5]} y={L1} />
      <Wall a={[-16, -2]} b={[-1.5, -2]} y={L1} h={0.55} />
      <Wall a={[1.5, -2]} b={[16, -2]} y={L1} h={0.55} />
      {BOOTHS.slice(0, 3).map((x) => (
        <Wall key={x} a={[x + 1.75, -10]} b={[x + 1.75, -7.6]} y={L1} h={1.1} />
      ))}
      {/* 3층 벽 */}
      <Wall a={[-8, -22]} b={[8, -22]} y={L2} />
      <Wall a={[-8, -22]} b={[-8, -14]} y={L2} />
      <Wall a={[8, -22]} b={[8, -14]} y={L2} />
      <Wall a={[-8, -14]} b={[-1.5, -14]} y={L2} h={0.55} />
      <Wall a={[1.5, -14]} b={[8, -14]} y={L2} h={0.55} />

      {/* 로비 */}
      <SyncStudio p={[-2.6, 0, 4.4]} />
      <Gate p={[2.6, 0, 3.4]} label="연결 게이트" />
      <Plant p={[-4, 0, 10.4]} />
      <Plant p={[4, 0, 10.4]} />

      {/* 멘토링 라운지 */}
      <group position={[-11, 0, 6.5]}>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.05, 1.05, 0.08, 40]} />
          <meshStandardMaterial color={C.white} />
        </mesh>
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.3, 0.6, 16]} />
          <meshStandardMaterial color="#c9d3ec" />
        </mesh>
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[0.5, 0.01, 0.36]} />
          <meshStandardMaterial color="#ffffff" emissive="#9fb8ff" emissiveIntensity={0.3} />
        </mesh>
      </group>
      <group position={[-11, 0, 2.25]}>
        <mesh position={[0, 1.35, 0]} castShadow>
          <boxGeometry args={[3, 1.4, 0.06]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <Html position={[0, 1.35, 0.05]} center transform distanceFactor={6} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="board-text">
            <b>이서연 이력서 v3</b>
            <span>생성형 AI로 소재 제작 기간 80% 단축</span>
            <span>ROAS 320% 개선 · 월 예산 2억 원</span>
          </div>
        </Html>
      </group>
      <Sofa p={[-14.6, 0, 9.4]} rot={Math.PI / 2} />
      <Plant p={[-15.2, 0, 2.8]} />
      <Plant p={[-6.4, 0, 10.3]} s={0.9} />

      {/* 광장 */}
      <Tree p={[7, 0, 3.4]} />
      <Tree p={[14.6, 0, 3.6]} s={1.1} />
      <Tree p={[14.8, 0, 10]} s={0.9} />
      <Bench p={[11, 0, 3.2]} />
      <Bench p={[11, 0, 10.2]} rot={Math.PI} />
      <mesh position={[11, 0.15, 6.7]} receiveShadow castShadow>
        <cylinderGeometry args={[1.3, 1.4, 0.3, 40]} />
        <meshStandardMaterial color="#dfe9f5" />
      </mesh>
      <mesh position={[11, 0.31, 6.7]}>
        <cylinderGeometry args={[1.1, 1.1, 0.03, 40]} />
        <meshStandardMaterial color="#7fd0ff" emissive="#4fb3ff" emissiveIntensity={0.5} />
      </mesh>

      {/* 1·2층 사이 정원 */}
      {[-14, -10.5, -7, -4].map((x) => (
        <Plant key={x} p={[x, -0.13, 0]} s={1.2} />
      ))}
      {[4, 7.5, 11, 14.5].map((x) => (
        <Plant key={x} p={[x, -0.13, 0]} s={1.2} />
      ))}

      {/* 면접실 */}
      {BOOTHS.map((x, i) => (
        <group key={x}>
          <Desk p={[x, L1, -8.1]} w={1.7} d={0.7} rot={Math.PI} />
          <Monitor p={[x + 0.45, L1, -8.25]} rot={Math.PI} />
          <Html position={[x, L1 + 2.0, -9.85]} center distanceFactor={16} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
            <div className="mini-sign hr">{BOOTH_NAMES[i]}</div>
          </Html>
        </group>
      ))}
      <Plant p={[-15.3, L1, -2.8]} />

      {/* 헤드헌터 부스 */}
      {HUNTER_DESKS.map((x) => (
        <group key={x}>
          <Desk p={[x, L1, -8.1]} w={1.7} d={0.7} rot={Math.PI} color="#fff4ea" />
          <Monitor p={[x - 0.45, L1, -8.25]} rot={Math.PI} />
        </group>
      ))}
      <Gate p={[8.5, L1, -3.6]} color="#ff9a5a" label="조건 필터 게이트" />
      <FloatingCards p={[13, L1, -4.5]} />
      <Plant p={[15.3, L1, -2.8]} />

      {/* 팀 회의실 */}
      <group position={[0, L2, -18]}>
        <mesh position={[0, 0.66, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 0.08, 1.5]} />
          <meshStandardMaterial color={C.white} />
        </mesh>
        {[-2.2, 2.2].map((x) => (
          <mesh key={x} position={[x, 0.33, 0]} castShadow>
            <boxGeometry args={[0.12, 0.62, 1.2]} />
            <meshStandardMaterial color="#c9d3ec" />
          </mesh>
        ))}
      </group>
      <WallScreen p={[0, L2 + 1.5, -21.85]} w={5} h={1.8} text="블랙프라이데이 D-3 · 결제 전환율 -40%" />
      <Plant p={[-7.3, L2, -21.3]} />
      <Plant p={[7.3, L2, -21.3]} />

      {/* 공간 이름표 */}
      <ZoneSign id="lobby" p={[0, 3.2, 2]} />
      <ZoneSign id="mentor" p={[-12.5, 3.6, 2]} />
      <ZoneSign id="plaza" p={[10.75, 2.6, 2]} />
      <ZoneSign id="interview" p={[-8.25, L1 + 3.3, -10]} />
      <ZoneSign id="hunter" p={[8.25, L1 + 3.3, -10]} />
      <ZoneSign id="team" p={[0, L2 + 3.3, -22]} />

      <ClickMarker />
    </group>
  )
}
