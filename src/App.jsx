import React, { useState } from 'react'
import { BarChart3, Settings } from 'lucide-react'
import HomeScreen from './components/HomeScreen'
import FavoritesScreen from './components/FavoritesScreen'
import PracticeScreen from './components/PracticeScreen'
import PlaceholderScreen from './components/PlaceholderScreen'
import BottomNav from './components/BottomNav'
import { useFavorites, useRecentPracticed } from './hooks/useStorage'

const s = {
  shell: {
    width: '100%',
    maxWidth: 430,
    minHeight: '100vh',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    boxShadow: '0 0 40px rgba(0,0,0,0.08)',
  },
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [practiceSession, setPracticeSession] = useState(null)
  const { favorites, toggle: toggleFav } = useFavorites()
  const { addRecent } = useRecentPracticed()

  const handlePractice = (exprs) => {
    exprs.forEach((e) => addRecent(e.id))
    setPracticeSession(exprs)
  }

  return (
    <div style={s.shell}>
      {practiceSession ? (
        <PracticeScreen
          session={practiceSession}
          onClose={() => setPracticeSession(null)}
          isFavorite={(id) => favorites.includes(id)}
          onToggleFav={toggleFav}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
              favorites={favorites}
              onToggleFav={toggleFav}
              onPractice={handlePractice}
            />
          )}
          {activeTab === 'history' && (
            <PlaceholderScreen
              icon={<BarChart3 size={28} strokeWidth={1.5} color="#9CA3AF" />}
              title="연습 기록"
              desc={'연습한 표현이 여기에 기록돼요.\n아직 연습 기록이 없어요.'}
            />
          )}
          {activeTab === 'favorites' && (
            <FavoritesScreen
              favorites={favorites}
              onToggleFav={toggleFav}
              onPractice={handlePractice}
            />
          )}
          {activeTab === 'more' && (
            <PlaceholderScreen
              icon={<Settings size={28} strokeWidth={1.5} color="#9CA3AF" />}
              title="더보기"
              desc={'앱 설정 및 추가 기능이\n여기에 들어올 예정이에요.'}
            />
          )}
          <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
        </>
      )}
    </div>
  )
}
