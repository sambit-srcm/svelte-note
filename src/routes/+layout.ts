// Web renders on the server (SSR). The Capacitor bundle is a client-only SPA
// that hydrates from the JSON API (see VITE_MOBILE_BUILD in vite.config.ts).
export const ssr = import.meta.env.VITE_MOBILE_BUILD !== '1';
