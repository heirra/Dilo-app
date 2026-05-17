import React from 'react'
import { Bookmark, ChevronRight } from 'lucide-react'

const s = {
  card: {
    background: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: 12,
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  meta: {
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap',
  },
  categoryChip: {
    fontSize: 11,
    fontWeight: 600,
    color: '#2F5D1A',
    background: '#ECFCCB',
    border: '1px solid #BFE264',
    borderRadius: 20,
    padding: '2px 8px',
  },
  contextChip: {
    fontSize: 11,
    color: '#6B7280',
    background: '#F1F5F9',
    borderRadius: 20,
    padding: '2px 8px',
  },
  bookmarkBtn: {
    background: 'none',
    border: 'none',
    padding: 4,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    transition: 'color 0.15s',
  },
  titleKo: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: 400,
    marginTop: 2,
  },
  sentenceEs: {
    fontSize: 20,
    fontWeight: 700,
    color: '#111827',
    lineHeight: 1.3,
    letterSpacing: '-0.3px',
  },
  meaningKo: {
    fontSize: 13,
    color: '#6B7280',
  },
  bottomRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  practiceBtn: {
    background: '#064E3B',
    color: '#fff',
    border: 'none',
    borderRadius: 9,
    padding: '7px 16px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
  arrowBtn: {
    background: '#F1F5F9',
    color: '#064E3B',
    border: '1px solid #E5E7EB',
    borderRadius: 9,
    padding: '7px 14px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    transition: 'background 0.15s',
  },
}

export default function ExpressionCard({ expr, isFavorite, onToggleFav, onPractice, showArrow }) {
  return (
    <div style={s.card}>
      <div style={s.topRow}>
        <div style={s.meta}>
          <span style={s.categoryChip}>{expr.category}</span>
          <span style={s.contextChip}>{expr.context}</span>
        </div>
        <button
          style={{ ...s.bookmarkBtn, color: isFavorite ? '#064E3B' : '#D1D5DB' }}
          onClick={(e) => { e.stopPropagation(); onToggleFav(expr.id) }}
          aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        >
          <Bookmark
            size={18}
            strokeWidth={1.75}
            fill={isFavorite ? '#064E3B' : 'none'}
          />
        </button>
      </div>

      <div style={s.titleKo}>{expr.titleKo}</div>
      <div style={s.sentenceEs}>{expr.sentenceEs}</div>
      <div style={s.meaningKo}>{expr.meaningKo}</div>

      <div style={s.bottomRow}>
        {showArrow ? (
          <button
            style={s.arrowBtn}
            onClick={() => onPractice(expr)}
            onMouseEnter={(e) => e.currentTarget.style.background = '#E5E7EB'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#F1F5F9'}
          >
            <span>자세히 보기</span>
            <ChevronRight size={14} strokeWidth={2} />
          </button>
        ) : (
          <button
            style={s.practiceBtn}
            onClick={() => onPractice(expr)}
            onMouseEnter={(e) => e.currentTarget.style.background = '#043D2E'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#064E3B'}
          >
            3분 연습
          </button>
        )}
      </div>
    </div>
  )
}
