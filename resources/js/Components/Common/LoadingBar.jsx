/**
 * LoadingBar — progress bar
 *
 * Props:
 *   progress — nilai progress 0–100 (controlled). Kalau null → pakai animated
 *   animated — auto-fill animasi 11s (untuk loading page dll)
 *
 * Usage:
 *   <LoadingBar progress={uploadPercent} />
 *   <LoadingBar animated />
 */

export default function LoadingBar({ progress = null, animated = false }) {
  return (
    <div className="h-[var(--s)] bg-white/20 rounded-full overflow-hidden relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
      <div
        className={`h-full bg-primary rounded-full ${animated && progress === null ? 'animate-fill-progress' : ''}`}
        style={progress !== null ? { width: `${progress}%`, transition: 'width 0.3s ease' } : {}}
      />
    </div>
  )
}
