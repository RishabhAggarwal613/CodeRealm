/**
 * Dev-only logger. No-ops in production.
 */
const dev = process.env.NODE_ENV !== "production";

export const logger = {
  log: (...a) => { if (dev) console.log(...a); },
  warn: (...a) => { if (dev) console.warn(...a); },
  error: (...a) => { if (dev) console.error(...a); },
};
