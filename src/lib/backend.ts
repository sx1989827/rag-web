// `next dev` sets NODE_ENV to "development"; `next build` / `next start` set it to "production".
const isDev = process.env.NODE_ENV === "development";

export const BACKEND_URL = isDev ? "http://127.0.0.1:8000" : "https://api.lovefeiyang.com";

// Dev goes through the Next rewrite; in production the browser connects to the backend directly,
// since Vercel's external rewrites aren't a reliable WebSocket proxy.
export const WS_CHAT_URL = isDev ? "/ws/chat" : "wss://api.lovefeiyang.com/ws/chat";

// Large PDFs: in production post straight to the backend instead of through Vercel's proxy.
export const UPLOAD_URL = isDev ? "/api/upload" : `${BACKEND_URL}/upload`;
