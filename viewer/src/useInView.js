import { useEffect, useState } from "react";

// True once the element has come near the screen, and stays true after that.
export default function useInView(ref, rootMargin = "200px") {
  const [inView, setInView] = useState(typeof IntersectionObserver === "undefined");

  useEffect(() => {
    if (inView || !ref.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setInView(true);
      },
      { rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, inView, rootMargin]);

  return inView;
}
