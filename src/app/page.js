import Link from 'next/link'
import Topbar from '@/components/Topbar'
import { suppliers, recentRisks, regulations } from '@/lib/data'

export default function Dashboard() {
  const riskCount = suppliers.filter(s => s.status === '위험').length
  const certAlert = suppliers.reduce((a, s) => a + s.certList.filter(c => c.status === 'danger').length, 0)
  const avgScore = Math.round(suppliers.reduce((a, s) => a + s.score, 0) / suppliers.length)

  return (
    <>
      <Topbar />

      <div className="main">

        {/* 공급망 맵 */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div className="card-title" style={{ margin: 0 }}>⬡ 공급망 구조 — 지금 검토 필요</div>
            <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--text2)' }}>
              <span><span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: 'var(--danger)', marginRight: 4, verticalAlign: 'middle' }}></span>즉시 대응</span>
              <span><span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: 'var(--warning)', marginRight: 4, verticalAlign: 'middle' }}></span>주의</span>
              <span><span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: 'var(--border2)', marginRight: 4, verticalAlign: 'middle' }}></span>정상</span>
            </div>
          </div>

          {[
            { label: 'Tier 4\n원자재', nodes: [
              { id: null, icon: '💎', name: '폴리실리콘', badge: 'UFLPA', color: 'danger' },
              { id: null, icon: '⛏️', name: '희토류 광산', badge: '정상', color: 'dim' },
              { id: null, icon: '🪨', name: '구리 채굴사', badge: '정상', color: 'dim' },
            ]},
            { label: 'Tier 3\n소재가공', nodes: [
              { id: null, icon: '🔬', name: '반도체소재사', badge: 'FEOC 등재', color: 'danger' },
              { id: null, icon: '🧪', name: '화학소재사', badge: '정상', color: 'dim' },
              { id: null, icon: '🔩', name: '금속가공사', badge: '정상', color: 'dim' },
            ]},
            { label: 'Tier 2\n부품제조', nodes: [
              { id: 'pcb-maker', icon: '🖥️', name: 'PCB 기판사', badge: '간접영향', color: 'warning' },
              { id: 'chip-maker', icon: '💾', name: '칩 제조사', badge: 'FEOC 직접', color: 'danger' },
            ]},
            { label: 'Tier 1\n직접협력', nodes: [
              { id: 'a-module', icon: '🏭', name: 'A 모듈사', badge: '정상', color: 'dim' },
              { id: 'b-assembly', icon: '⚙️', name: 'B 조립사', badge: '노동위반', color: 'danger' },
            ]},
          ].map((tier, ti) => (
            <div key={ti}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '6px 0' }}>
                <div style={{ width: 64, fontSize: 10, color: 'var(--text2)', textAlign: 'right', paddingRight: 12, whiteSpace: 'pre-line', flexShrink: 0, lineHeight: 1.4 }}>{tier.label}</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
                  {tier.nodes.map((node, ni) => {
                    const style = {
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                      padding: '8px 10px', borderRadius: 8, minWidth: 70,
                      border: `1.5px solid ${node.color === 'danger' ? '#E24B4A' : node.color === 'warning' ? '#EF9F27' : 'var(--border)'}`,
                      background: node.color === 'danger' ? 'var(--danger-bg)' : node.color === 'warning' ? 'var(--warning-bg)' : 'var(--bg3)',
                      opacity: node.color === 'dim' ? 0.3 : 1,
                      cursor: node.id ? 'pointer' : 'default',
                      textDecoration: 'none', color: 'inherit',
                    }
                    const inner = (
                      <>
                        <span style={{ fontSize: 20 }}>{node.icon}</span>
                        <span style={{ fontSize: 10, textAlign: 'center', lineHeight: 1.3, fontWeight: node.color !== 'dim' ? 500 : 400, color: node.color === 'danger' ? 'var(--danger)' : node.color === 'warning' ? 'var(--warning)' : 'var(--text)' }}>{node.name}</span>
                        <span style={{ fontSize: 9, fontWeight: 500, padding: '1px 5px', borderRadius: 4, background: node.color === 'danger' ? 'var(--danger-bg)' : node.color === 'warning' ? 'var(--warning-bg)' : 'var(--bg)', color: node.color === 'danger' ? 'var(--danger)' : node.color === 'warning' ? 'var(--warning)' : 'var(--text2)' }}>{node.badge}</span>
                      </>
                    )
                    return node.id
                      ? <Link key={ni} href={`/suppliers/${node.id}`} style={style}>{inner}</Link>
                      : <div key={ni} style={style}>{inner}</div>
                  })}
                </div>
              </div>
              {ti < 3 && (
                <div style={{ paddingLeft: 76, height: 16, display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: 120, height: 1, background: 'var(--border2)', opacity: 0.5 }}></div>
                  <span style={{ fontSize: 10, color: 'var(--text3)', marginLeft: 4 }}>▼</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 지표 */}
        <div className="metrics">
          <div className="metric-card">
            <div className="metric-icon">🏭</div>
            <div className="metric-val">10</div>
            <div className="metric-lbl">전체 협력사</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">⚠️</div>
            <div className="metric-val" style={{ color: 'var(--danger)' }}>{riskCount}</div>
            <div className="metric-lbl">즉시 대응</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">📋</div>
            <div className="metric-val" style={{ color: 'var(--warning)' }}>{certAlert}</div>
            <div className="metric-lbl">인증 만료 임박</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">🌿</div>
            <div className="metric-val">{avgScore}</div>
            <div className="metric-lbl">평균 ESG</div>
          </div>
        </div>

        <div className="row2">
          {/* 리스크 이벤트 */}
          <div className="card">
            <div className="card-title">🔔 즉시 검토 필요</div>
            {recentRisks.map((r, i) => (
              <Link key={i} href={r.supplierId ? `/suppliers/${r.supplierId}` : '#'} className="risk-item">
                <div className="rdot" style={{ background: r.level === 'danger' ? 'var(--danger)' : r.level === 'warning' ? 'var(--warning)' : 'var(--info)' }}></div>
                <div>
                  <div className="risk-title">{r.title}</div>
                  <div className="risk-meta">
                    {r.date}
                    <span className={`badge badge-${r.level === 'danger' ? 'danger' : r.level === 'warning' ? 'warning' : 'info'}`}>{r.label}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* 협력사 현황 */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div className="card-title" style={{ margin: 0 }}>🏢 협력사 현황</div>
              <Link href="/suppliers" style={{ fontSize: 11, color: 'var(--info)' }}>전체 보기 →</Link>
            </div>
            {suppliers.map((s, i) => (
              <Link key={i} href={`/suppliers/${s.id}`} className="sup-row">
                <div className="sup-tier">Tier {s.tier}</div>
                <div className="sup-name">{s.name}</div>
                <div className="sbar-wrap">
                  <div className="sbar" style={{ width: `${s.score}%`, background: s.score < 60 ? 'var(--danger)' : s.score < 75 ? 'var(--warning)' : 'var(--success)' }}></div>
                </div>
                <div className="sscore" style={{ color: s.score < 60 ? 'var(--danger)' : s.score < 75 ? 'var(--warning)' : 'var(--success)' }}>{s.score}</div>
                <span className={`badge badge-${s.status === '위험' ? 'danger' : 'warning'}`}>{s.status}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* 규제 업데이트 */}
        <div className="card">
          <div className="card-title">📡 규제 업데이트 — AI 자동 감지</div>
          {regulations.map((r, i) => (
            <div key={i} className="risk-item" style={{ cursor: 'default' }}>
              <div className="rdot" style={{ background: r.level === 'danger' ? 'var(--danger)' : r.level === 'warning' ? 'var(--warning)' : 'var(--info)' }}></div>
              <div style={{ flex: 1 }}>
                <div className="risk-title">{r.name}</div>
                <div className="risk-meta">{r.date} · {r.detail}</div>
              </div>
              <span className={`badge badge-${r.level === 'danger' ? 'danger' : r.level === 'warning' ? 'warning' : 'info'}`}>{r.label}</span>
            </div>
          ))}
        </div>

      </div>
    </>
  )
}
