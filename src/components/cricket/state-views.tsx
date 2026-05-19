export function LoadingSpinner({ label = "Loading matches..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 py-16 text-[#34495e]"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1a5f2d]/20 border-t-[#1a5f2d]" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-xl border border-[#e74c3c]/30 bg-white p-6 text-center shadow-sm"
    >
      <h3 className="text-base font-semibold text-[#e74c3c]">
        Couldn't load matches
      </h3>
      <p className="mt-1 text-sm text-[#34495e]">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 inline-flex items-center justify-center rounded-md bg-[#1a5f2d] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#164a24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a5f2d] focus-visible:ring-offset-2"
      >
        Try again
      </button>
    </div>
  );
}
