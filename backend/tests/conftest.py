from pathlib import Path

import pytest
from django.core.files import File

from pdf_toolkit.extraction import index_document
from pdf_toolkit.models import Document

SAMPLES = Path(__file__).resolve().parents[2] / "samples"


@pytest.fixture(autouse=True)
def media_root(settings, tmp_path):
    settings.MEDIA_ROOT = tmp_path / "media"


@pytest.fixture
def add_sample(db):
    """Add one of the PDFs in samples/ as an indexed document."""

    def add(name, title=None):
        path = SAMPLES / name
        document = Document(title=title or path.stem)
        with path.open("rb") as f:
            document.file.save(path.name, File(f), save=True)
        index_document(document)
        return document

    return add
