import { useEffect } from 'react'
import logoImg from '../img/logo.png'

interface EthicsModalProps {
  onClose: () => void
}

export default function EthicsModal({ onClose }: EthicsModalProps) {
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl space-y-4">
        <div className="flex items-start justify-between border-b border-neutral-100 pb-3">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="WildSense Logo" className="h-10 w-10 object-contain rounded-xl shadow-2xs shrink-0" />
            <div>
              <h2 className="text-lg font-bold text-neutral-900 leading-tight">Ethics and limitations</h2>
              <p className="text-xs text-neutral-500">
                WildSense is a hackathon simulation.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md px-2.5 py-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 text-xs text-neutral-700">
          <p>The locations, wildlife trails and people in the scenario are fictional. Never enter real sightings or personal information.</p>
          <p>Messages use a zone name. All six recipients and delivery results are simulated. No one receives a text or dispatch request.</p>
          <p>Scores reflect rules chosen for the prototype. A low score can reflect missing data. Review the warning and contributing signals before deciding what to do.</p>
          <p>These rules have not been validated for field use. Real deployments would need local expertise, access controls and a review of how location data is shared.</p>
        </div>

        <div className="border-t border-neutral-100 pt-3 text-right">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
