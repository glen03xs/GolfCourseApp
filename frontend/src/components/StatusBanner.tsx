"use client";

type StatusBannerProps = {
  variant: "success" | "error";
  message: string;
  onDismiss?: () => void;
};

export function StatusBanner({ variant, message, onDismiss }: StatusBannerProps) {
  const styles =
    variant === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : "border-red-200 bg-red-50 text-red-800";

  return (
    <div
      role="status"
      className={`mb-4 flex items-center justify-between rounded border px-3 py-2 text-sm ${styles}`}
    >
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="ml-3 text-xs font-medium underline opacity-80 hover:opacity-100"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}