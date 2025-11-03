// src/api.js
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

export async function uploadFileToBackend(file) {
  const form = new FormData();
  form.append("files", file); // backend accepts 'files' list; we send single file

  const res = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Upload failed");
  }
  return res.json();
}

export async function listUploadedFiles() {
  const res = await fetch(`${API_BASE}/files`);
  if (!res.ok) {
    throw new Error("Failed to fetch file list");
  }
  return res.json(); // expected: { files: ["slide1.txt", ...] } or array
}

export async function deleteUploadedFile(filename) {
  const res = await fetch(`${API_BASE}/files/${encodeURIComponent(filename)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Delete failed");
  return res.json();
}

export async function triggerGeneratePPT() {
  const res = await fetch(`${API_BASE}/generate`, {
    method: "POST",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Generate failed");
  }
  return res.json(); // expected message
}
