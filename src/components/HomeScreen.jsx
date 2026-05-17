import React, { useState, useMemo } from 'react'
import {
  Search, X, Bookmark,
  Ear, MessageCircle, ReceiptText, Tag, Hand, CircleHelp,
  SearchX,
} from 'lucide-react'
import { expressions, CATEGORIES, QUICK_ACTIONS } from '../data/expressions'
import ExpressionCard from './ExpressionCard'

const s = {
  root: {
    flex: 1,
    overflowY: 'auto',
    background: '#fff',
  },
  topBar: {
    padding: '20px 20px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appName: {
    fontSize: 15,
    fontWeight: 800,
    color: '#064E3B',
    letterSpacing: '-0.3px',
  },
  bookmarkTopBtn: {
    background: 'none',
    border: 'none',
    color: '#9CA3AF',
    cursor: 'pointer',
    padding: 4,
    display: 'flex',
    alignItems: 'center',
    borderRadius: 6,
    transition: 'color 0.15s',
  },
  hero: {
    padding: '10px 20px 20px',
  },
  headline: {
    fontSize: 26,
    fontWeight: 800,
    color: '#111827',
    lineHeight: 1.25,
    letterSpacing: '-0.5px',
    marginBottom: 4,
  },
  subCopy: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 16,
  },
  searchWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIconWrap: {
    position: 'absolute',
    left: 14,
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#9CA3AF',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
  },
  searchInput: {
    width: '100%',
    border: '1.5px solid #E5E7EB',
    borderRadius: 12,
    padding: '13px 40px 13px 42px',
    fontSize: 15,
    color: '#111827',
    background: '#F8FAFC',
    outline: 'none',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  },
  clearBtn: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    background: '#E5E7EB',
    border: 'none',
    borderRadius: '50%',
    width: 22,
    height: 22,
    color: '#6B7280',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    padding: '0 20px 20px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#111827',
  },
  moreBtn: {
    fontSize: 13,
    color: '#064E3B',
    fontWeight: 500,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  quickGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: 8,
  },
  quickCard: {
    background: '#F8FAFC',
    border: '1px solid #E5E7EB',
    borderRadius: 10,
    padding: '16px 8px 13px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.15s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    color: '#6B7280',
  },
  quickLabel: {
    fontSize: 11,
    fontWeight: 500,
    color: '#111827',
    lineHeight: 1.3,
  },
  chipsWrap: {
    display: 'flex',
    gap: 8,
    overflowX: 'auto',
    paddingBottom: 4,
    scrollbarWidth: 'none',
  },
  chip: (active) => ({
    flexShrink: 0,
    padding: '7px 14px',
    borderRadius: 20,
    fontSize: 13,
    fontWeight: active ? 700 : 500,
    cursor: 'pointer',
    border: `1px solid ${active ? '#BFE264' : '#E5E7EB'}`,
    background: active ? '#064E3B' : '#F8FAFC',
    color: active ? '#fff' : '#374151',
    transition: 'all 0.15s',
    whiteSpace: 'nowrap',
  }),
  cardList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  divider: {
    height: 8,
    background: '#F1F5F9',
    margin: '0 0 20px',
  },
  noResults: {
    padding: '60px 20px',
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 15,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  showMoreBtn: {
    width: '100%',
    background: '#064E3B',
    color: '#fff',
    border: 'none',
    borderRadius: 12,
    padding: '14px',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 8,
    transition: 'background 0.15s',
  },
}

const QUICK_ICONS = [
  <Ear size={24} strokeWidth={1.75} />,
  <MessageCircle size={24} strokeWidth={1.75} />,
  <ReceiptText size={24} strokeWidth={1.75} />,
  <Tag size={24} strokeWidth={1.75} />,
  <Hand size={24} strokeWidth={1.75} />,
  <CircleHelp size={24} strokeWidth={1.75} />,
]

