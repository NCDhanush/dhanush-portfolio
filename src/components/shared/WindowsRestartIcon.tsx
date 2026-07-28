/** Windows XP restart button icon (from authentic XP UI) */
export function WindowsRestartIcon({ size = 22 }: { size?: number }) {
  return (
    <img
      src="/restart-icon.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      style={{ width: size, height: size, display: 'block' }}
      draggable={false}
    />
  );
}
