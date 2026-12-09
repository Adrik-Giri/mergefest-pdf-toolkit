import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { beforeEach, expect, it, vi } from "vitest";

import PdfThumbnail from "../src/PdfThumbnail.jsx";
import { loadDocument } from "../src/pdfjs.js";
import { fakePdf, loadingTask } from "./fakePdf.js";

vi.mock("../src/pdfjs.js", () => ({ loadDocument: vi.fn() }));

beforeEach(() => {
  loadDocument.mockReset();
});

it("draws the first page at the given width", async () => {
  const pdf = fakePdf([{ width: 595, height: 842 }]);
  loadDocument.mockImplementation(() => loadingTask(pdf));

  render(<PdfThumbnail url="/notice.pdf" width={100} />);

  expect(await screen.findByLabelText("Page 1")).toHaveStyle({ width: "100px", height: "141px" });
  // The canvas shows up before the page is drawn on it, so wait for the draw.
  await waitFor(() => expect(pdf.pages[0].render).toHaveBeenCalled());
});

it("shows another page if asked", async () => {
  const pdf = fakePdf([
    { width: 595, height: 842 },
    { width: 842, height: 595 },
  ]);
  loadDocument.mockImplementation(() => loadingTask(pdf));

  render(<PdfThumbnail url="/notice.pdf" page={2} width={100} />);

  expect(await screen.findByLabelText("Page 2")).toHaveStyle({ height: "70px" });
});

it("shows a placeholder when the PDF can't be opened", async () => {
  loadDocument.mockImplementation(() => loadingTask(new Error("Missing PDF")));

  render(<PdfThumbnail url="/missing.pdf" />);

  expect(await screen.findByText("PDF")).toBeInTheDocument();
});
