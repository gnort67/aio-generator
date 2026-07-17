const BASE_URL = "https://api.api-ninjas.com";

class ApiNinjasError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiNinjasError";
    this.status = status;
  }
}

/**
 * Fetch random user profiles from API Ninjas (v2/randomuser, free tier).
 * https://api.api-ninjas.com/v2/randomuser
 */
export async function fetchRandomUsers({ apiKey, count = 1, gender = "any", minAge, maxAge, locale }) {
  if (!apiKey) throw new ApiNinjasError("missing_api_key", 401);

  const params = new URLSearchParams();
  params.set("count", String(Math.min(Math.max(count, 1), 30)));
  if (gender && gender !== "any") params.set("gender", gender);
  if (minAge !== undefined) params.set("min_age", String(minAge));
  if (maxAge !== undefined) params.set("max_age", String(maxAge));
  if (locale) params.set("locale", locale);

  let res;
  try {
    res = await fetch(`${BASE_URL}/v2/randomuser?${params.toString()}`, {
      headers: { "X-Api-Key": apiKey },
    });
  } catch {
    throw new ApiNinjasError("network_error", 0);
  }

  if (!res.ok) {
    let msg = "api_error";
    try {
      const body = await res.json();
      msg = body?.error || body?.message || msg;
    } catch {
      /* ignore parse error */
    }
    throw new ApiNinjasError(msg, res.status);
  }

  const data = await res.json();
  return Array.isArray(data) ? data : data?.data || [];
}

/**
 * Fetch a random image (binary JPEG) from API Ninjas (v1/randomimage, free tier).
 * Returns an object URL string usable directly in <img src>.
 * https://api.api-ninjas.com/v1/randomimage
 */
export async function fetchRandomImage({ apiKey, category, width = 640, height = 480 }) {
  if (!apiKey) throw new ApiNinjasError("missing_api_key", 401);

  const params = new URLSearchParams();
  if (category && category !== "any") params.set("category", category);
  params.set("width", String(Math.min(Math.max(width, 1), 5000)));
  params.set("height", String(Math.min(Math.max(height, 1), 5000)));

  let res;
  try {
    res = await fetch(`${BASE_URL}/v1/randomimage?${params.toString()}`, {
      headers: { "X-Api-Key": apiKey, Accept: "image/jpg" },
    });
  } catch {
    throw new ApiNinjasError("network_error", 0);
  }

  if (!res.ok) {
    let msg = "api_error";
    try {
      const body = await res.json();
      msg = body?.error || body?.message || msg;
    } catch {
      /* ignore */
    }
    throw new ApiNinjasError(msg, res.status);
  }

  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export { ApiNinjasError };
