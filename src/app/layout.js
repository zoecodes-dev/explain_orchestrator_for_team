import './globals.css'

export const metadata = {
  title: 'ESG 공급망 관리 시스템',
  description: 'AI 에이전트 기반 ESG 공급망 리스크 모니터링 포트폴리오',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
