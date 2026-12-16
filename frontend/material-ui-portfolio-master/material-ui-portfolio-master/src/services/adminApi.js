
const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://127.0.0.1:8000";

export async function initializeCsrf() {
  const url = `${API_BASE_URL}/api/analytics/csrf/`;

  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });

  const responseText = await response.text();

  let data;

  try {
    data = JSON.parse(responseText);
  } catch {
    console.error("CSRF URL:", url);
    console.error("HTTP status:", response.status);
    console.error("Response:", responseText.slice(0, 500));

    throw new Error(
      `CSRF endpoint returned invalid JSON. HTTP ${response.status}. Check the browser console.`
    );
  }

  if (!response.ok) {
    throw new Error(data.error || "Could not initialize security token.");
  }

  if (!data.csrfToken) {
    throw new Error("CSRF token is missing from the response.");
  }

  return data.csrfToken;
}

export async function adminRequest(endpoint, options = {}) {
  const method = (options.method || "GET").toUpperCase();

  const headers = {
    Accept: "application/json",
    ...(options.headers || {}),
  };

  const isFormData =
    typeof FormData !== "undefined" &&
    options.body instanceof FormData;

  // Add JSON Content-Type only when the body is not FormData.
  if (options.body && !isFormData && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  // Initialize CSRF for requests that modify data.
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    const csrfToken = await initializeCsrf();
    headers["X-CSRFToken"] = csrfToken;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    method,
    headers,
    credentials: "include",
  });

  // Handle empty responses, including successful DELETE requests.
  const responseText = await response.text();

  let result = {};

  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { detail: responseText };
    }
  }

  if (!response.ok) {
    const error = new Error(
      result.error ||
      result.detail ||
      `Request failed with status ${response.status}.`
    );

    error.status = response.status;
    error.data = result;

    throw error;
  }

  return result;
}

export { API_BASE_URL };
