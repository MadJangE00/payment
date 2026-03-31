interface HomeProps {
  points: number
  onNavigate: (page: string) => void
}

export default function Home({ points, onNavigate }: HomeProps) {
  return (
    <div className="page">
      <div className="balance-card">
        <p className="balance-label">내 포인트</p>
        <p className="balance-amount">{points.toLocaleString()} P</p>
      </div>

      <div className="menu-grid">
        <button className="menu-item" onClick={() => onNavigate('charge')}>
          <span className="menu-icon">💰</span>
          <span>포인트 충전</span>
        </button>
        <button className="menu-item" onClick={() => onNavigate('history')}>
          <span className="menu-icon">📋</span>
          <span>충전 내역</span>
        </button>
      </div>
    </div>
  )
}
