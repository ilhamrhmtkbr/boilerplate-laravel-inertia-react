/**
 * LoadingPulse — skeleton shimmer, buat placeholder konten saat loading
 *
 * Props:
 *   width   — lebar (default: '100%')
 *   height  — tinggi (default: 'var(--m)')
 *   rounded — border radius class Tailwind (default: 'rounded-[var(--radius-m)]')
 *
 * Usage:
 *   <LoadingPulse height="var(--m)" />
 *   <LoadingPulse width="48px" height="48px" rounded="rounded-full" />
 */

export default function LoadingPulse({
  width   = '100%',
  height  = 'var(--m)',
  rounded = 'rounded-[var(--radius-m)]',
}) {
  return (
    <div
      className={`animate-skeleton bg-[length:200%_100%] shrink-0 ${rounded}`}
      style={{
        width,
        height,
        backgroundImage: 'linear-gradient(90deg, var(--border-color), var(--transbg-color) 50%, var(--border-color) 75%)',
      }}
    />
  )
}
