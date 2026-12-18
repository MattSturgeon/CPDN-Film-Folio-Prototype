/**
 * Format a runtime in seconds to a readable `M:SS` string.
 *
 * Returns an em-dash when the runtime is null or undefined.
 */
export function formatRuntime(seconds?: number | null): string {
  if (seconds === undefined || seconds == null) {
    return "—";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
