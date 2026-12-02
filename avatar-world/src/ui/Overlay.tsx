import { useRef } from 'react'
import { CHAR_BY_ID, KIND_COLOR, KIND_LABEL } from '../data/characters'
import { FOCUS, ZONES, type FocusId } from '../data/zones'
import { input, movers, walkMeTo } from '../sim/movers'
import { useStore } from '../store'

const FOCUS_ORDER: FocusId[] = ['all', 'lobby', 'mentor', 'interview', 'hunter', 'team', 'plaza']

export function Overlay() {
  const mode = useStore((s) => s.mode)
  const focus = useStore((s) => s.focus)
  const setMode = useStore((s) => s.setMode)
  const setFocus = useStore((s) => s.setFocus)

  const onZone = (f: FocusId) => {
    if (mode === 'tpv' && f !== 'all') {
      const [x, , z] = ZONES[f].center
      walkMeTo(x, z + 1.2)
    } else setFocus(f)
  }

  return (
    <div className="ui">
      <header className="top">
        <div className="brand">
          <b>싱크90</b>
          <span>커리어 타워 · 프로토타입 M1</span>
        </div>
        <div className="seg" role="group" aria-label="시점">
          <button aria-pressed={mode === 'iso'} onClick={() => setMode('iso')}>
            쿼터뷰
          </button>
          <button aria-pressed={mode === 'tpv'} onClick={() => setMode('tpv')}>
            3인칭
          </button>
        </div>
      </header>

      <nav className="zones" aria-label="공간">
        <p>{mode === 'tpv' ? '걸어가기' : '공간 보기'}</p>
        {FOCUS_ORDER.filter((f) => !(mode === 'tpv' && f === 'all')).map((f) => (
          <button key={f} aria-pressed={mode === 'iso' && focus === f} onClick={() => onZone(f)}>
            {FOCUS[f].label}
          </button>
        ))}
      </nav>

      <NearHint />
      <Profile />

      <div className="hint">
        {mode === 'iso' ? (
          <>바닥을 누르면 이동 · 아바타를 누르면 프로필 · 드래그로 회전 · V 시점 전환</>
        ) : (
          <>W·S 앞뒤 · A·D 방향 전환 · 조이스틱으로도 조종 · V 시점 전환</>
        )}
      </div>

      <div className="legend">
        <span>
          <i className="sw holo" />
          AI 아바타
        </span>
        <span>
          <i className="sw solid" />
          실제 사람
        </span>
        <small>인물·회사는 모두 샘플</small>
      </div>

      {mode === 'tpv' && <Joystick />}
    </div>
  )
}

function NearHint() {
  const near = useStore((s) => s.near)
  const select = useStore((s) => s.select)
  if (!near) return null
  const c = CHAR_BY_ID[near]
  return (
    <div className="near" style={{ ['--k' as string]: KIND_COLOR[c.kind] }}>
      <div>
        <b>{c.name}</b> {c.role}의 아바타와 마주쳤어요
        <span>대화는 다음 단계(M2)에서 열립니다</span>
      </div>
      <button onClick={() => select(near)}>프로필</button>
    </div>
  )
}

function Profile() {
  const id = useStore((s) => s.selected)
  const revealed = useStore((s) => (id ? !!s.revealed[id] : false))
  const select = useStore((s) => s.select)
  const toggle = useStore((s) => s.toggleReveal)
  if (!id) return null
  const c = CHAR_BY_ID[id]
  const goNear = () => {
    const t = movers.get(id)
    const me = movers.get('me')
    if (!t || !me) return
    const dx = me.pos.x - t.pos.x
    const dz = me.pos.z - t.pos.z
    const d = Math.hypot(dx, dz) || 1
    walkMeTo(t.pos.x + (dx / d) * 1.3, t.pos.z + (dz / d) * 1.3)
  }
  return (
    <aside className="profile" style={{ ['--k' as string]: KIND_COLOR[c.kind] }}>
      <button className="x" aria-label="닫기" onClick={() => select(null)}>
        ×
      </button>
      <div className="kind">{c.kind === 'me' ? '내 아바타' : KIND_LABEL[c.kind]}</div>
      <h2>{c.name}</h2>
      <p className="role">
        {c.role} · {c.line}
      </p>
      <div className="sync">
        <div className="bar">
          <i style={{ width: `${c.sync}%` }} />
        </div>
        <span>
          본인 싱크 <b>{c.sync}%</b>
        </span>
      </div>
      {c.bio && <p className="bio">{c.bio}</p>}
      {c.today && <p className="today">{c.today}</p>}
      <div className="actions">
        {id !== 'me' && <button onClick={goNear}>가까이 가기</button>}
        <button className={revealed ? 'on' : ''} onClick={() => toggle(id)}>
          {revealed ? '홀로그램으로 되돌리기' : '실제 사람 전환 미리보기'}
        </button>
        {id !== 'me' && (
          <button disabled title="M2에서 열립니다">
            대화 시작 (M2)
          </button>
        )}
      </div>
    </aside>
  )
}

function Joystick() {
  const base = useRef<HTMLDivElement>(null!)
  const knob = useRef<HTMLDivElement>(null!)
  const set = (e: React.PointerEvent) => {
    const r = base.current.getBoundingClientRect()
    let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    let y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    const l = Math.hypot(x, y)
    if (l > 1) {
      x /= l
      y /= l
    }
    input.joy.x = x
    input.joy.y = -y
    knob.current.style.transform = `translate(${x * 34}px, ${y * 34}px)`
  }
  const reset = () => {
    input.joy.x = 0
    input.joy.y = 0
    knob.current.style.transform = ''
  }
  return (
    <div
      ref={base}
      className="joy"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        set(e)
      }}
      onPointerMove={(e) => e.buttons && set(e)}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      <div ref={knob} className="knob" />
    </div>
  )
}
