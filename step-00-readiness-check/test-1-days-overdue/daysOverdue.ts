export function daysOverdue(dueDate: string, today: string): number {
  const due = new Date(dueDate);
  const current = new Date(today);

  const isValid = (value: string, date: Date): boolean => {
    if (Number.isNaN(date.getTime())) return false;

    const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!isoDate) return true;

    return date.toISOString().slice(0, 10) === value;
  };

  if (!isValid(dueDate, due) || !isValid(today, current)) {
    throw new Error("Both inputs must be valid dates");
  }

  const dueUtc = Date.UTC(due.getUTCFullYear(), due.getUTCMonth(), due.getUTCDate());
  const todayUtc = Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), current.getUTCDate());
  const days = Math.floor((todayUtc - dueUtc) / 86_400_000);

  return Math.max(0, days);
}
