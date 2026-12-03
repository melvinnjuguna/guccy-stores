import { createAuthClient } from "better-auth/react";

// Same-origin by default; pass { baseURL } only if auth is served elsewhere.
export const authClient = createAuthClient();
