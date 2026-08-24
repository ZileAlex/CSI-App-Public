const rawBasePath = import.meta.env.VITE_BASE_PATH ?? '/';
export const BASE_PATH = rawBasePath.endsWith('/') ? rawBasePath : `${rawBasePath}/`;

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? `${BASE_PATH}api`;
export const WS_URL = import.meta.env.VITE_WS_URL ?? `${BASE_PATH}ws`;

export const USE_TELEGRAM_MOCK = import.meta.env.VITE_USE_TELEGRAM_MOCK === 'true';
