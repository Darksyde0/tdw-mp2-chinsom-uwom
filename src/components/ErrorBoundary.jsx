import { Component } from 'react'

// Catches errors thrown while rendering its children and shows a fallback
// instead of a blank page. React only supports this with a class component.
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Something broke while rendering:', error)
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
