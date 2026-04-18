// ─── Auth Hook ───────────────────────────────────────────────────────────────
// Wraps Internet Identity for login/logout state management.

import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const { identity, loginStatus, isAuthenticated, login, clear } =
    useInternetIdentity();

  const isLoading = loginStatus === "logging-in";

  return {
    identity,
    isAuthenticated,
    isLoading,
    loginStatus,
    login,
    logout: clear,
  };
}
