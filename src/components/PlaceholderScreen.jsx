import React from 'react'

const s = {
  root: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fff',
    padding: '40px 20px',
    gap: 12,
    textAlign: 'center',
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 16,
    background: '#F8FAFC',
    border: '1px solid #E5E7EB',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#9CA3AF',
    marginBottom: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: 700,
    color: '#374151',
  },
  desc: {
    fontSize: 14,
    lineHeight: 1.6,
    color: '#9CA3AF',
    whiteSpace: 'pre-line',
  },
}

export default function PlaceholderScreen({ icon, title, desc }) {
  return (
    <div style={s.root}>
      <div style={s.iconWrap}>{icon}</div>
      <div style={s.title}>{title}</div>
      <div style={s.desc}>{desc}</div>
    </div>
  )
}
