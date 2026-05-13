'use client'
import { useState } from 'react'
import Link from 'next/link'
import Topbar from '@/components/Topbar'
import { scenarios } from '@/lib/data'

const allNodeIds = ['uflpa','cbam','sched','user','reg','risk','data','orch','report','db-reg','db-map','db-risk','db-rep','dash','alert','doc','chat']

const nodeMap = {
  uflpa:   { icon: '🌐', name: 'UFLPA 크롤러',    role: 'CBP 사이트',    layer: 'input' },
  cbam:    { icon: '🇪🇺', name: 'CBAM 크롤러',     role: 'EU 고시',       layer: 'input' },
  sched:   { icon: '⏰', name: '스케줄러',         role: '매일 자동',     layer: 'input' },
  user:    { icon: '💬', name: '사용자 질의',      role: '자연어 입력',   layer: 'input' },
  reg:     { icon: '🔍', name: '규제 모니터링',    role: '1번 담당',      layer: 'agent' },
  risk:    { icon: '⚠️', name: '리스크 탐지',     role: '2번 담당',      layer: 'agent' },
  data:    { icon: '📥', name: '데이터 수집',      role: '3번 담당',      layer: 'agent' },
  orch:    { icon: '🧠', name: '오케스트레이터',   role: '4번 담당',      layer: 'agent' },
  report:  { icon: '📋', name: '보고서 생성',      role: '4번 담당',      layer: 'agent' },
  'db-reg':  { icon: '📜', name: 'REGULATION',    role: '규제 마스터',   layer: 'db' },
  'db-map':  { icon: '🗺️', name: 'REG_MAP',       role: '규제-소재 매핑', layer: 'db' },
  'db-risk': { icon: '🚨', name: 'RISK_EVENT',    role: '리스크 이력',   layer: 'db' },
  'db-rep':  { icon: '📁', name: 'REPORT',        role: '보고서',        layer: 'db' },
  dash:    { icon: '📊', name: '대시보드',         role: '리스크 시각화', layer: 'output' },
  alert:   { icon: '🔔', name: '알림 발송',        role: '이메일·슬랙',  layer: 'output' },
  doc:     { icon: '📄', name: 'ISSB 초안',       role: '자동 생성',     layer: 'output' },
  chat:    { icon: '💡', name: '챗 응답',          role: '자연어 출력',   layer: 'output' },
}

const layers = [
  { key: 'input', label: '외부 입력', nodes: ['uflpa','cbam','sched','user'] },
  { key: 'agent', label: '에이전트', nodes: ['reg','risk','data','orch','report'] },
  { key: 'db',    label: 'DB',       nodes: ['db-reg','db-map','db-risk','db-rep'] },
  { key: 'output',label: '출력',     nodes: ['dash','alert','doc','chat'] },
]

