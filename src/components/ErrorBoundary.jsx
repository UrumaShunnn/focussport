import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[FocusSport] Render error:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          minHeight: '100vh',
          background: '#0A0A0F',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          fontFamily: 'monospace',
          color: '#F8F8FF',
          gap: '1.5rem',
        }}>
          <span style={{ fontSize: '3rem' }}>⚠️</span>
          <h1 style={{ fontSize: '1.5rem', color: '#C084FC', letterSpacing: '0.1em' }}>
            ERREUR DE RENDU
          </h1>
          <pre style={{
            background: 'rgba(123,47,190,0.1)',
            border: '1px solid rgba(123,47,190,0.3)',
            borderRadius: '0.75rem',
            padding: '1.25rem',
            maxWidth: '90vw',
            overflowX: 'auto',
            fontSize: '0.8rem',
            color: '#f87171',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all',
          }}>
            {this.state.error.toString()}
          </pre>
          <button
            onClick={() => this.setState({ error: null })}
            style={{
              background: '#7B2FBE',
              color: '#F8F8FF',
              border: 'none',
              borderRadius: '0.5rem',
              padding: '0.6rem 1.5rem',
              cursor: 'pointer',
              fontFamily: 'monospace',
            }}
          >
            Réessayer
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
