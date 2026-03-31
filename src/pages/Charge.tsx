import { useState } from 'react'
import type { PaymentRecord } from '../hooks/usePaymentHistory'

const CHARGE_OPTIONS = [
  { amount: 1000, points: 1000 },
  { amount: 3000, points: 3000 },
  { amount: 5000, points: 5000 },
  { amount: 10000, points: 10000 },
  { amount: 30000, points: 30000 },
  { amount: 50000, points: 50000 },
]

// TODO: 실제 토스/카카오페이 송금 링크로 교체
const TOSS_LINK = 'https://toss.me/YOUR_TOSS_ID'
const KAKAO_LINK = 'https://qr.kakaopay.com/YOUR_KAKAO_LINK'

interface ChargeProps {
  onNavigate: (page: string) => void
  onCharge: (record: Omit<PaymentRecord, 'id' | 'createdAt'>) => void
  onAddPoints: (amount: number) => void
}

export default function Charge({ onNavigate, onCharge, onAddPoints }: ChargeProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [step, setStep] = useState<'select' | 'pay' | 'done'>('select')
  const [method, setMethod] = useState<'toss' | 'kakao'>('toss')

  const selectedOption = CHARGE_OPTIONS.find((o) => o.amount === selected)

  function handlePayment() {
    if (!selectedOption) return

    const link = method === 'toss'
      ? `${TOSS_LINK}/${selectedOption.amount}`
      : KAKAO_LINK

    window.open(link, '_blank')

    onCharge({
      amount: selectedOption.amount,
      points: selectedOption.points,
      method,
      status: 'pending',
    })

    // 데모: 바로 포인트 추가 (실제로는 관리자 확인 후 추가해야 함)
    onAddPoints(selectedOption.points)
    setStep('done')
  }

  return (
    <div className="page">
      <div className="page-header">
        <button className="back-btn" onClick={() => onNavigate('home')}>
          ← 뒤로
        </button>
        <h2>포인트 충전</h2>
      </div>

      {step === 'select' && (
        <>
          <p className="section-title">충전할 금액을 선택하세요</p>
          <div className="charge-grid">
            {CHARGE_OPTIONS.map((opt) => (
              <button
                key={opt.amount}
                className={`charge-option ${selected === opt.amount ? 'selected' : ''}`}
                onClick={() => setSelected(opt.amount)}
              >
                <span className="charge-amount">{opt.amount.toLocaleString()}원</span>
                <span className="charge-points">{opt.points.toLocaleString()} P</span>
              </button>
            ))}
          </div>

          {selected && (
            <div className="payment-methods">
              <p className="section-title">결제 수단</p>
              <div className="method-grid">
                <button
                  className={`method-btn ${method === 'toss' ? 'selected' : ''}`}
                  onClick={() => setMethod('toss')}
                >
                  🔵 토스 송금
                </button>
                <button
                  className={`method-btn ${method === 'kakao' ? 'selected' : ''}`}
                  onClick={() => setMethod('kakao')}
                >
                  🟡 카카오페이
                </button>
              </div>
              <button className="pay-btn" onClick={() => setStep('pay')}>
                {selected.toLocaleString()}원 충전하기
              </button>
            </div>
          )}
        </>
      )}

      {step === 'pay' && selectedOption && (
        <div className="confirm-box">
          <h3>결제 확인</h3>
          <div className="confirm-detail">
            <p>금액: <strong>{selectedOption.amount.toLocaleString()}원</strong></p>
            <p>포인트: <strong>{selectedOption.points.toLocaleString()} P</strong></p>
            <p>결제수단: <strong>{method === 'toss' ? '토스 송금' : '카카오페이'}</strong></p>
          </div>
          <p className="confirm-notice">
            아래 버튼을 누르면 {method === 'toss' ? '토스' : '카카오페이'} 송금 페이지로 이동합니다.
            송금 완료 후 포인트가 충전됩니다.
          </p>
          <button className="pay-btn" onClick={handlePayment}>
            송금하러 가기
          </button>
          <button className="cancel-btn" onClick={() => setStep('select')}>
            취소
          </button>
        </div>
      )}

      {step === 'done' && (
        <div className="done-box">
          <span className="done-icon">✅</span>
          <h3>충전 요청 완료!</h3>
          <p>{selectedOption?.points.toLocaleString()} P가 충전되었습니다.</p>
          <button className="pay-btn" onClick={() => onNavigate('home')}>
            홈으로
          </button>
        </div>
      )}
    </div>
  )
}
