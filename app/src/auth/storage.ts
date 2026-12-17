type SecureStore = {
  getItemAsync(key: string): Promise<string | null>;
  setItemAsync(key: string, value: string): Promise<void>;
  deleteItemAsync(key: string): Promise<void>;
};

// SecureStore's limit is in UTF-8 bytes. Iterate by code point so a chunk never
// ends halfway through a surrogate pair.
function chunks(value: string): string[] {
  const parts: string[] = [];
  let start = 0, end = 0, bytes = 0;
  for (const char of value) {
    const cp = char.codePointAt(0)!;
    const size = cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
    if (bytes + size > 2048) {
      parts.push(value.slice(start, end));
      start = end;
      bytes = 0;
    }
    bytes += size;
    end += char.length;
  }
  parts.push(value.slice(start));
  return parts;
}

export function chunkedStorage(store: SecureStore) {
  // A refresh and a bearer read can overlap. Serialize the whole operation,
  // including cleanup, so a reader never sees pieces from two sessions.
  let pending = Promise.resolve();
  function serial<T>(operation: () => Promise<T>) {
    const result = pending.then(operation);
    pending = result.then(() => {}, () => {});
    return result;
  }

  async function clear(slot: string) {
    const count = await store.getItemAsync(slot);
    if (!count) return;
    for (let i = 0; i < Number(count); i++) await store.deleteItemAsync(slot + '.' + i);
    await store.deleteItemAsync(slot);
  }

  return {
    getItem: (key: string) => serial(async () => {
      const active = await store.getItemAsync(key);
      if (active !== 'a' && active !== 'b') return null;
      const slot = key + '.' + active;
      const count = Number(await store.getItemAsync(slot));
      if (!Number.isSafeInteger(count) || count < 1) return null;
      let value = '';
      for (let i = 0; i < count; i++) {
        const part = await store.getItemAsync(slot + '.' + i);
        if (part === null) return null;
        value += part;
      }
      return value;
    }),
    setItem: (key: string, value: string) => serial(async () => {
      // Publish the new slot only after all pieces land. Its count goes first
      // so even an interrupted write can be erased on the next write or logout.
      const active = await store.getItemAsync(key);
      const next = active === 'a' ? 'b' : 'a';
      const slot = key + '.' + next;
      const parts = chunks(value);
      await clear(slot);
      await store.setItemAsync(slot, String(parts.length));
      try {
        for (const [i, part] of parts.entries()) await store.setItemAsync(slot + '.' + i, part);
        await store.setItemAsync(key, next);
      } catch (error) {
        await clear(slot);
        throw error;
      }
      if (active) await clear(key + '.' + active);
    }),
    removeItem: (key: string) => serial(async () => {
      await store.deleteItemAsync(key);
      await clear(key + '.a');
      await clear(key + '.b');
    }),
  };
}

export type SessionStorage = ReturnType<typeof chunkedStorage>;
