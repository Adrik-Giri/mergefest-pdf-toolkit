import React from "react";

import { ZOOM_STEPS } from "./layout.js";

export default function Toolbar({
  page,
  pageCount,
  scale,
  downloadUrl,
  onPrevious,
  onNext,
  onZoomIn,
  onZoomOut,
}) {
  const ready = pageCount > 0;

  return (
    <div className="ptk-toolbar">
      <button
        type="button"
        className="ptk-button"
        onClick={onPrevious}
        disabled={!ready || page <= 1}
        aria-label="Previous page"
        title="Previous page"
      >
        ‹
      </button>
      <span className="ptk-page-number">{ready ? `${page} / ${pageCount}` : "–"}</span>
      <button
        type="button"
        className="ptk-button"
        onClick={onNext}
        disabled={!ready || page >= pageCount}
        aria-label="Next page"
        title="Next page"
      >
        ›
      </button>

      <span className="ptk-spacer" />

      <button
        type="button"
        className="ptk-button"
        onClick={onZoomOut}
        disabled={!ready || scale <= ZOOM_STEPS[0]}
        aria-label="Zoom out"
        title="Zoom out"
      >
        −
      </button>
      <span className="ptk-zoom">{ready ? `${Math.round(scale * 100)}%` : ""}</span>
      <button
        type="button"
        className="ptk-button"
        onClick={onZoomIn}
        disabled={!ready || scale >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
        aria-label="Zoom in"
        title="Zoom in"
      >
        +
      </button>

      {downloadUrl && (
        <a className="ptk-button ptk-download" href={downloadUrl} download>
          Download
        </a>
      )}
    </div>
  );
}
