// Searching the documentation: which topics hold the words, best first, and where in each they are.
// Pure — no page, no DOM — so apps/desktop/src/docs-search.test.ts can hold it to its rules; docs.js
// draws what it answers.

/// The words of a query, lower-cased, each once.
export function wordsOf(query) {
  return [...new Set(query.toLowerCase().split(/\s+/).filter(Boolean))];
}

const count = (text, word) => {
  let found = 0;
  for (let at = text.indexOf(word); at >= 0 && found < 5; at = text.indexOf(word, at + word.length)) found += 1;
  return found;
};

/// Ranks topics `{ id, title, lede, text }` against a query.
///
/// **A topic must hold every word** — anywhere in its title or text. Among those, a word in the title
/// counts most, then in the lede, then each time it appears in the text (at most five times, so a
/// long topic does not win by length alone); the whole query appearing as typed adds more. Equal
/// scores keep the page's order, which is the order a reader would meet them.
export function rank(topics, query) {
  const words = wordsOf(query);
  if (words.length === 0) return [];
  const phrase = words.join(" ");
  const scored = [];
  topics.forEach((topic, order) => {
    const title = topic.title.toLowerCase();
    const lede = topic.lede.toLowerCase();
    const text = topic.text.toLowerCase();
    if (!words.every((word) => title.includes(word) || text.includes(word))) return;
    let score = 0;
    for (const word of words) {
      if (title.includes(word)) score += 10;
      if (lede.includes(word)) score += 4;
      score += count(text, word);
    }
    if (words.length > 1 && (title.includes(phrase) || text.includes(phrase))) score += 6;
    scored.push({ id: topic.id, title: topic.title, score, order, quote: quoteOf(topic.text, words) });
  });
  return scored.sort((first, second) => second.score - first.score || first.order - second.order);
}

/// The sentence of `text` that holds the most of the words — the earliest of those — cut to about
/// `room` characters around the first word in it, as pieces marked where a word is, so the page can
/// draw it without writing markup from text.
export function quoteOf(text, words, room = 140) {
  const sentences = text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/);
  let best = "";
  let bestHeld = 0;
  for (const sentence of sentences) {
    const lower = sentence.toLowerCase();
    const held = words.filter((word) => lower.includes(word)).length;
    if (held > bestHeld) {
      best = sentence;
      bestHeld = held;
    }
  }
  if (bestHeld === 0) return [];
  let quoted = best.trim();
  const lower = quoted.toLowerCase();
  const first = Math.min(...words.map((word) => lower.indexOf(word)).filter((at) => at >= 0));
  if (quoted.length > room) {
    const start = Math.max(0, Math.min(first - Math.floor(room / 3), quoted.length - room));
    quoted = `${start > 0 ? "…" : ""}${quoted.slice(start, start + room).trim()}${start + room < quoted.length ? "…" : ""}`;
  }
  // Pieces: plain text and marked words, in order.
  const pieces = [];
  const pattern = new RegExp(words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gi");
  let last = 0;
  for (const match of quoted.matchAll(pattern)) {
    if (match.index > last) pieces.push({ text: quoted.slice(last, match.index), marked: false });
    pieces.push({ text: match[0], marked: true });
    last = match.index + match[0].length;
  }
  if (last < quoted.length) pieces.push({ text: quoted.slice(last), marked: false });
  return pieces;
}
