
export interface Task { title: string; urgency: number; effort: number; dueDays: number }
export function priority(t: Task): number {
  return Math.round((t.urgency * 3 - t.effort + Math.max(0, 7 - t.dueDays)) * 10) / 10;
}
export function plan(tasks: Task[]) {
  const ordered = [...tasks].sort((x, y) => priority(y) - priority(x));
  const today = ordered.filter((t) => t.dueDays <= 0).map((t) => t.title);
  const thisWeek = ordered.filter((t) => t.dueDays > 0 && t.dueDays <= 7).map((t) => t.title);
  const later = ordered.filter((t) => t.dueDays > 7).map((t) => t.title);
  const items = ordered.map((t) => ({ label: t.title, value: priority(t), detail: `due in ${t.dueDays}d` }));
  return { today, this_week: thisWeek, later, score: today.length ? 100 : 60, items };
}
export function demo() {
  return plan([
    { title: "Pick up medication", urgency: 5, effort: 1, dueDays: 0 },
    { title: "Weekly shopping", urgency: 3, effort: 2, dueDays: 2 },
    { title: "Fix loose handrail", urgency: 4, effort: 3, dueDays: 5 },
    { title: "Organize photo albums", urgency: 1, effort: 2, dueDays: 20 },
  ]);
}
export function grafico(): string {
  const d = demo();
  const labels = ["today", "this week", "later"];
  const values = [d.today.length, d.this_week.length, d.later.length];
  let bars = "";
  values.forEach((v, i) => {
    const h = v * 80; const x = 90 + i * 180;
    bars += `<rect x="${x}" y="${230 - h}" width="84" height="${h}" rx="10" fill="#a3e635"/><text x="${x + 42}" y="${222 - h}" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="16">${v}</text><text x="${x + 42}" y="258" text-anchor="middle" fill="#c9d2e0" font-family="sans-serif" font-size="13">${labels[i]}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 290"><rect width="640" height="290" rx="20" fill="#121a08"/><text x="32" y="40" fill="#fff" font-family="sans-serif" font-size="20" font-weight="bold">Senior Support - demo plan</text>${bars}</svg>\n`;
}
