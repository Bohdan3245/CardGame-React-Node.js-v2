import { useEffect, useRef } from "react";
import { refreshAccessToken } from "./jwt";

export const useRefreshToken = (
  intervalMinutes: number = 1,
  enabled: boolean
) => {
  const timerID = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const refreshLoop = async () => {
      await refreshAccessToken();
      timerID.current = setTimeout(refreshLoop, intervalMinutes * 60 * 1000);
    };

    refreshLoop();

    return () => {
      if (timerID.current) clearTimeout(timerID.current);
    };
  }, [intervalMinutes, enabled]);
};
