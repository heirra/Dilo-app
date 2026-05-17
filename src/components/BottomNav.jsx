import React from 'react'
import { Home, BarChart3, Mic, Star, MoreHorizontal } from 'lucide-react'

const s = {
  nav: {
    position: 'sticky',
    bottom: 0,
    left: 0,
    right: 0,
    background: '#fff',
    borderTop: '1px solid #E5E7EB',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: '8px 0 max(8px, env(safe-area-inset-bottom))',
    zIndex: 50,
  },
  item: (active) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 3,
    padding: '4px 12px',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    color: active ? '#064E3B' : '#9CA3AF',
    transition: 'color 0.15s',
    minWidth: 52,
  }),
  label: {
    fontSize: 10,
    fontWeight: 500,
  },
  centerBtn: {
    width: 52,
    height: 52,
    borderRadius: '50%',
    background: '#064E3B',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    boxShadow: '0 2px 10px rgba(6,78,59,0.3)',
    marginBottom: 4,
    transition: 'background 0.15s',
    flexShrink: 0,
  },
}

export default function BottomNav({ activeTab, onChangeTab }) {
  return (
    <nav style={s.nav}>
      <button style={s.item(activeTab === 'home')} onClick={() => onChangeTab('home')}>
        <Home size={22} strokeWidth={1.75} />
        <span style={s.label}>홈</span>
      </button>

      <button style={s.item(activeTab === 'history')} onClick={() => onChangeTab('history')}>
        <BarChart3 size={22} strokeWidth={1.75} />
        <span style={s.label}>연습 기록</span>
      </button>

      <button
        style={s.centerBtn}
        onClick={() => onChangeTab('home')}
        onMouseEnter={(e) => e.currentTarget.style.background = '#043D2E'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#064E3B'}
        aria-label="빠른 연습"
      >
        <Mic size={24} strokeWidth={2} color="#fff" />
      </button>

      <button style={s.item(activeTab === 'favorites')} onClick={() => onChangeTab('favorites')}>
        <Star size={22} strokeWidth={1.75} />
        <span style={s.label}>즐겨찾기</span>
      </button>

      <button style={s.item(activeTab === 'more')} onClick={() => onChangeTab('more')}>
        <MoreHorizontal size={22} strokeWidth={1.75} />
        <span style={s.label}>더보기</span>
      </button>
    </nav>
  )
}
