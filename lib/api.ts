export interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  subcategories: string | null;
  sort_order: number | null;
}

export interface ApiExpert {
  id: number;
  category_id: number;
  rank: number | null;
  name: string;
  slug: string;
  sub_category: string | null;
  books: string | null;
  credentials: string | null;
  social_proof: string | null;
  website: string | null;
  instagram: string | null;
  image_url: string | null;
  categories?: {
    id: number;
    name: string;
    slug: string;
  } | null;
}

function getApiBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/$/, "");
  if (!raw) {
    throw new Error(
      "Missing NEXT_PUBLIC_API_URL environment variable"
    );
  }
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}${path}`;

  let response: Response;
  try {
    response = await fetch(url, { signal, cache: "no-store" });
  } catch (err) {
    if ((err as Error).name === "AbortError") {
      throw err;
    }
    const detail = err instanceof Error ? err.message : "Network error";
    const origin =
      typeof window !== "undefined" ? window.location.origin : "server";
    const errorName = err instanceof Error ? err.name : typeof err;
    console.warn(
      `[API] Network/CORS error fetching ${url} (origin: ${origin}) — ${errorName}: ${detail}. ` +
        "If the API URL works directly in the browser, this usually means CORS blocked the request (missing Access-Control-Allow-Origin or failed OPTIONS preflight). Check the DevTools Network tab for the OPTIONS/GET status.",
      { url, origin, errorName, errorMessage: detail }
    );
    throw new Error(`Failed to connect to API (${url}): ${detail}`);
  }

  if (!response.ok) {
    const statusLabel = `${response.status}${
      response.statusText ? ` ${response.statusText}` : ""
    }`;
    let detail = `Request failed with status ${statusLabel}`;
    let rawBody: unknown = null;

    try {
      const text = await response.text();
      if (text) {
        try {
          const parsed = JSON.parse(text);
          rawBody = parsed;
          if (parsed && typeof parsed.error === "string") {
            detail = parsed.error;
          }
        } catch {
          rawBody = text;
          detail = text.slice(0, 200);
        }
      }
    } catch {
      // Ignore body read failures on error responses.
    }

    console.warn(
      `[API] HTTP ${statusLabel} from ${url}: ${detail}`,
      {
        url,
        status: response.status,
        statusText: response.statusText,
        body: rawBody,
      }
    );

    throw new Error(`API error (${statusLabel}): ${detail}`);
  }

  return response.json() as Promise<T>;
}

export function getCategories(signal?: AbortSignal): Promise<ApiCategory[]> {
  return request<ApiCategory[]>("/api/categories", signal);
}

export function getExperts(
  categorySlug?: string,
  signal?: AbortSignal
): Promise<ApiExpert[]> {
  const query = categorySlug
    ? `?category=${encodeURIComponent(categorySlug)}`
    : "";
  return request<ApiExpert[]>(`/api/experts${query}`, signal);
}

export function getExpertBySlug(
  slug: string,
  signal?: AbortSignal
): Promise<ApiExpert> {
  return request<ApiExpert>(`/api/experts/${encodeURIComponent(slug)}`, signal);
}
