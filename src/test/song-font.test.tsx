import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { packLyrics, unpackLyrics, songFontClass } from "../lib/song-font";
import { layoutMonospaceLine } from "../lib/monospace-layout";
import SongRenderer from "../components/SongRenderer";
import { songHtml } from "../../scripts/static-pages";

describe("song font compatibility", () => {
  it.each(["arial", "calibri", "monospace"] as const)("round-trips %s without duplicate metadata", font => {
    const packed = packLyrics("CORO\nC    G\nMi canción", font);
    expect(unpackLyrics(packed)).toEqual({ font, clean: "CORO\nC    G\nMi canción" });
    expect(packLyrics(packed, font)).toBe(packed);
  });
  it("preserves indentation for new monospaced lyrics", () => {
    expect(unpackLyrics(packLyrics("  C    G\n  Mi canción", "monospace")).clean).toBe("  C    G\n  Mi canción");
  });
  it("keeps untagged and old songs on their existing fonts", () => {
    expect(unpackLyrics("C G\nLetra").font).toBe("arial");
    expect(songFontClass("arial")).toBe("font-arial");
    expect(songFontClass("calibri")).toBe("font-calibri");
    for (const font of ["arial", "calibri"] as const) {
      expect(renderToStaticMarkup(createElement(SongRenderer, { lyrics: "C    G\nMi canción", song_key: "C", font }))).toContain('padding-right:0.5em');
    }
  });
  it("uses the monospaced renderer in initial public HTML", () => {
    const html = songHtml('<html><head></head><body><div id="root"></div></body></html>', {
      title: "Prueba", artist: null, lyrics: packLyrics("C    G\nMi canción", "monospace"), song_key: "C", bpm: null, time_signature: null, status: "approved", hidden: false,
    });
    expect(html).toContain('font-song');
    expect(html).not.toContain('padding-right');
    expect(html).not.toContain('[font:');
  });
});

describe("monospaced chord anchors", () => {
  it("preserves exact spaces and lyrics when chords fit", () => {
    expect(layoutMonospaceLine("  C     G  ", x => x, "  Mi canción")).toEqual({ chord: "  C     G  ", lyric: "  Mi canción" });
    expect(layoutMonospaceLine("C    G", x => x === "C" ? "C#" : "G#", "Aleluya")).toEqual({ chord: "C#   G#", lyric: "Aleluya" });
  });
  it("adds only one separator on a collision and shifts the matching lyric anchor", () => {
    expect(layoutMonospaceLine("C G", x => x === "C" ? "III" : "VII", "abcdef")).toEqual({ chord: "III VII", lyric: "ab  cdef" });
  });
  it("expands tabs to the same eight-column stops as the editor", () => {
    expect(layoutMonospaceLine("C\tG", x => x).chord).toBe("C       G");
  });
  it("applies degree conversion without shifting distant anchors", () => {
    const html = renderToStaticMarkup(createElement(SongRenderer, { lyrics: "C    G\nAleluya", song_key: "C", font: "monospace", displayMode: "degrees" }));
    expect(html).toContain('I    V');
    expect(html).not.toContain('padding-right');
  });
});