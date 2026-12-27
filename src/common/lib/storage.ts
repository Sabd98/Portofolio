// The browser can block `localStorage`, and then even reading the property throws.

export const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStorage = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage is blocked or full. The choice still applies until the page reloads.
  }
};
