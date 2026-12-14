import { Component, type ReactNode } from 'react'
import { person } from '../data/site'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="gutter grid min-h-svh content-center gap-6 bg-cobalt text-milk">
        <h1 className="text-head">The page did not load properly.</h1>
        <p>
          Reload to try again, or write to{' '}
          <a className="link" href={`mailto:${person.email}`}>{person.email}</a>.
        </p>
      </main>
    )
  }
}
