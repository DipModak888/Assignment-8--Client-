import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({ plugins: [jwtClient()] });

export const { signIn, signUp, signOut, useSession } = authClient;

/** Short-lived JWT for calling the Express API. */
export async function getToken(): Promise<string | null> {
  const { data } = await authClient.token();
  return data?.token ?? null;
}
