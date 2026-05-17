import React, { useState } from 'react'
import { X, Bookmark, Volume2, Mic, ChevronRight, Check } from 'lucide-react'

const s = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: '#fff',
    zIndex: 100,
    display: 'flex',
    flexDirection: 'column',
    maxWidth: 430,
    margin: '0 auto',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px 8px',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#6B7280',
    cursor: 'pointer',
    padding: 4,
    display: 'flex',
    alignItems: 'center',
    borderRadius: 6,
  },
  progressWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    margin: '0 12px',
  },
  progressBar: {
    flex: 1,
    height: 5,
    background: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: (pct) => ({
    height: '100%',
    width: `${pct}%`,
    background: '#064E3B',
    borderRadius: 4,
    transition: 'width 0.3s',
  }),
  progressLabel: {
    fontSize: 13,
    color: '#6B7280',
    whiteSpace: 'nowrap',
    minWidth: 32,
  },
  bookmarkBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
    display: 'flex',
    alignItems: 'center',
    borderRadius: 6,
  },
  body: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px 24px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
  },
  meta: {
    display: 'flex',
    gap: 6,
    marginBottom: 10,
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
  titleKo: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 6,
    fontWeight: 500,
  },
  sentenceEs: {
    fontSize: 32,
    fontWeight: 800,
    color: '#111827',
    lineHeight: 1.2,
    letterSpacing: '-0.5px',
    marginBottom: 10,
  },
  pronunciation: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  speakerBtn: {
    alignSelf: 'flex-start',
    background: '#F1F5F9',
    border: '1px solid #E5E7EB',
    borderRadius: 9,
    padding: '8px 14px',
    cursor: 'pointer',
    marginBottom: 20,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: '#064E3B',
    transition: 'background 0.15s',
  },
  speakerLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: '#064E3B',
  },
  meaningBox: {
    background: '#F8FAFC',
    border: '1px solid #E5E7EB',
    borderRadius: 10,
    padding: '14px 16px',
    marginBottom: 28,
  },
  meaningLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 4,
  },
  meaningText: {
    fontSize: 15,
    color: '#374151',
    fontWeight: 500,
  },
  micArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 24,
  },
  micBtn: (active) => ({
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: active ? '#043D2E' : '#064E3B',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    boxShadow: active
      ? '0 0 0 12px rgba(6,78,59,0.15)'
      : '0 2px 12px rgba(6,78,59,0.25)',
    transition: 'all 0.2s',
  }),
  micHint: {
    fontSize: 13,
    color: '#6B7280',
  },
  feedback: {
    background: '#ECFCCB',
    border: '1px solid #BFE264',
    borderRadius: 10,
    padding: '10px 16px',
    fontSize: 13,
    color: '#2F5D1A',
    fontWeight: 500,
    textAlign: 'center',
  },
  footer: {
    padding: '12px 20px 20px',
    borderTop: '1px solid #E5E7EB',
    background: '#fff',
  },
  nextBtn: {
    width: '100%',
    background: '#F1F5F9',
    border: '1px solid #E5E7EB',
    borderRadius: 12,
    padding: '14px 20px',
    fontSize: 15,
    fontWeight: 600,
    color: '#111827',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'background 0.15s',
  },
}

export default function PracticeScreen({ session, onClose, isFavorite, onToggleFav }) {
  const [index, setIndex] = useState(0)
  const [micActive, setMicActive] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const total = session.length
  const expr = session[index]
  const favored = isFavorite(expr.id)

  const handleMic = () => {
    if (micActive) {
      setMicActive(false)
      setFeedback('좋아요! 한 번 더 따라 말해보세요.')
    } else {
      setMicActive(true)
      setFeedback(null)
    }
  }

  const handleNext = () => {
    setMicActive(false)
    setFeedback(null)
    if (index + 1 < total) {
      setIndex(index + 1)
    } else {
      onClose()
    }
  }

  const pct = ((index + 1) / total) * 100

  return (
    <div style={s.overlay}>
      <div style={s.header}>
        <button style={s.closeBtn} onClick={onClose} aria-label="닫기">
          <X size={22} strokeWidth={2} />
        </button>
        <div style={s.progressWrap}>
          <div style={s.progressBar}>
            <div style={s.progressFill(pct)} />
          </div>
          <span style={s.progressLabel}>{index + 1}/{total}</span>
        </div>
        <button
          style={{ ...s.bookmarkBtn, color: favored ? '#064E3B' : '#D1D5DB' }}
          onClick={() => onToggleFav(expr.id)}
          aria-label="즐겨찾기"
        >
          <Bookmark size={22} strokeWidth={1.75} fill={favored ? '#064E3B' : 'none'} />
        </button>
      </div>

      <div style={s.body}>
        <div style={s.meta}>
          <span style={s.categoryChip}>{expr.category}</span>
          <span style={s.contextChip}>{expr.context}</span>
        </div>

        <div style={s.titleKo}>{expr.titleKo}</div>
        <div style={s.sentenceEs}>{expr.sentenceEs}</div>
        <div style={s.pronunciation}>[ {expr.pronunciationKo} ]</div>

        <button
          style={s.speakerBtn}
          aria-label="발음 듣기"
          onMouseEnter={(e) => e.currentTarget.style.background = '#E5E7EB'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#F1F5F9'}
        >
          <Volume2 size={18} strokeWidth={1.75} color="#064E3B" />
          <span style={s.speakerLabel}>발음 듣기</span>
        </button>

        <div style={s.meaningBox}>
          <div style={s.meaningLabel}>의미</div>
          <div style={s.meaningText}>{expr.meaningKo}</div>
        </div>

        <div style={s.micArea}>
          <button
            style={s.micBtn(micActive)}
            onClick={handleMic}
            aria-label="따라 말하기"
          >
            <Mic size={34} strokeWidth={2} color="#fff" />
          </button>
          <span style={s.micHint}>
            {micActive ? '말하는 중...' : '눌러서 따라 말해보세요'}
          </span>
          {feedback && <div style={s.feedback}>{feedback}</div>}
        </div>
      </div>

      <div style={s.footer}>
        <button
          style={s.nextBtn}
          onClick={handleNext}
          onMouseEnter={(e) => e.currentTarget.style.background = '#E5E7EB'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#F1F5F9'}
        >
          <span>{index + 1 < total ? '다음 표현' : '연습 완료'}</span>
          {index + 1 < total
            ? <ChevronRight size={18} strokeWidth={2} />
            : <Check size={18} strokeWidth={2.5} color="#064E3B" />
          }
        </button>
      </div>
    </div>
  )
}
