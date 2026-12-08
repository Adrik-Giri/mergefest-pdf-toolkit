import { describe, expect, it } from "vitest";

import { currentPage, fitWidth, layoutPages, pagesNear, zoomIn, zoomOut } from "../src/layout.js";

const A4 = { width: 595, height: 842 };

describe("layoutPages", () => {
  it("stacks pages with a gap above, between and below", () => {
    expect(layoutPages([A4, A4], 1, 10)).toEqual([
      { top: 10, width: 595, height: 842 },
      { top: 862, width: 595, height: 842 },
    ]);
  });

  it("scales and rounds down", () => {
    const [page] = layoutPages([A4], 1.5);
    expect(page.width).toBe(892);
    expect(page.height).toBe(1263);
  });

  it("handles pages of different sizes", () => {
    const landscape = { width: 842, height: 595 };
    const layout = layoutPages([A4, landscape, A4], 1, 10);
    expect(layout.map((box) => box.top)).toEqual([10, 862, 1467]);
  });
});

describe("currentPage", () => {
  const layout = layoutPages([A4, A4, A4], 1, 10);

  it("is the first page at the top", () => {
    expect(currentPage(layout, 0, 600)).toBe(1);
  });

  it("changes once a page passes a third of the way down", () => {
    expect(currentPage(layout, 600, 600)).toBe(1);
    expect(currentPage(layout, 700, 600)).toBe(2);
  });

  it("is the last page when scrolled to the bottom", () => {
    const bottom = layout[2].top + layout[2].height + 10 - 600;
    expect(currentPage(layout, bottom, 600)).toBe(3);
  });

  it("is the first page when everything fits on screen", () => {
    expect(currentPage(layoutPages([A4, A4], 0.5), 0, 2000)).toBe(1);
  });

  it("is 1 for an empty layout", () => {
    expect(currentPage([], 0, 600)).toBe(1);
  });
});

describe("pagesNear", () => {
  const layout = layoutPages(Array(10).fill(A4), 1, 10);

  it("includes a screen above and below", () => {
    expect(pagesNear(layout, 0, 600)).toEqual([1, 2]);
    expect(pagesNear(layout, 4000, 600)).toEqual([4, 5, 6, 7]);
  });

  it("is empty for an empty layout", () => {
    expect(pagesNear([], 0, 600)).toEqual([]);
  });
});

describe("zoom", () => {
  it("steps up and down", () => {
    expect(zoomIn(1)).toBe(1.25);
    expect(zoomOut(1)).toBe(0.75);
  });

  it("snaps an in-between scale to the next step", () => {
    expect(zoomIn(1.1)).toBe(1.25);
    expect(zoomOut(1.1)).toBe(1);
  });

  it("stops at the ends", () => {
    expect(zoomIn(4)).toBe(4);
    expect(zoomOut(0.5)).toBe(0.5);
  });

  it("fits the width, within the zoom limits", () => {
    expect(fitWidth(595, 619, 12)).toBe(1);
    expect(fitWidth(595, 100)).toBe(0.5);
    expect(fitWidth(100, 5000)).toBe(4);
  });
});
