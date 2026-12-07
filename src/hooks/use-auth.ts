"use client";

import { useCallback, useEffect, useState } from "react";
import { clearSession, getAccessToken, isAuthenticated } from "@/lib/auth";

export function useAuth() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(isAuthenticated());
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setAuthed(false);
  }, []);

  return {
    isAuthenticated: authed,
    token: typeof window !== "undefined" ? getAccessToken() : null,
    logout,
  };
}
