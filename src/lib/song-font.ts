export type SongFont = "arial" | "calibri" | "monospace";

export function songFontClass(font?: SongFont | null): string {
  return font === "monospace" ? "font-song" : font === "calibri" ? "font-calibri" : "font-arial";
}

export function unpackLyrics(lyrics: string): { font: SongFont; clean: string } {
  // New metadata consumes its own line, never the indentation of the lyrics.
  const match = lyrics.match(/^\[font:monospace\][ \t]*(?:\r?\n)?/i)
    ?? lyrics.match(/^\[font:(arial|calibri)\]\s*\n?/i);
  if (!match) return { font: "arial", clean: lyrics };
  const font = /^\[font:monospace\]/i.test(match[0]) ? "monospace" : match[1].toLowerCase() as SongFont;
  return { font, clean: lyrics.slice(match[0].length) };
}

export function packLyrics(lyrics: string, font?: SongFont | null): string {
  return `[font:${font ?? "arial"}]\n${unpackLyrics(lyrics).clean}`;
}
