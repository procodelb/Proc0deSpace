'use client';

import { useEffect, useState } from 'react';

type AnalyticsRow = {
  date: string;
  users: { userId: string; email: string; presence: number; share: number }[];
};

export default function AnalyticsPage({ params }: { params: { spaceId: string } }) {
  const [rows, setRows] = useState<AnalyticsRow[]>([]);
  const [range, setRange] = useState<'day' | 'week'>('day');

  useEffect(() => {
    const token = localStorage.getItem('proc0de_token');
    fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'}/analytics?spaceId=${params.spaceId}&date=${new Date().toISOString()}&range=${range}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
      .then((res) => res.json())
      .then((data) => setRows(data.rows ?? []));
  }, [params.spaceId, range]);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Analytics</h1>
      <div className="mt-4">
        <select
          className="rounded border border-slate-700 bg-slate-900 p-2"
          value={range}
          onChange={(e) => setRange(e.target.value as 'day' | 'week')}
        >
          <option value="day">Day</option>
          <option value="week">Week</option>
        </select>
      </div>
      {rows.map((row) => (
        <section key={row.date} className="mt-6 rounded border border-slate-700 p-4">
          <h2 className="font-semibold">{row.date}</h2>
          <table className="mt-3 min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th>User</th>
                <th>Presence (s)</th>
                <th>Screen Share (s)</th>
              </tr>
            </thead>
            <tbody>
              {row.users.map((user) => (
                <tr key={user.userId}>
                  <td>{user.email}</td>
                  <td>{user.presence}</td>
                  <td>{user.share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </main>
  );
}
