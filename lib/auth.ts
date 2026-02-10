export type Plan = 'free' | 'entry' | 'pro';

export type User = {
  name: string;
  plan: Plan;
};

const KEY = 'beauty_user';
const LESSON_UNLOCKS_KEY = 'beauty_unlocked_lessons';

export function getUser(): User {
  if (typeof window === 'undefined') return { name: 'Demo User', plan: 'free' };
  const raw = localStorage.getItem(KEY);
  if (!raw) return { name: 'Demo User', plan: 'free' };
  try {
    return JSON.parse(raw) as User;
  } catch {
    return { name: 'Demo User', plan: 'free' };
  }
}

export function loginDemo() {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify({ name: 'Gabriel Demo', plan: 'free' }));
}

export function logout() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}

export function setPlan(plan: Plan) {
  if (typeof window === 'undefined') return;
  const current = getUser();
  localStorage.setItem(KEY, JSON.stringify({ ...current, plan }));
}

export function getUnlockedLessons(): string[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(LESSON_UNLOCKS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isLessonUnlocked(slug: string) {
  return getUnlockedLessons().includes(slug);
}

export function unlockLesson(slug: string) {
  if (typeof window === 'undefined') return;
  const current = getUnlockedLessons();
  if (current.includes(slug)) return;
  localStorage.setItem(LESSON_UNLOCKS_KEY, JSON.stringify([...current, slug]));
}

