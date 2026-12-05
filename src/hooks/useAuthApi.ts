"use client";

import { useCallback } from "react";
import { api, ApiError } from "@/lib/utils";
import { getToken, useSession } from "@/lib/auth-client";

type Options = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown };

/** Current user plus a `call` helper that attaches a fresh JWT to every request. */
export function useAuthApi() {
  const { data, isPending } = useSession();

  const call = useCallback(async function <T>(path: string, options: Options = {}) {
    const token = await getToken();
    if (!token) throw new ApiError("Please sign in again.", 401);
    return api<T>(path, { ...options, token });
  }, []);

  return { user: data?.user ?? null, isPending, call };
}
