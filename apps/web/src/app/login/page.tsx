'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('owner@proc0de.space');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message ?? 'Login failed');
      return;
    }
    localStorage.setItem('proc0de_token', data.accessToken);
    router.push('/space/demo-space');
  };

  return (
    <main className="mx-auto max-w-md p-10">
      <h1 className="mb-6 text-2xl font-bold">Login</h1>
      <form className="space-y-4" onSubmit={onSubmit}>
        <input
          className="w-full rounded border border-slate-700 bg-slate-900 p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          className="w-full rounded border border-slate-700 bg-slate-900 p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
        />
        {error ? <p className="text-red-400">{error}</p> : null}
        <button className="rounded bg-indigo-500 px-4 py-2">Sign in</button>
      </form>
    </main>
  );
}
