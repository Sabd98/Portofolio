/** `"Techstacks:React.js, Vite"` becomes `["React.js", "Vite"]`. */
export const parseTechstacks = (techstacks: string) =>
  techstacks
    .replace(/^Techstacks:\s*/i, "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
