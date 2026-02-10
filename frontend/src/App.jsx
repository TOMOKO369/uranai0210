import { useState, useEffect } from 'react'
import RankingList from './components/RankingList'
import PraiseSection from './components/PraiseSection'

function App() {
  const [fortuneData, setFortuneData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchFortune = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/fortune')
        if (!res.ok) throw new Error('Failed to fetch fortune')
        const data = await res.json()
        setFortuneData(data)
      } catch (err) {
        console.error(err)
        setError('運勢データの取得に失敗しました。バックエンドが起動しているか確認してください。')
      } finally {
        setLoading(false)
      }
    }

    fetchFortune()
  }, [])

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#1a1c2e] to-black text-white p-4 sm:p-8">
      <div className="max-w-3xl mx-auto space-y-12">

        {/* Header */}
        <header className="text-center space-y-4 pt-8">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 drop-shadow-lg tracking-tight">
            Daily Cosmos
          </h1>
          <p className="text-slate-400 font-light text-lg tracking-wide uppercase">
            {fortuneData?.date ? new Date(fortuneData.date).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }) : 'Loading...'}
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-12">
          {/* Ranking Section */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b border-white/10 pb-2">
              <span className="text-yellow-400">✨</span>
              今日の星座ランキング
            </h2>

            {loading ? (
              <div className="flex justify-center p-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
              </div>
            ) : error ? (
              <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg">
                {error}
              </div>
            ) : (
              <RankingList rankings={fortuneData?.rankings} />
            )}
          </section>

          {/* Praise Section */}
          <section>
            <PraiseSection />
          </section>
        </main>

        {/* Footer */}
        <footer className="text-center text-slate-500 text-sm pb-8 border-t border-white/5 pt-8">
          <p>© 2024 Daily Cosmos Fortune. The stars are always watching over you.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
