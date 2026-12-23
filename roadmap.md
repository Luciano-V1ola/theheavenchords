# Roadmap

- [ ] Add monospaced font throughout song flows with legacy compatibility.
- [ ] Verify precise alignment, collision spacing, live preview and prerender.

- [x] Review all 86 current catalog records; correct 13 verified artist fields and report 17 unresolved version attributions in docs/catalog-artist-review.md.
- [x] Apply the artist-aware SEO title format to runtime and prerendered songs; nine regression tests and a direct-song reload check passed.

- [x] Correct route/section titles and stale metadata.
- [x] Add native song-title links without breaking card actions.
- [x] Unify public-song metadata, sitemap and static HTML using the existing renderer.
- [x] Verify public navigation, direct reload, musician mode, 78 static public pages and seven regression tests; document deployment limitations.
- [ ] Verify authenticated favorites, editing and church-list flows — blocked: no usable session for the requesting account.
- [ ] Verify newly generated initial HTML on the official live URL — blocked: changes need a new Vercel deployment.