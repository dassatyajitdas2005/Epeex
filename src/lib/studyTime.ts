const STORAGE_PREFIX = 'epeex_study_seconds_v1_';

export interface DailyStudyPoint {
  key: string;
  label: string;
  minutes: number;
  isToday: boolean;
}

export interface WeeklyStudyStats {
  rangeLabel: string;
  totalMinutes: number;
  totalFormatted: string;
  days: DailyStudyPoint[];
}

export function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDayMonth(date: Date): string {
  const month = date.toLocaleString('en-US', { month: 'short' });
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}/${day}`;
}

function readSecondsMap(uid?: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${uid || 'guest'}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, number>;
    }
    return {};
  } catch {
    return {};
  }
}

export function addStudySeconds(uid: string | undefined, seconds: number): void {
  if (seconds <= 0) return;
  try {
    const key = toLocalDateKey(new Date());
    const map = readSecondsMap(uid);
    map[key] = (typeof map[key] === 'number' ? map[key] : 0) + seconds;
    localStorage.setItem(`${STORAGE_PREFIX}${uid || 'guest'}`, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function formatMinutesCompact(totalMinutes: number): string {
  if (totalMinutes <= 0) return '0 min';
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs}h ${mins}m`;
}

export function getWeeklyStudyStats(uid?: string): WeeklyStudyStats {
  const today = new Date();
  const todayKey = toLocalDateKey(today);
  const map = readSecondsMap(uid);

  // Monday of current week (Mon = 0 ... Sun = 6)
  const dayOfWeek = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(today.getDate() - dayOfWeek);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const days: DailyStudyPoint[] = labels.map((label, idx) => {
    const dt = new Date(monday);
    dt.setDate(monday.getDate() + idx);
    const key = toLocalDateKey(dt);
    const secs = typeof map[key] === 'number' ? map[key] : 0;
    const minutes = Math.round(secs / 60);
    return {
      key,
      label,
      minutes,
      isToday: key === todayKey,
    };
  });

  const totalMinutes = days.reduce((sum, d) => sum + d.minutes, 0);

  return {
    rangeLabel: `${formatDayMonth(monday)} - ${formatDayMonth(sunday)}`,
    totalMinutes,
    totalFormatted: formatMinutesCompact(totalMinutes),
    days,
  };
}
