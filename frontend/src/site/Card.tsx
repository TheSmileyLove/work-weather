import React from 'react'

export default function Card(props: React.PropsWithChildren<{ title?: string }>) {
  return (
    <div style={{ padding: 16, borderRadius: 16, boxShadow: '0 6px 24px rgba(0,0,0,0.08)', background: 'white' }}>
      {props.title && <h2 style={{ marginTop: 0 }}>{props.title}</h2>}
      {props.children}
    </div>
  )
}

