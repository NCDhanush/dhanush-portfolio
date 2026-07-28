/** Open a URL in a new browser tab/window (works better from embedded previews). */
export function openExternalLink(url: string): void {
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.assign(url);
  }
}
