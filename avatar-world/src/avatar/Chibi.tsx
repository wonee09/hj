import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry,
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  MeshBasicMaterial,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
} from 'three'
import type { CharDef } from '../data/characters'
import type { Mover } from '../sim/movers'
import { makeHolo, shade } from './holoMaterial'

/* 모든 캐릭터가 같이 쓰는 도형 */
const G = {
  head: new SphereGeometry(0.36, 32, 24),
  body: new CapsuleGeometry(0.2, 0.18, 8, 16),
  leg: new CapsuleGeometry(0.085, 0.1, 6, 10),
  shoe: new SphereGeometry(0.1, 12, 8),
  arm: new CapsuleGeometry(0.068, 0.14, 6, 10),
  hand: new SphereGeometry(0.075, 12, 8),
  eye: new SphereGeometry(0.048, 12, 10),
  shine: new SphereGeometry(0.016, 8, 6),
  cheek: new SphereGeometry(0.055, 12, 8),
  mouth: new TorusGeometry(0.045, 0.012, 6, 14, Math.PI),
  cap: new SphereGeometry(0.385, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
  back: new SphereGeometry(0.37, 24, 16),
  fringe: new SphereGeometry(0.2, 16, 10),
  ball: new SphereGeometry(0.13, 16, 12),
  curl: new SphereGeometry(0.12, 12, 10),
  tail: new CapsuleGeometry(0.085, 0.2, 6, 10),
  lens: new TorusGeometry(0.075, 0.013, 6, 20),
  halo: new TorusGeometry(0.22, 0.026, 8, 32),
  bag: new BoxGeometry(0.3, 0.34, 0.14),
  badge: new BoxGeometry(0.09, 0.12, 0.012),
  board: new BoxGeometry(0.17, 0.23, 0.02),
  brief: new BoxGeometry(0.28, 0.2, 0.08),
  handle: new TorusGeometry(0.05, 0.012, 6, 12, Math.PI),
  tablet: new BoxGeometry(0.22, 0.15, 0.014),
  laptop: new BoxGeometry(0.26, 0.022, 0.18),
  note: new BoxGeometry(0.13, 0.17, 0.03),
  bridge: new CylinderGeometry(0.008, 0.008, 0.09, 6),
}

const eyeMat = new MeshBasicMaterial({ color: '#1a1d33' })
const shineMat = new MeshBasicMaterial({ color: '#ffffff' })
const cheekMat = new MeshBasicMaterial({ color: '#ff8fa3', transparent: true, opacity: 0.55, depthWrite: false })
const mouthMat = new MeshBasicMaterial({ color: '#5a2a35' })

type Props = { def: CharDef; mover: Mover; reveal: { current: number } }

export function Chibi({ def, mover, reveal }: Props) {
  const mats = useMemo(() => {
    const list: ShaderMaterial[] = []
    const mk = (hex: string, glow = 0) => {
      const m = makeHolo(hex, glow)
      list.push(m)
      return m
    }
    return {
      list,
      skin: mk(def.skin),
      hair: mk(def.hairColor),
      outfit: mk(def.outfit),
      dark: mk(shade(def.outfit, -0.16)),
      pants: mk(def.pants),
      shoe: mk('#2a2f45'),
      paper: mk('#eef2fa'),
      brown: mk('#7a4b2a'),
      gold: mk('#f2c14e', 0.6),
      screen: mk('#7fe6ff', 0.5),
      frame: mk('#2b2f45'),
    }
  }, [def])

  const bob = useRef<Group>(null!)
  const legL = useRef<Group>(null!)
  const legR = useRef<Group>(null!)
  const armL = useRef<Group>(null!)
  const armR = useRef<Group>(null!)
  const head = useRef<Group>(null!)
  const eyes = useRef<Group>(null!)
  const haloRef = useRef<Group>(null)
  const anim = useRef({ phase: 0, amp: 0, blink: 2 + Math.random() * 3, t: Math.random() * 10 })

  useFrame((state, dt) => {
    const a = anim.current
    a.t += dt
    const moving = mover.vel > 0.05
    a.amp += ((moving ? 1 : 0) - a.amp) * Math.min(1, dt * 10)
    a.phase += dt * 11 * Math.max(0.4, mover.vel / 2)
    const sw = Math.sin(a.phase) * a.amp

    legL.current.rotation.x = sw * 0.75
    legR.current.rotation.x = -sw * 0.75
    armL.current.rotation.x = -sw * 0.65
    armR.current.rotation.x = sw * 0.65
    armL.current.rotation.z = 0.12
    armR.current.rotation.z = -0.12

    // 통통 튀는 걸음 + 숨쉬기
    bob.current.position.y = Math.abs(Math.sin(a.phase)) * 0.07 * a.amp + Math.sin(a.t * 2.2) * 0.008
    head.current.rotation.z = Math.sin(a.t * 0.8) * 0.04 + sw * 0.05
    head.current.rotation.x = 0

    // 손 흔들기 인사
    if (mover.wave > 0) {
      mover.wave -= dt
      armR.current.rotation.x = 0
      armR.current.rotation.z = -2.5 + Math.sin(a.t * 16) * 0.35
      head.current.rotation.z = 0.12
      bob.current.position.y += Math.abs(Math.sin(a.t * 8)) * 0.03
    }

    // 눈 깜빡임
    a.blink -= dt
    const closing = a.blink < 0.12
    eyes.current.scale.y = closing ? 0.12 : 1
    if (a.blink < 0) a.blink = 2 + Math.random() * 4

    if (haloRef.current) haloRef.current.rotation.z = a.t * 0.8

    const time = state.clock.elapsedTime
    for (const m of mats.list) {
      m.uniforms.uTime.value = time
      m.uniforms.uReveal.value = reveal.current
      m.uniforms.uBaseY.value = mover.pos.y
    }
  })

  const has = (k: string) => def.accs.includes(k as never)
  const m = mats

  return (
    <group ref={bob}>
      {/* 다리 */}
      <group ref={legL} position={[0.1, 0.3, 0]}>
        <mesh geometry={G.leg} material={m.pants} position={[0, -0.12, 0]} castShadow />
        <mesh geometry={G.shoe} material={m.shoe} position={[0, -0.25, 0.03]} scale={[0.9, 0.6, 1.2]} castShadow />
      </group>
      <group ref={legR} position={[-0.1, 0.3, 0]}>
        <mesh geometry={G.leg} material={m.pants} position={[0, -0.12, 0]} castShadow />
        <mesh geometry={G.shoe} material={m.shoe} position={[0, -0.25, 0.03]} scale={[0.9, 0.6, 1.2]} castShadow />
      </group>

      {/* 몸통 */}
      <mesh geometry={G.body} material={m.outfit} position={[0, 0.5, 0]} scale={[1.06, 1, 0.88]} castShadow />
      {has('badge') && <mesh geometry={G.badge} material={m.paper} position={[0.1, 0.56, 0.18]} />}
      {has('backpack') && <mesh geometry={G.bag} material={m.dark} position={[0, 0.52, -0.2]} castShadow />}

      {/* 왼팔 (캐릭터 기준 왼쪽 = +x) */}
      <group ref={armL} position={[0.25, 0.65, 0]}>
        <mesh geometry={G.arm} material={m.outfit} position={[0, -0.11, 0]} castShadow />
        <mesh geometry={G.hand} material={m.skin} position={[0, -0.24, 0]} />
        {has('clipboard') && <mesh geometry={G.board} material={m.paper} position={[0, -0.3, 0.09]} rotation={[-0.35, 0, 0]} />}
        {has('tablet') && <mesh geometry={G.tablet} material={m.screen} position={[0, -0.27, 0.11]} rotation={[-1.0, 0, 0]} />}
        {has('notebook') && <mesh geometry={G.note} material={m.dark} position={[0, -0.28, 0.08]} rotation={[-0.3, 0, 0]} />}
        {has('laptop') && <mesh geometry={G.laptop} material={m.frame} position={[-0.02, -0.12, 0.02]} rotation={[0, 0, 1.45]} />}
      </group>

      {/* 오른팔 */}
      <group ref={armR} position={[-0.25, 0.65, 0]}>
        <mesh geometry={G.arm} material={m.outfit} position={[0, -0.11, 0]} castShadow />
        <mesh geometry={G.hand} material={m.skin} position={[0, -0.24, 0]} />
        {has('briefcase') && (
          <group position={[0, -0.4, 0]}>
            <mesh geometry={G.brief} material={m.brown} castShadow />
            <mesh geometry={G.handle} material={m.frame} position={[0, 0.1, 0]} />
          </group>
        )}
      </group>

      {/* 머리 */}
      <group ref={head} position={[0, 0.98, 0]}>
        <mesh geometry={G.head} material={m.skin} castShadow />
        <group ref={eyes} position={[0, 0.0, 0]}>
          <mesh geometry={G.eye} material={eyeMat} position={[0.12, 0, 0.318]} scale={[0.9, 1.15, 0.5]} />
          <mesh geometry={G.eye} material={eyeMat} position={[-0.12, 0, 0.318]} scale={[0.9, 1.15, 0.5]} />
          <mesh geometry={G.shine} material={shineMat} position={[0.135, 0.02, 0.34]} />
          <mesh geometry={G.shine} material={shineMat} position={[-0.105, 0.02, 0.34]} />
        </group>
        <mesh geometry={G.mouth} material={mouthMat} position={[0, -0.1, 0.335]} rotation={[0.25, 0, Math.PI]} />
        <mesh geometry={G.cheek} material={cheekMat} position={[0.2, -0.07, 0.27]} scale={[1, 0.6, 0.4]} />
        <mesh geometry={G.cheek} material={cheekMat} position={[-0.2, -0.07, 0.27]} scale={[1, 0.6, 0.4]} />
        <Hair def={def} mat={m.hair} />
        {has('glasses') && (
          <group position={[0, 0.0, 0.335]}>
            <mesh geometry={G.lens} material={m.frame} position={[0.12, 0, 0]} />
            <mesh geometry={G.lens} material={m.frame} position={[-0.12, 0, 0]} />
            <mesh geometry={G.bridge} material={m.frame} rotation={[0, 0, Math.PI / 2]} />
          </group>
        )}
        {has('halo') && (
          <group ref={haloRef} position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh geometry={G.halo} material={m.gold} />
          </group>
        )}
      </group>
    </group>
  )
}

function Hair({ def, mat }: { def: CharDef; mat: ShaderMaterial }) {
  const cap = <mesh geometry={G.cap} material={mat} rotation={[-0.38, 0, 0]} castShadow />
  const fringe = (x = 0, rz = 0) => (
    <mesh geometry={G.fringe} material={mat} position={[x, 0.21, 0.22]} scale={[1.25, 0.5, 0.7]} rotation={[0.5, 0, rz]} />
  )
  switch (def.hair) {
    case 'bob':
      return (
        <group>
          {cap}
          <mesh geometry={G.back} material={mat} position={[0, -0.06, -0.08]} scale={[1.07, 0.92, 0.98]} />
          {fringe()}
        </group>
      )
    case 'ponytail':
      return (
        <group>
          {cap}
          {fringe()}
          <mesh geometry={G.ball} material={mat} position={[0, 0.12, -0.36]} scale={0.8} />
          <mesh geometry={G.tail} material={mat} position={[0, -0.08, -0.44]} rotation={[0.35, 0, 0]} />
        </group>
      )
    case 'bun':
      return (
        <group>
          {cap}
          {fringe()}
          <mesh geometry={G.ball} material={mat} position={[0, 0.36, -0.16]} />
        </group>
      )
    case 'side':
      return (
        <group>
          <mesh geometry={G.cap} material={mat} rotation={[-0.38, 0, 0.18]} scale={[1.02, 1.04, 1]} castShadow />
          {fringe(0.08, -0.35)}
        </group>
      )
    case 'curly':
      return (
        <group>
          {cap}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const a = (i / 7) * Math.PI * 2
            return <mesh key={i} geometry={G.curl} material={mat} position={[Math.sin(a) * 0.25, 0.26, Math.cos(a) * 0.2 - 0.05]} />
          })}
        </group>
      )
    default:
      return (
        <group>
          {cap}
          {fringe(0.04, -0.15)}
        </group>
      )
  }
}
