"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DOCUMENT_CATEGORIES } from "@/lib/validations";

const CATEGORY_LABELS: Record<string, string> = {
  accounts_receivable_aging: "Accounts Receivable Aging Report",
  sample_invoice: "Sample Invoice",
  certificate_of_incorporation: "Certificate of Incorporation",
  voided_check: "Voided Check",
  bank_statement: "Bank Statement",
  other: "Other",
};

type Doc = {
  id: string;
  filename: string;
  category: string;
  mimeType: string;
  size: number;
  createdAt: string;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DocumentsClient() {
  const [documents, setDocuments] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>(DOCUMENT_CATEGORIES[0]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/documents");
      const json = await res.json();
      if (res.ok) setDocuments(json.documents);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  async function uploadFile(file: File) {
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category);
      const res = await fetch("/api/documents", { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Upload failed.");
        return;
      }
      setDocuments((prev) => [json.document, ...prev]);
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    const prev = documents;
    setDocuments((d) => d.filter((doc) => doc.id !== id));
    const res = await fetch(`/api/documents/${id}`, { method: "DELETE" });
    if (!res.ok) setDocuments(prev);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-white border border-navy-100 p-6">
        <label htmlFor="category" className="block text-sm font-medium text-navy-700 mb-1.5">
          Document type
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full sm:w-80 rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          {DOCUMENT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`mt-4 rounded-2xl border-2 border-dashed p-10 text-center transition-colors cursor-pointer ${
            dragActive ? "border-teal-400 bg-teal-50" : "border-navy-100"
          }`}
          onClick={() => inputRef.current?.click()}
        >
          <p className="font-medium text-navy">
            {uploading ? "Uploading…" : "Drag & drop a file, or click to browse"}
          </p>
          <p className="mt-1 text-xs text-muted">PDF, PNG, JPG, WEBP, DOC, DOCX, XLS, XLSX — up to 15MB</p>
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadFile(file);
              e.target.value = "";
            }}
          />
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </div>

      <div className="rounded-2xl bg-white border border-navy-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-navy-100">
          <h2 className="font-display font-bold text-navy">Uploaded files</h2>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-muted">Loading…</p>
        ) : documents.length === 0 ? (
          <p className="p-6 text-sm text-muted">No documents uploaded yet.</p>
        ) : (
          <ul className="divide-y divide-navy-50">
            {documents.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between gap-4 px-6 py-4">
                <div className="min-w-0">
                  <p className="font-medium text-navy truncate">{doc.filename}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {CATEGORY_LABELS[doc.category] ?? doc.category} &middot; {formatSize(doc.size)} &middot;{" "}
                    {new Date(doc.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a href={`/api/documents/${doc.id}`} className="text-sm font-medium text-teal-600 hover:underline">
                    Download
                  </a>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="text-sm font-medium text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
