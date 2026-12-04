const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function parseJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Eroare server (${response.status})`);
  }
  return data;
}

export async function fetchCategorii() {
  const response = await fetch(`${API_URL}/categorii`);
  return parseJson(response);
}

export async function fetchProduse({ q = "", categorieId = "" } = {}) {
  const params = new URLSearchParams();
  if (q.trim()) params.set("q", q.trim());
  if (categorieId) params.set("categorie_id", categorieId);

  const queryString = params.toString();
  const url = `${API_URL}/produse${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url);
  return parseJson(response);
}

export async function fetchProdusById(id) {
  const response = await fetch(`${API_URL}/produse/${id}`);
  return parseJson(response);
}

export async function createProdus(produs) {
  const response = await fetch(`${API_URL}/produse`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(produs),
  });
  return parseJson(response);
}

export async function updateProdus(id, payload) {
  const response = await fetch(`${API_URL}/produse/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJson(response);
}

export async function deleteProdus(id) {
  const response = await fetch(`${API_URL}/produse/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `Eroare la ștergere (${response.status})`);
  }
}