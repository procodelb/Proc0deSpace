export type SessionWindow = { startedAt: Date; endedAt: Date | null };

export function secondsWithinDay(date: Date, sessions: SessionWindow[]) {
  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(dayStart);
  dayEnd.setDate(dayEnd.getDate() + 1);

  return sessions.reduce((acc, session) => {
    const end = session.endedAt ?? dayEnd;
    const clampedStart = Math.max(session.startedAt.getTime(), dayStart.getTime());
    const clampedEnd = Math.min(end.getTime(), dayEnd.getTime());
    if (clampedEnd <= clampedStart) return acc;
    return acc + Math.floor((clampedEnd - clampedStart) / 1000);
  }, 0);
}
