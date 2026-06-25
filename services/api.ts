/**
 * Customer portal API client (existing backend).
 * Kept separate from the Worker API — see services/workerApi.ts.
 */
export { default as api, getApiErrorMessage } from "@/lib/axios";
