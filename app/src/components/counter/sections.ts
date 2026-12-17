import { counterAPI, type CounterSection } from '@/api/counter';

// The browse index, held in memory so the section screen reads the same rows (and the blurb,
// which /sections/:id does not send) that the index showed. A cold section screen (web
// reload, deep link) refetches it.
let cached: CounterSection[] | null = null;

export async function loadSections(): Promise<CounterSection[]> {
  cached = await counterAPI.sections();
  return cached;
}

export function cachedSections(): CounterSection[] | null {
  return cached;
}
