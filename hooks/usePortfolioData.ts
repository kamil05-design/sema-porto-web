"use client";

import { useCallback, useSyncExternalStore } from "react";
import { INITIAL_PORTFOLIO_DATA } from "@/data/mockPortfolio";
import {
  PORTFOLIO_UPDATED_EVENT,
  STORAGE_KEY,
  portfolioService,
} from "@/services/portfolioService";

function subscribePortfolio(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === STORAGE_KEY) {
      callback();
    }
  };
  const onVisibility = () => {
    if (document.visibilityState === "visible") {
      callback();
    }
  };

  window.addEventListener(PORTFOLIO_UPDATED_EVENT, callback);
  window.addEventListener("storage", onStorage);
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    window.removeEventListener(PORTFOLIO_UPDATED_EVENT, callback);
    window.removeEventListener("storage", onStorage);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

function getServerSnapshot() {
  return INITIAL_PORTFOLIO_DATA;
}

export function usePortfolioData() {
  const data = useSyncExternalStore(
    subscribePortfolio,
    portfolioService.getPortfolioSnapshot,
    getServerSnapshot
  );

  const refresh = useCallback(async () => {
    window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATED_EVENT));
  }, []);

  return { data, isHydrated: true, refresh };
}
