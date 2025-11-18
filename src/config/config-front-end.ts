export const isDemo = window.location.hostname.includes('demo.validateidea.io');
export const isDevelopment = window.location.href.includes('localhost');
export const isProduction = window.location.href.includes('app.validateidea.io');
export const BASE_URL = isDevelopment ? "http://localhost:4000" : "https://api.validateidea.io";
/* eslint-disable @typescript-eslint/no-explicit-any */
export const TURNSTILE_SITE_KEY = (import.meta as unknown as { env: { VITE_TURNSTILE_SITE_KEY: string } })?.env?.VITE_TURNSTILE_SITE_KEY;
export const ENVIRONMENT_NAME = isProduction ? "Production" : isDemo ? "Demo" : "Development";

export const FRONT_END_URL = isProduction ? "https://app.validateidea.io" : isDemo ? "https://demo.validateidea.io" : "http://localhost:5173";



export const DEFAULT_PAGE = 'analytic';
