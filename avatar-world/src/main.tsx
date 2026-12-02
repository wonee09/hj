import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// 캐릭터 이동 상태를 모듈 전역에 등록하므로 StrictMode(개발 중 이중 실행)는 쓰지 않는다.
createRoot(document.getElementById('root')!).render(<App />)
