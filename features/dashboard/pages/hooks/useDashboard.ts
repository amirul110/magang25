"use client";
import { useEffect, useState } from "react";

export function useDashboard() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setIsLoading(true);

        const res = await fetch("/api/admin/dashboard");
        const json = await res.json();

        // 🔑 PENTING
        setData(json.data);

      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return { data, isLoading };
}
