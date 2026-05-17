import React from 'react'
import { Bookmark } from 'lucide-react'
import { expressions } from '../data/expressions'
import ExpressionCard from './ExpressionCard'

const s = {
  root: {
    flex: 1,
    overflowY: 'auto',
    background: '#fff',
  },
  header: {
    padding: '20px 20px 16px',
    borderBottom: '1px solid #E5E7EB',
  },
  title: {
    fontSize: 22,
    fontWeight: 800,
    color: '#111827',
    letterSpacing: '-0.4px',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  content: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  empty: {
    padding: '60px 20px',
    textAlign: 'center',
    color: '#9CA3AF',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
  },
  emptyText: {
    fontSize: 15,
    color: '#374151',
    fontWeight: 500,
  },
  emptyHint: {
    fontSize: 13,
    color: '#9CA3AF',
  },
}

export default function FavoritesScreen({ favorites, onToggleFav, onPractice }) {
  const favExprs = expressions.filter((e) => favorites.includes(e.id))

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.title}>즐겨찾기</div>
        <div style={s.subtitle}>
          {favExprs.length > 0 ? `${favExprs.length}개의 표현` : '저장된 표현이 없어요'}
        </div>
      </div>

      {favExprs.length === 0 ? (
        <div style={s.empty}>
          <Bookmark size={40} strokeWidth={1.25} color="#D1D5DB" />
          <div style={s.emptyText}>즐겨찾기가 비어 있어요</div>
          <div style={s.emptyHint}>표현 카드의 북마크를 눌러 저장하세요</div>
        </div>
      ) : (
        <>
          <div style={s.content}>
            {favExprs.map((expr) => (
              <ExpressionCard
                key={expr.id}
                expr={expr}
                isFavorite
                onToggleFav={onToggleFav}
                onPractice={(e) => onPractice([e])}
              />
            ))}
          </div>
          {favExprs.length > 1 && (
            <div style={{ padding: '0 20px 20px' }}>
              <button
                style={{
                  width: '100%',
                  background: '#064E3B',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 12,
                  padding: '14px',
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onClick={() => onPractice(favExprs)}
                onMouseEnter={(e) => e.currentTarget.style.background = '#043D2E'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#064E3B'}
              >
                즐겨찾기 전체 연습하기 ({favExprs.length}개)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