export default function HomeScreen({ favorites, onToggleFav, onPractice }) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('전체')
  const [showAllResults, setShowAllResults] = useState(false)
  const INITIAL_RESULTS = 4

  const isSearching = query.trim().length > 0

  const searchResults = useMemo(() => {
    if (!isSearching) return []
    const q = query.trim().toLowerCase()
    return expressions.filter((e) =>
      e.titleKo.toLowerCase().includes(q) ||
      e.meaningKo.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.context.toLowerCase().includes(q) ||
      e.sentenceEs.toLowerCase().includes(q) ||
      e.tags.some((t) => t.toLowerCase().includes(q))
    )
  }, [query, isSearching])

  const filteredExpressions = useMemo(() => {
    if (activeCategory === '전체') return expressions
    return expressions.filter((e) => e.category === activeCategory)
  }, [activeCategory])

  const visibleResults = showAllResults ? searchResults : searchResults.slice(0, INITIAL_RESULTS)

  const handleQuickAction = (id) => {
    const expr = expressions.find((e) => e.id === id)
    if (expr) onPractice([expr])
  }

  return (
    <div style={s.root}>
      {/* Top bar */}
      <div style={s.topBar}>
        <span style={s.appName}>Dilo</span>
        <button
          style={s.bookmarkTopBtn}
          aria-label="즐겨찾기"
          onMouseEnter={(e) => e.currentTarget.style.color = '#064E3B'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#9CA3AF'}
        >
          <Bookmark size={20} strokeWidth={1.75} />
        </button>
      </div>

      {/* Hero */}
      <div style={s.hero}>
        <div style={s.headline}>지금 어떤 말을{'\n'}하고 싶나요?</div>
        <div style={s.subCopy}>말이 막힐 때, 바로 꺼내 쓰는 스페인어</div>

        {/* Search */}
        <div style={s.searchWrap}>
          <span style={s.searchIconWrap}>
            <Search size={17} strokeWidth={2} />
          </span>
          <input
            type="text"
            style={s.searchInput}
            placeholder="계산서, 천천히 말해줘, 괜찮아요…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowAllResults(false) }}
            onFocus={(e) => {
              e.target.style.borderColor = '#064E3B'
              e.target.style.boxShadow = '0 0 0 3px rgba(6,78,59,0.1)'
              e.target.style.background = '#fff'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#E5E7EB'
              e.target.style.boxShadow = 'none'
              e.target.style.background = '#F8FAFC'
            }}
          />
          {query && (
            <button style={s.clearBtn} onClick={() => setQuery('')} aria-label="검색 지우기">
              <X size={12} strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>

      {/* Search Results */}
      {isSearching ? (
        <div style={s.section}>
          <div style={{ ...s.sectionHeader, marginBottom: 16 }}>
            <span style={s.sectionTitle}>결과 {searchResults.length}개</span>
            <button style={s.moreBtn} onClick={() => setQuery('')}>← 뒤로</button>
          </div>

          {searchResults.length === 0 ? (
            <div style={s.noResults}>
              <SearchX size={36} strokeWidth={1.5} color="#D1D5DB" />
              <div style={{ color: '#374151', fontWeight: 500 }}>"{query}"에 대한 결과가 없어요</div>
              <div style={{ fontSize: 13 }}>다른 키워드로 검색해보세요</div>
            </div>
          ) : (
            <>
              <div style={s.cardList}>
                {visibleResults.map((expr) => (
                  <ExpressionCard
                    key={expr.id}
                    expr={expr}
                    isFavorite={favorites.includes(expr.id)}
                    onToggleFav={onToggleFav}
                    onPractice={(e) => onPractice([e])}
                    showArrow
                  />
                ))}
              </div>
              {!showAllResults && searchResults.length > INITIAL_RESULTS && (
                <button
                  style={s.showMoreBtn}
                  onClick={() => setShowAllResults(true)}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#043D2E'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#064E3B'}
                >
                  더 많은 결과 보기 ({searchResults.length - INITIAL_RESULTS}개 더)
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        <>
          {/* Quick Actions */}
          <div style={s.section}>
            <div style={s.sectionHeader}>
              <span style={s.sectionTitle}>바로 써먹는 표현</span>
              <button style={s.moreBtn}>더보기 →</button>
            </div>
            <div style={s.quickGrid}>
              {QUICK_ACTIONS.map((qa, i) => (
                <button
                  key={qa.id}
                  style={s.quickCard}
                  onClick={() => handleQuickAction(qa.id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#ECFCCB'
                    e.currentTarget.style.borderColor = '#BFE264'
                    e.currentTarget.style.color = '#064E3B'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#F8FAFC'
                    e.currentTarget.style.borderColor = '#E5E7EB'
                    e.currentTarget.style.color = '#6B7280'
                  }}
                >
                  {QUICK_ICONS[i]}
                  <span style={s.quickLabel}>{qa.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={s.divider} />

          {/* Category chips */}
          <div style={{ padding: '0 20px 16px' }}>
            <div style={s.sectionHeader}>
              <span style={s.sectionTitle}>말하기 목적</span>
              <button style={s.moreBtn}>전체 보기 →</button>
            </div>
            <div style={s.chipsWrap}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  style={s.chip(activeCategory === cat)}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Recommended cards */}
          <div style={s.section}>
            <div style={{ marginBottom: 12, fontSize: 15, fontWeight: 700, color: '#111827' }}>
              추천 표현
            </div>
            <div style={s.cardList}>
              {filteredExpressions.map((expr) => (
                <ExpressionCard
                  key={expr.id}
                  expr={expr}
                  isFavorite={favorites.includes(expr.id)}
                  onToggleFav={onToggleFav}
                  onPractice={(e) => onPractice([e])}
                />
              ))}
            </div>
          </div>

          <div style={{ height: 20 }} />
        </>
      )}
    </div>
  )
}
