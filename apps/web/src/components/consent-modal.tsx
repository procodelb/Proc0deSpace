'use client';

export function ConsentModal({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="max-w-lg rounded-lg border border-slate-700 bg-slate-900 p-6">
        <h2 className="text-xl font-semibold">Tracking Consent</h2>
        <p className="mt-3 text-sm text-slate-300">
          This workspace tracks your entry/exit times and screen share duration for analytics.
          Audio/video streams are never recorded or stored.
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Screen share tracking only applies when you explicitly start screen sharing inside Proc0deSpace.
        </p>
        <button onClick={onAccept} className="mt-5 rounded bg-emerald-500 px-4 py-2 font-medium text-black">
          I Understand
        </button>
      </div>
    </div>
  );
}
