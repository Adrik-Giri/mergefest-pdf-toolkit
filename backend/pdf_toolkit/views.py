from functools import wraps

from django.conf import settings
from django.http import FileResponse, Http404, JsonResponse
from django.shortcuts import get_object_or_404
from django.urls import reverse
from django.utils.text import slugify
from django.views.decorators.http import require_GET

from .models import Document
from .search import search_pages

LIST_LIMIT = 50


def login_required_if_set(view):
    """Apps that only show documents to logged-in users set PDF_TOOLKIT_LOGIN_REQUIRED."""

    @wraps(view)
    def wrapper(request, *args, **kwargs):
        if getattr(settings, "PDF_TOOLKIT_LOGIN_REQUIRED", False):
            if not request.user.is_authenticated:
                return JsonResponse({"error": "Log in to see documents."}, status=401)
        return view(request, *args, **kwargs)

    return wrapper


def document_json(document):
    return {
        "id": document.pk,
        "title": document.title,
        "uploadedAt": document.uploaded_at.isoformat(),
        "pageCount": document.page_count,
        "fileUrl": reverse("pdf_toolkit:document-file", args=[document.pk]),
    }


@require_GET
@login_required_if_set
def document_list(request):
    documents = Document.objects.all()[:LIST_LIMIT]
    return JsonResponse({"results": [document_json(d) for d in documents]})


@require_GET
@login_required_if_set
def document_detail(request, pk):
    document = get_object_or_404(Document, pk=pk)
    return JsonResponse(document_json(document))


@require_GET
@login_required_if_set
def document_file(request, pk):
    document = get_object_or_404(Document, pk=pk)
    try:
        f = document.file.open("rb")
    except FileNotFoundError:
        raise Http404("The file for this document is missing.") from None
    filename = f"{slugify(document.title) or 'document'}.pdf"
    return FileResponse(f, content_type="application/pdf", filename=filename)


@require_GET
@login_required_if_set
def search(request):
    query = request.GET.get("q", "")
    hits = search_pages(query)
    return JsonResponse(
        {
            "query": query,
            "results": [
                {"document": document_json(hit.document), "page": hit.page, "snippet": hit.snippet}
                for hit in hits
            ],
        }
    )
