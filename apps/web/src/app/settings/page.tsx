import Link from 'next/link';

export default function SettingsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Privacy & Settings</h1>
      <p className="mt-3 text-slate-300">
        Proc0deSpace stores only minimal metadata (presence and screen-share events). Audio/video is transient over WebRTC and is never recorded.
      </p>
      <Link href="/privacy-policy" className="mt-4 inline-block text-indigo-300 underline">
        Open policy
      </Link>
    </main>
  );
}
