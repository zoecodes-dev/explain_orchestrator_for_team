import Link from 'next/link'
import Topbar from '@/components/Topbar'
import { suppliers } from '@/lib/data'

export default function SuppliersPage() {
  return (
    <>
      <Topbar />
      <div className="main">
        <div className="card">
          <div className="card-title">🏢 전체 협력사 목록</div>
          {suppliers.map((s, i) => (
            <Link key={i} href={`/suppliers/${s.id}`} className="sup-row" style={{ padding: '12px 8px' }}>
              <div style={{ fontSize: 20, width: 32, textAlign: 'center', flexShrink: 0 }}>{s.icon}</div>
              <div className="sup-tier">Tier {s.tier}</div>
              <div style={{ flex: 1 }}>
                <div className="sup-name">{s.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>{s.country} · {s.issue}</div>
              </div>
              <div className="sbar-wrap" style={{ width: 64 }}>
                <div className="sbar" style={{ width: `${s.score}%`, background: s.score < 60 ? 'var(--danger)' : s.score < 75 ? 'var(--warning)' : 'var(--success)' }}></div>
              </div>
              <div className="sscore" style={{ color: s.score < 60 ? 'var(--danger)' : s.score < 75 ? 'var(--warning)' : 'var(--success)', width: 32 }}>{s.score}</div>
              <span className={`badge badge-${s.status === '위험' ? 'danger' : 'warning'}`}>{s.status}</span>
              <span style={{ fontSize: 12, color: 'var(--info)', marginLeft: 4 }}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
