type ErrorAlertProps = {
  message: string
  onRetry?: () => void
  className?: string
}

function ErrorAlert({ message, onRetry, className }: ErrorAlertProps) {
  return (
    <div
      role="alert"
      className={`flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 ${className ?? ''}`}
    >
      <p className="min-w-0 flex-1">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="min-h-11 shrink-0 cursor-pointer rounded-lg border border-red-300 bg-white px-4 py-2 font-medium text-red-800 transition-colors hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          Réessayer
        </button>
      )}
    </div>
  )
}

export default ErrorAlert
