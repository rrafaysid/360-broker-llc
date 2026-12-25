import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PhoneLink } from './PhoneLink';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Uncaught UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-teal-deep">
            Something Went Wrong
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-ink">
            We encountered an unexpected page error.
          </h1>
          <p className="mt-4 text-base text-charcoal">
            If you need immediate assistance, please call our advisory line directly or reload the page.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PhoneLink className="min-h-[44px] rounded-md bg-teal-deep px-5 py-3 text-sm font-semibold text-white hover:bg-ink-navy">
              Call Advisory Line
            </PhoneLink>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] rounded-md border border-charcoal/25 bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-paper"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
