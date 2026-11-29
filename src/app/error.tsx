"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Unable to load accounts</h2>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