export default function AiSystemPage() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const sc = scenarios[scenarioIdx]
  const activeSet = new Set([
    ...(sc.nodes.input || []),
    ...(sc.nodes.agent || []),
    ...(sc.nodes.db || []),
    ...(sc.nodes.output || []),
  ])

  function getNodeStyle(id) {
    if (!activeSet.has(id)) return {
      background: 'var(--bg3)', border: '1.5px solid var(--border)', opacity: 0.25,
    }
    const layer = nodeMap[id]?.layer
    if (layer === 'input') return { background: '#FCEBEB', border: `1.5px solid ${sc.color}`, opacity: 1 }
    if (layer === 'agent') return { background: 'var(--purple-bg)', border: `1.5px solid ${sc.color}`, opacity: 1 }
    if (layer === 'db')    return { background: 'var(--teal-bg)',   border: `1.5px solid var(--teal)`, opacity: 1 }
    if (layer === 'output') return { background: 'var(--warning-bg)', border: `1.5px solid var(--warning)`, opacity: 1 }
    return {}
  }

  return (
    <>
      <Topbar />
      <div className="main">

        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>AI 에이전트 오케스트레이션</div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>시나리오를 선택하면 데이터 흐름과 에이전트 작동 순서를 확인할 수 있어요</div>
        </div>

        {/* 시나리오 탭 */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
          {scenarios.map((s, i) => (
            <button
              key={i}
              onClick={() => setScenarioIdx(i)}
              style={{
                fontSize: 12, padding: '7px 16px', borderRadius: 20,
                border: `1.5px solid ${scenarioIdx === i ? s.color : 'var(--border)'}`,
                background: scenarioIdx === i ? `${s.color}18` : 'var(--bg2)',
                color: scenarioIdx === i ? s.color : 'var(--text2)',
                fontWeight: scenarioIdx === i ? 600 : 400,
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >{s.label}</button>
          ))}
        </div>

        {/* 플로우 다이어그램 */}
        <div className="card">
          {layers.map((layer, li) => (
            <div key={li}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0' }}>
                <div style={{ width: 72, fontSize: 10, color: 'var(--text2)', textAlign: 'right', paddingRight: 12, flexShrink: 0 }}>{layer.label}</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
                  {layer.nodes.map(id => {
                    const n = nodeMap[id]
                    const ns = getNodeStyle(id)
                    const isActive = activeSet.has(id)
                    return (
                      <div key={id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '10px 12px', borderRadius: 10, minWidth: 80, transition: 'all 0.3s', position: 'relative', ...ns }}>
                        {isActive && (
                          <span style={{
                            position: 'absolute', top: -4, right: -4,
                            width: 8, height: 8, borderRadius: '50%',
                            background: sc.color,
                            animation: 'none',
                          }}></span>
                        )}
                        <span style={{ fontSize: 22 }}>{n.icon}</span>
                        <span style={{ fontSize: 10, fontWeight: 500, textAlign: 'center', lineHeight: 1.3, color: isActive ? 'var(--text)' : 'var(--text2)' }}>{n.name}</span>
                        <span style={{ fontSize: 9, color: 'var(--text2)', textAlign: 'center' }}>{n.role}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
              {li < layers.length - 1 && (
                <div style={{ paddingLeft: 84, height: 20, display: 'flex', alignItems: 'center' }}>
                  <div style={{ flex: 1, maxWidth: 200, height: 1.5, background: sc.color, opacity: 0.4, borderRadius: 1 }}></div>
                  <span style={{ fontSize: 11, color: sc.color, marginLeft: 4 }}>▼</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 시나리오 설명 */}
        <div className="card" style={{ background: 'var(--bg3)' }}>
          <div className="card-title" style={{ color: sc.color }}>
            {sc.title}
          </div>
          <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 14 }}>{sc.body}</p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {sc.steps.map((st, i) => (
              <span key={i} style={{
                fontSize: 11, padding: '4px 10px', borderRadius: 20,
                border: `0.5px solid ${i < sc.activeStep ? 'var(--success-border)' : i === sc.activeStep ? sc.color : 'var(--border)'}`,
                background: i < sc.activeStep ? 'var(--success-bg)' : i === sc.activeStep ? `${sc.color}18` : 'var(--bg2)',
                color: i < sc.activeStep ? 'var(--success)' : i === sc.activeStep ? sc.color : 'var(--text2)',
                fontWeight: i === sc.activeStep ? 600 : 400,
              }}>
                {i < sc.activeStep ? '✓ ' : i === sc.activeStep ? '▶ ' : ''}{st}
              </span>
            ))}
          </div>
        </div>

        {/* 범례 */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
          {[
            { color: 'var(--purple)', label: '활성 에이전트' },
            { color: 'var(--danger)', label: '리스크 탐지' },
            { color: 'var(--teal)', label: '데이터 처리' },
            { color: 'var(--warning)', label: '보고서·알림' },
            { color: 'var(--info)', label: '온디맨드' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text2)' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }}></div>
              {l.label}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link href="/" className="btn">← 대시보드로</Link>
        </div>

      </div>
    </>
  )
}
