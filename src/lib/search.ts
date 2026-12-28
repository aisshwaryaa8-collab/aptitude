export const normalise = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();

/** Smallest number of letter changes that turn `word` into the start of `target`. */
function distanceToStart(word: string, target: string) {
  let row = Array.from({ length: target.length + 1 }, (_, i) => i);
  for (let i = 1; i <= word.length; i++) {
    const next = [i];
    for (let j = 1; j <= target.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (word[i - 1] === target[j - 1] ? 0 : 1));
    row = next;
  }
  return Math.min(...row);
}

function close(word: string, text: string) {
  const allowed = word.length >= 7 ? 2 : word.length >= 4 ? 1 : 0;
  if (!allowed) return text.includes(word);
  // The first letter must be right, or short words match almost anything.
  return text.split(" ").some((t) => t.includes(word) || (t[0] === word[0] && distanceToStart(word, t) <= allowed));
}

/** Items matching every word. Spelling mistakes are forgiven only when nothing matches exactly. */
export function search<T>(items: T[], query: string, textOf: (item: T) => string): T[] {
  const words = normalise(query).split(" ").filter(Boolean);
  const rows = items.map((item) => ({ item, text: normalise(textOf(item)) }));
  const exact = rows.filter((r) => words.every((w) => r.text.includes(w)));
  return (exact.length ? exact : rows.filter((r) => words.every((w) => close(w, r.text)))).map((r) => r.item);
}
