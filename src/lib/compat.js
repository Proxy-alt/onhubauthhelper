// Firefox exposes `browser.*` (Promise-based); Chrome exposes `chrome.*` (callback-based).
// Both MV3 implementations are Promise-compatible in modern versions, but we prefer
// `browser` when available since it's the WebExtensions standard.
export const api =
  typeof globalThis.browser !== 'undefined' ? globalThis.browser : globalThis.chrome;
