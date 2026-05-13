'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Topbar() {
  const path = usePathname()
  return (
    <div className="topbar">
      <div className="topbar-brand">
        <span>⬡</span> ESG 공급망
      </div>
      <nav className="nav">
        <Link href="/" className={`nav-link ${path === '/' ? 'active' : ''}`}>대시보드</Link>
        <Link href="/suppliers" className={`nav-link ${path.startsWith('/suppliers') ? 'active' : ''}`}>협력사</Link>
        <Link href="/ai-system" className={`nav-link ${path === '/ai-system' ? 'active' : ''}`}>AI 시스템</Link>
      </nav>
    </div>
  )
}
