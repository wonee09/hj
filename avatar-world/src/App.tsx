import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { CHARS } from './data/characters'
import { Agent } from './avatar/Agent'
import { Tower } from './world/Tower'
import { CameraRig } from './world/CameraRig'
import { Overlay } from './ui/Overlay'
import { input } from './sim/movers'
import { useStore } from './store'

const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']

function useKeyboard() {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return
      if (MOVE_KEYS.includes(e.code)) {
        input.keys.add(e.code)
        e.preventDefault()
      }
      if (e.code === 'KeyV' && !e.repeat) {
        const s = useStore.getState()
        s.setMode(s.mode === 'iso' ? 'tpv' : 'iso')
      }
      if (e.code === 'Escape') useStore.getState().select(null)
    }
    const up = (e: KeyboardEvent) => input.keys.delete(e.code)
    const clear = () => input.keys.clear()
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    addEventListener('blur', clear)
    return () => {
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
      removeEventListener('blur', clear)
    }
  }, [])
}

export default function App() {
  useKeyboard()
  return (
    <>
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ fov: 30, near: 0.1, far: 400, position: [60, 70, 60] }}
        onPointerMissed={() => useStore.getState().select(null)}
      >
        <color attach="background" args={['#0c1433']} />
        <fog attach="fog" args={['#0c1433', 70, 160]} />
        <hemisphereLight args={['#c9d6ff', '#1b2550', 1.25]} />
        <ambientLight intensity={0.35} />
        <directionalLight
          position={[18, 30, 22]}
          intensity={1.7}
          color="#f4f1ff"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-30}
          shadow-camera-right={30}
          shadow-camera-top={30}
          shadow-camera-bottom={-30}
          shadow-camera-far={90}
          shadow-bias={-0.0004}
        />
        <pointLight position={[-2.6, 2.5, 4.4]} color="#7fe6ff" intensity={6} distance={7} />
        <pointLight position={[2.6, 2.5, 3.6]} color="#3ad6a0" intensity={5} distance={6} />

        <Tower />
        {CHARS.map((c) => (
          <Agent key={c.id} def={c} />
        ))}
        <CameraRig />

        <EffectComposer>
          <Bloom intensity={0.55} luminanceThreshold={0.8} luminanceSmoothing={0.2} mipmapBlur />
        </EffectComposer>
      </Canvas>
      <Overlay />
    </>
  )
}
