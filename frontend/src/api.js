// Toate cererile HTTP trec prin această funcție comună.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (!res.ok) {
    // API-ul propriu răspunde cu { error: "..." }
    const body = await res.json().catch(() => ({}));
    const error = new Error(body.error || `Eroare server: ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.status === 204 ? null : res.json();
}

export function fetchInterventii() {
  return request("/interventii");
}

export function createInterventie(interventie) {
  return request("/interventii", {
    method: "POST", body: JSON.stringify(interventie),
  });
}

export function updateInterventie(id, changes) {
  return request(`/interventii/${encodeURIComponent(id)}`, {
    method: "PATCH", body: JSON.stringify(changes),
  });
}

export function deleteInterventie(id) {
  return request(`/interventii/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function fetchInterventie(id, options = {}) {
  return request(`/interventii/${encodeURIComponent(id)}`, options);
}

export function fetchSisteme() {
  return request("/sisteme");
}
