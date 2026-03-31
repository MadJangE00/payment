import { useState } from 'react'
import { usePoints } from './hooks/usePoints'
import { usePaymentHistory } from './hooks/usePaymentHistory'
import Home from './pages/Home'
import Charge from './pages/Charge'
import History from './pages/History'
import './App.css'

export default function App() {
  const [page, setPage] = useState('home')
  const { points, addPoints } = usePoints()
  const { history, addRecord } = usePaymentHistory()

  return (
    <div className="app">
      <header className="app-header">
        <h1 onClick={() => setPage('home')}>포인트 충전소</h1>
      </header>

      <main className="app-main">
        {page === 'home' && (
          <Home points={points} onNavigate={setPage} />
        )}
        {page === 'charge' && (
          <Charge
            onNavigate={setPage}
            onCharge={addRecord}
            onAddPoints={addPoints}
          />
        )}
        {page === 'history' && (
          <History history={history} onNavigate={setPage} />
        )}
      </main>
    </div>
  )
}
