import { fallbackPortfolio } from "@/data/fallbackPortfolio";

const SERVER_API_BASE =
  process.env.LARAVEL_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export const CLIENT_API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

/**
 * Fetches unified portfolio data from Laravel API with graceful fallback
 * so SSR and production builds work reliably even if the API is temporarily down.
 */
export async function getPortfolioData() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    const res = await fetch(`${SERVER_API_BASE}/api/portfolio`, {
      cache: "no-store",
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`Laravel API returned ${res.status}`);
    }

    const json = await res.json();
    if (!json?.profile || !Array.isArray(json?.projects) || !Array.isArray(json?.skills)) {
      throw new Error("Incomplete portfolio payload");
    }

    return {
      ...json,
      source: "laravel",
    };
  } catch {
    return {
      ...fallbackPortfolio,
      source: "fallback",
    };
  }
}

export async function submitContactMessage(payload) {
  const res = await fetch(`${CLIENT_API_BASE}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data?.message || "Failed to send message");
    error.status = res.status;
    error.errors = data?.errors || null;
    throw error;
  }

  return data;
}
