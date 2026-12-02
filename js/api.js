import { API_URL } from "./config.js";

export async function getMembers() {
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error(`Error al obtener los socios (${res.status})`);
  }
  return res.json();
}

export async function createMember(member) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(member),
  });
  if (!res.ok) {
    throw new Error(`Error al inscribir el socio (${res.status})`);
  }
  return res.json();
}

export async function deleteMember(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(`Error al eliminar el socio (${res.status})`);
  }
  return res.json();
}