import React from "react";
import { AlertCircle, ArrowLeft, Home, RefreshCw } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

function isDynamicImportError(error: Error): boolean {
  const msg = error.message || "";
  return (
    msg.includes("Failed to fetch dynamically imported module") ||
    msg.includes("Importing a module script failed") ||
    msg.includes("Loading chunk") ||
    error.name === "ChunkLoadError"
  );
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    isChunkError: false,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isDynamicImportError(error),
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("POKHAR UI error:", error, info.componentStack);
  }

  handleRetry = () => {
    if (this.state.isChunkError) {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, isChunkError: false });
  };

  handleGoBack = () => {
    if (window.history.length > 1) {
      this.setState({ hasError: false, isChunkError: false });
      window.history.back();
    } else {
      window.location.assign("/");
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen paper-grain flex items-center justify-center px-4 py-16 text-[#1E1B18]">
        <div
          role="alert"
          className="w-full max-w-lg rounded-2xl border border-[#6E1414]/20 bg-[#FAF5EC] p-7 sm:p-10 text-center shadow-[0_14px_34px_-18px_rgba(30,27,24,0.2)]"
        >
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#6E1414]/10 text-[#6E1414]">
            <AlertCircle className="w-6 h-6" />
          </span>

          <h1 className="mt-4 font-serif text-[1.9rem] sm:text-[2.2rem] font-bold text-[#6E1414]">
            {this.state.isChunkError ? "New Version Available" : "Something Went Wrong"}
          </h1>

          <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-[#5A5147]">
            {this.state.isChunkError
              ? "The website was recently updated. Please refresh the page to load the latest version."
              : "We hit an unexpected error loading this view. You can try again, go back, or return home."}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#6E1414] px-6 py-3 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{this.state.isChunkError ? "Reload Page" : "Try Again"}</span>
            </button>

            <button
              type="button"
              onClick={this.handleGoBack}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#6E1414]/30 px-5 py-3 text-sm font-semibold text-[#6E1414] hover:bg-[#E9DEC9]/75 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </button>

            <a
              href="/"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#1E1B18]/18 px-5 py-3 text-sm font-semibold text-[#1E1B18] hover:bg-[#E9DEC9]/60 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}
