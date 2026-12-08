import { useEffect, useState } from "react";

// The size of every page at scale 1, needed to lay out the whole document
// before any page is drawn.
export default function usePageSizes(pdf) {
  const [loaded, setLoaded] = useState({ pdf: null, sizes: null });

  useEffect(() => {
    if (!pdf) return undefined;

    let cancelled = false;
    const numbers = Array.from({ length: pdf.numPages }, (_, i) => i + 1);
    Promise.all(numbers.map((n) => pdf.getPage(n))).then((pages) => {
      if (cancelled) return;
      const sizes = pages.map((page) => {
        const { width, height } = page.getViewport({ scale: 1 });
        return { width, height };
      });
      setLoaded({ pdf, sizes });
    });

    return () => {
      cancelled = true;
    };
  }, [pdf]);

  return pdf && loaded.pdf === pdf ? loaded.sizes : null;
}
