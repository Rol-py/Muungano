import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../services/storage.js';

/**
 * useLocalStorage — like useState, but persisted through the storage
 * service. Used for anything that doesn't need the richer
 * ProgressContext (e.g. one-off UI preferences).
 */
export function useLocalStorage(name, fallback) {
  const [value, setValue] = useState(() => readStorage(name, fallback));

  useEffect(() => {
    writeStorage(name, value);
  }, [name, value]);

  return [value, setValue];
}
