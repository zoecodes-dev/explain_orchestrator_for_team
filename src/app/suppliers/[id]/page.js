import Link from 'next/link'
import { notFound } from 'next/navigation'
import Topbar from '@/components/Topbar'
import { suppliers } from '@/lib/data'

export async function generateStaticParams() {
  return suppliers.map(s => ({ id: s.id }))
}

export default function SupplierDetail({ params }) {
  const s = suppliers.find(x => x.id === params.id)
  if (!s) notFound()

  const scoreColor = s.score < 60 ? 'var(--danger)' : s.score < 75 ? 'var(--warning)' : 'var(--success)'
  const avatarBg = s.score < 60 ? 'var(--danger-bg)' : s.score < 75 ? 'var(--warning-bg)' : 'var(--success-bg)'
  const totalScope = s.scope.s1 + s.scope.s2 + s.scope.s3

  return (
    <>
      <Topbar />
      <div className="breadcrumb">
        <Link href="/">대시보드</Link>
        <span className="breadcrumb-sep">›</span>
        <Link href="/suppliers">협력사</Link>
        <span className="breadcrumb-sep">›</span>
        <span>{s.name}</span>
      </div>

      <div className="main">

        {/* 히어로 */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 10, background: avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{s.name}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, border: '0.5px solid var(--border)', color: 'var(--text2)', background: 'var(--bg3)' }}>{s.country}</span>
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, border: '0.5px solid var(--border)', color: 'var(--text2)', background: 'var(--bg3)' }}>Tier {s.tier}</span>
                <span className={`badge badge-${s.status === '위험' ? 'danger' : 'warning'}`}>{s.status}</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: scoreColor }}>{s.score}</div>
            <div style={{ fontSize: 11, color: 'var(--text2)' }}>ESG 점수</div>
          </div>
        </div>

        <div className="row3">
          {/* 기본 정보 */}
          <div className="card">
            <div className="card-title">ℹ️ 기본 정보</div>
            <div className="kv"><span className="kk">직원 수</span><span className="kvv">{s.employees}명</span></div>
            <div className="kv"><span className="kk">계약 시작</span><span className="kvv">{s.contractStart}</span></div>
            <div className="kv"><span className="kk">연간 거래</span><span className="kvv">{s.annualValue}</span></div>
            <div className="kv"><span className="kk">FEOC 상태</span><span className="kvv" style={{ color: s.feoc.includes('⚠') ? 'var(--danger)' : 'var(--success)' }}>{s.feoc}</span></div>
            <div className="kv"><span className="kk">UFLPA</span><span className="kvv">{s.uflpa}</span></div>
          </div>

          {/* 인증 현황 */}
          <div className="card">
            <div className="card-title">📋 인증 현황</div>
            {s.certList.map((c, i) => (
              <div key={i} className="cert-row">
                <span className="cname">{c.name}</span>
                <span className="cdate">{c.expiry}</span>
                <span className={`badge badge-${c.status === 'danger' ? 'danger' : c.status === 'warning' ? 'warning' : c.status === 'success' ? 'success' : 'gray'}`}>{c.label}</span>
              </div>
            ))}
          </div>

          {/* 노동 데이터 */}
          <div className="card">
            <div className="card-title">👥 노동 데이터</div>
            <div className="bar-r">
              <span className="blbl">주 평균</span>
              <div className="btrack"><div className="bfill" style={{ width: `${Math.min(s.labor.weeklyHours / 70 * 100, 100)}%`, background: s.labor.weeklyHours > 52 ? 'var(--danger)' : 'var(--success)' }}></div></div>
              <span className="bval" style={{ color: s.labor.weeklyHours > 52 ? 'var(--danger)' : 'var(--text)' }}>{s.labor.weeklyHours}h</span>
            </div>
            <div className="bar-r">
              <span className="blbl">초과근무</span>
              <div className="btrack"><div className="bfill" style={{ width: `${Math.min(s.labor.overtime / 20 * 100, 100)}%`, background: s.labor.overtime > 12 ? 'var(--danger)' : 'var(--warning)' }}></div></div>
              <span className="bval" style={{ color: s.labor.overtime > 12 ? 'var(--danger)' : 'var(--text)' }}>{s.labor.overtime}h</span>
            </div>
            <div className="bar-r">
              <span className="blbl">외국인</span>
              <div className="btrack"><div className="bfill" style={{ width: `${s.labor.foreignRatio}%`, background: 'var(--warning)' }}></div></div>
              <span className="bval">{s.labor.foreignRatio}%</span>
            </div>
            <div className="bar-r">
              <span className="blbl">산재</span>
              <div className="btrack"><div className="bfill" style={{ width: `${s.labor.accident * 20}%`, background: s.labor.accident > 2 ? 'var(--warning)' : 'var(--success)' }}></div></div>
              <span className="bval">{s.labor.accident}건</span>
            </div>
            {s.labor.weeklyHours > 52 && <div style={{ marginTop: 8 }}><span className="badge badge-danger">RBA 기준 초과</span></div>}
          </div>
        </div>

        <div className="row2">
          {/* 환경 데이터 */}
          <div className="card">
            <div className="card-title">🌿 Scope 배출량 (2025 Q1)</div>
            <div className="scope-r">
              <span className="slbl">Scope 1</span>
              <div className="strack"><div className="sfill" style={{ width: `${s.scope.s1 / totalScope * 100}%`, background: 'var(--danger)' }}></div></div>
              <span className="sval">{s.scope.s1} tCO₂eq</span>
            </div>
            <div className="scope-r">
              <span className="slbl">Scope 2</span>
              <div className="strack"><div className="sfill" style={{ width: `${s.scope.s2 / totalScope * 100}%`, background: 'var(--warning)' }}></div></div>
              <span className="sval">{s.scope.s2} tCO₂eq</span>
            </div>
            <div className="scope-r">
              <span className="slbl">Scope 3</span>
              <div className="strack"><div className="sfill" style={{ width: `${s.scope.s3 / totalScope * 100}%`, background: 'var(--info)' }}></div></div>
              <span className="sval">{s.scope.s3} tCO₂eq</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <span className="badge badge-gray">데이터 품질: {s.dataQuality}</span>
            </div>
          </div>

          {/* 리스크 이력 */}
          <div className="card">
            <div className="card-title">⚠️ 리스크 이력</div>
            {s.risks.length === 0
              ? <div style={{ fontSize: 13, color: 'var(--text2)', padding: '8px 0' }}>현재 등록된 리스크 이벤트가 없습니다.</div>
              : s.risks.map((r, i) => (
                <div key={i} className="risk-item" style={{ cursor: 'default' }}>
                  <div className="rdot" style={{ background: r.level === 'danger' ? 'var(--danger)' : r.level === 'warning' ? 'var(--warning)' : 'var(--info)' }}></div>
                  <div>
                    <div className="risk-title">{r.title}</div>
                    <div className="risk-meta">{r.date} <span className={`badge badge-${r.level === 'danger' ? 'danger' : r.level === 'warning' ? 'warning' : 'info'}`}>{r.label}</span></div>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

        {/* 액션 버튼 */}
        <div className="action-row">
          <Link href="/ai-system" className="btn btn-primary">🤖 AI 에이전트 흐름 보기</Link>
          <button className="btn">📄 ISSB 공시 초안 생성</button>
          <button className="btn">✉️ 시정 요청 발송</button>
          <Link href="/" className="btn">← 대시보드로</Link>
        </div>

      </div>
    </>
  )
}
