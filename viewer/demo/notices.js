// The demo reads notices from the Django app in backend/ when it's running
// (`npm run dev` forwards /api to it). Without it, for example on GitHub
// Pages, it falls back to the made-up notices in samples/, without search.

export async function loadNotices() {
  try {
    const response = await fetch("/api/pdf/documents/");
    const type = response.headers.get("Content-Type") || "";
    if (response.ok && type.includes("application/json")) {
      const data = await response.json();
      return { notices: data.results, searchable: true };
    }
  } catch {
    // Backend not running; use the samples.
  }

  const base = import.meta.env.BASE_URL;
  const samples = await (await fetch(`${base}index.json`)).json();
  const notices = samples.map((sample) => ({
    id: sample.id,
    title: sample.title,
    uploadedAt: sample.date,
    pageCount: sample.pageCount,
    fileUrl: `${base}${sample.file}`,
  }));
  return { notices, searchable: false };
}

export async function searchNotices(query) {
  const response = await fetch(`/api/pdf/search/?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error(`Search failed (${response.status})`);
  }
  return (await response.json()).results;
}
