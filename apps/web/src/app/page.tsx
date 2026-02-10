import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-start gap-6 p-10">
      <h1 className="text-4xl font-bold">Proc0deSpace</h1>
      <p className="text-slate-300">Privacy-first virtual office with proximity collaboration.</p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded bg-indigo-500 px-4 py-2 font-medium">
          Login
        </Link>
        <Link href="/space/demo-space" className="rounded border border-slate-700 px-4 py-2">
          Enter Demo Space
        </Link>
      </div>
    </main>
  );
}
