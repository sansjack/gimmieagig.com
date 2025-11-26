import { PUBLIC_SERVER_URL } from "$env/static/public";
import { createAuthClient } from "better-auth/svelte";
import { polarClient } from "@polar-sh/better-auth";

export const authClient = createAuthClient({
	baseURL: PUBLIC_SERVER_URL,
	plugins: [polarClient()],
});
