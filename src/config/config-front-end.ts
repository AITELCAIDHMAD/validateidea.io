export const isDemo = window.location.hostname.includes('demo.bugrecorder.com');
export const isDevelopment = window.location.href.includes('localhost');
export const isProduction = window.location.href.includes('app.bugrecorder.com');
export const BASE_URL = isDevelopment ? "http://localhost:4000" : "https://api.bugrecorder.com";
/* eslint-disable @typescript-eslint/no-explicit-any */
export const TURNSTILE_SITE_KEY = (import.meta as unknown as { env: { VITE_TURNSTILE_SITE_KEY: string } })?.env?.VITE_TURNSTILE_SITE_KEY;
export const ENVIRONMENT_NAME = isProduction ? "Production" : isDemo ? "Demo" : "Development";

export const FRONT_END_URL = isProduction ? "https://app.bugrecorder.com" : isDemo ? "https://demo.bugrecorder.com" : "http://localhost:5173";



export const DEFAULT_PAGE = 'analytic';
