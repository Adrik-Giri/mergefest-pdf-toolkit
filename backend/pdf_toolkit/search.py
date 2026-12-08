import re
from dataclasses import dataclass

from .models import Document, Page

MIN_QUERY_LENGTH = 2
SNIPPET_RADIUS = 80


@dataclass
class Hit:
    document: Document
    page: int
    snippet: str


def search_pages(query, limit=20):
    """Find pages whose text contains the query, newest documents first."""
    query = " ".join(query.split())
    if len(query) < MIN_QUERY_LENGTH:
        return []

    pages = (
        Page.objects.filter(text__icontains=query)
        .select_related("document")
        .order_by("-document__uploaded_at", "-document_id", "number")[:limit]
    )
    return [Hit(page.document, page.number, make_snippet(page.text, query)) for page in pages]


def make_snippet(text, query, radius=SNIPPET_RADIUS):
    match = re.search(re.escape(query), text, re.IGNORECASE)
    if match is None:
        return " ".join(text[: radius * 2].split())

    start = max(match.start() - radius, 0)
    end = min(match.end() + radius, len(text))
    snippet = " ".join(text[start:end].split())
    if start > 0:
        snippet = "…" + snippet
    if end < len(text):
        snippet += "…"
    return snippet
