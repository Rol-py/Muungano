// Central localStorage wrapper. Every persisted feature (progress,
// achievements, bookmarks, preferences, chat history) reads and writes
// through this file, so swapping storage backends later (e.g. syncing to
// a real account/server) only means editing this one module.
const NAMESPACE = 'muunganoai';

function key(name) {
  return `${NAMESPACE}:${name}`;
}

export function readStorage(name, fallback) {
  try {
    const raw = window.localStorage.getItem(key(name));
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    // Private-browsing mode, quota errors, or corrupted JSON all land
    // here — fail soft and return the caller's fallback.
    return fallback;
  }
}

export function writeStorage(name, value) {
  try {
    window.localStorage.setItem(key(name), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(name) {
  try {
    window.localStorage.removeItem(key(name));
  } catch {
    /* no-op */
  }
}

export const STORAGE_KEYS = {
  progress: 'progress',
  preferences: 'preferences',
  chatHistory: 'chat-history',
  theme: 'theme',
};
