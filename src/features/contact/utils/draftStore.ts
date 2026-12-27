import type { ContactDraft } from "../types";

const STORAGE_KEY = "contact-draft";
const EMPTY_DRAFT: ContactDraft = { name: "", message: "" };

const listeners = new Set<() => void>();
let current: ContactDraft | null = null;

const readStorage = (): ContactDraft => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
    return { name: String(saved.name ?? ""), message: String(saved.message ?? "") };
  } catch {
    return EMPTY_DRAFT;
  }
};

/** Shaped for `useSyncExternalStore`, which restores the draft without a hydration mismatch. */
export const draftStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  get: () => (current ??= readStorage()),
  getServer: () => EMPTY_DRAFT,
  set: (draft: ContactDraft) => {
    current = draft;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Storage is blocked or full. The draft still lives in memory.
    }
    listeners.forEach((listener) => listener());
  },
};
