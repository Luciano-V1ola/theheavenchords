// Preserve original character anchors. Shift lyrics and following chords together
// only when a longer converted chord would consume the next chord's separator.
export function layoutMonospaceLine(raw: string, convert: (token: string) => string, lyric = "") {
  const expandTabs = (text: string) => {
    let expanded = "";
    for (const char of text) expanded += char === "\t" ? " ".repeat(8 - expanded.length % 8) : char;
    return expanded;
  };
  const source = expandTabs(raw);
  const words = [...source.matchAll(/\S+/g)];
  let chord = "";
  let offset = 0;
  let shiftedLyric = expandTabs(lyric);
  for (const word of words) {
    let start = word.index! + offset;
    const required = chord.length ? chord.length + 1 : 0;
    if (start < required) {
      const extra = required - start;
      shiftedLyric = shiftedLyric.slice(0, start).padEnd(start, " ") + " ".repeat(extra) + shiftedLyric.slice(start);
      offset += extra;
      start += extra;
    }
    chord = chord.padEnd(start, " ") + convert(word[0]);
  }
  const last = words[words.length - 1];
  if (last) chord += source.slice(last.index! + last[0].length);
  else chord = source;
  return { chord, lyric: shiftedLyric };
}