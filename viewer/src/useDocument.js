import { useEffect, useState } from "react";

import { loadDocument } from "./pdfjs.js";

const NOTHING = { pdf: null, error: null };

export default function useDocument(url) {
  const [loaded, setLoaded] = useState({ url: null, ...NOTHING });

  useEffect(() => {
    if (!url) return undefined;

    let cancelled = false;
    const task = loadDocument(url);
    task.promise.then(
      (pdf) => {
        if (!cancelled) setLoaded({ url, pdf, error: null });
      },
      (error) => {
        if (!cancelled) setLoaded({ url, pdf: null, error });
      },
    );

    return () => {
      cancelled = true;
      task.destroy();
    };
  }, [url]);

  // Until the new URL has loaded, don't hand out the previous document.
  return loaded.url === url ? loaded : NOTHING;
}
