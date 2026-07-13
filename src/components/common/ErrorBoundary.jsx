import { Component } from 'react';
import ErrorFallback from './ErrorFallback.jsx';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In production this is where an error-reporting service (Sentry, etc.)
    // would be called. Logged to console for now so issues are visible
    // during development and judging.
    console.error('MuunganoAI ErrorBoundary caught an error:', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          title="Programu Imekumbana na Hitilafu"
          message="Kipengele hiki hakikuweza kupakiwa. Bofya 'Jaribu Tena' au rudi nyumbani."
          onRetry={this.handleRetry}
        />
      );
    }
    return this.props.children;
  }
}
