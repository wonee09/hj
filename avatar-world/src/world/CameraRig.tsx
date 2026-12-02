import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import { PerspectiveCamera, Vector3 } from 'three'
import { FOCUS } from '../data/zones'
import { movers } from '../sim/movers'
import { useStore } from '../store'

const AZ = Math.PI / 4 // 쿼터뷰 방위각
const POLAR = 0.98 // 위에서 내려다보는 각도

function isoPosition(center: [number, number, number], dist: number) {
  const [cx, cy, cz] = center
  return [
    cx + dist * Math.sin(POLAR) * Math.sin(AZ),
    cy + dist * Math.cos(POLAR),
    cz + dist * Math.sin(POLAR) * Math.cos(AZ),
  ] as const
}

function IsoControls() {
  const ref = useRef<CameraControls>(null!)
  const focus = useStore((s) => s.focus)
  const size = useThree((s) => s.size)
  useEffect(() => {
    const f = FOCUS[focus]
    // 세로 화면(휴대폰)에서는 조금 더 멀리서 본다
    const portrait = size.height > size.width
    const dist = f.dist * (portrait ? 1.55 : 1)
    const [px, py, pz] = isoPosition(f.center, dist)
    ref.current.setLookAt(px, py, pz, f.center[0], f.center[1], f.center[2], true)
  }, [focus, size.width, size.height])
  return (
    <CameraControls
      ref={ref}
      makeDefault
      minDistance={8}
      maxDistance={110}
      minPolarAngle={0.35}
      maxPolarAngle={1.25}
      smoothTime={0.6}
      draggingSmoothTime={0.15}
    />
  )
}

/** 3인칭: 내 아바타 뒤에서 따라간다 */
function FollowCam() {
  const camera = useThree((s) => s.camera)
  const look = useRef(new Vector3())
  const yaw = useRef(0)
  const desired = new Vector3()
  const lookTarget = new Vector3()
  useEffect(() => {
    const me = movers.get('me')
    if (me) {
      yaw.current = me.heading
      look.current.copy(me.pos).add(new Vector3(0, 1.2, 0))
    }
  }, [])
  useFrame((_, dt) => {
    const me = movers.get('me')
    if (!me) return
    const k = 1 - Math.exp(-dt * 3.2)
    let d = me.heading - yaw.current
    d = Math.atan2(Math.sin(d), Math.cos(d))
    yaw.current += d * (1 - Math.exp(-dt * 2.5))
    const fx = Math.sin(yaw.current)
    const fz = Math.cos(yaw.current)
    desired.set(me.pos.x - fx * 5.2, me.pos.y + 2.6, me.pos.z - fz * 5.2)
    lookTarget.set(me.pos.x + fx * 1.6, me.pos.y + 1.1, me.pos.z + fz * 1.6)
    camera.position.lerp(desired, k)
    look.current.lerp(lookTarget, k)
    camera.lookAt(look.current)
  })
  return null
}

export function CameraRig() {
  const mode = useStore((s) => s.mode)
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  useFrame((_, dt) => {
    const fov = mode === 'tpv' ? 50 : 30
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov += (fov - camera.fov) * (1 - Math.exp(-dt * 3))
      camera.updateProjectionMatrix()
    }
  })
  return mode === 'iso' ? <IsoControls /> : <FollowCam />
}
