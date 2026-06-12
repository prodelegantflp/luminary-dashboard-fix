/**
 * CtaButton — the shared primary call-to-action button used across the
 * Luminary Labs dashboard.
 *
 * Issue #142 fix: the horizontal padding was `px-2`, which made the tap target
 * too small on mobile (below the 44px accessibility guideline). Changed to
 * `px-4` to match the design system's spacing scale and improve mobile usability.
 */
export function CtaButton({ children, onClick, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      // FIX #142: px-2 -> px-4 (mobile tap-target padding)
      className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
    >
      {children}
    </button>
  )
}
