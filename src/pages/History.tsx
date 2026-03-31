import type { PaymentRecord } from '../hooks/usePaymentHistory'

interface HistoryProps {
  history: PaymentRecord[]
  onNavigate: (page: string) => void
}

export default function History({ history, onNavigate }: HistoryProps) {
  return (
    <div className="page">
      <div className="page-header">
        <button className="back-btn" onClick={() => onNavigate('home')}>
          ← 뒤로
        </button>
        <h2>충전 내역</h2>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <p>충전 내역이 없습니다.</p>
          <button className="pay-btn" onClick={() => onNavigate('charge')}>
            충전하러 가기
          </button>
        </div>
      ) : (
        <ul className="history-list">
          {history.map((record) => (
            <li key={record.id} className="history-item">
              <div className="history-info">
                <span className="history-method">
                  {record.method === 'toss' ? '🔵 토스' : '🟡 카카오'}
                </span>
                <span className="history-date">
                  {new Date(record.createdAt).toLocaleDateString('ko-KR')}
                </span>
              </div>
              <div className="history-detail">
                <span className="history-amount">{record.amount.toLocaleString()}원</span>
                <span className="history-points">+{record.points.toLocaleString()} P</span>
              </div>
              <span className={`history-status ${record.status}`}>
                {record.status === 'confirmed' ? '확인됨' : '대기중'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
