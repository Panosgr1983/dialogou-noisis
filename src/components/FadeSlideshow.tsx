import { useEffect, useState } from "react";

/**
 * FadeSlideshow — δύο εικόνες που εναλλάσσονται με απαλό fade in/out.
 *
 * - Σεβασμός στο prefers-reduced-motion: δείχνει μόνο την πρώτη, χωρίς κίνηση.
 * - Παύση όταν η καρτέλα είναι κρυφή (document.hidden) → δεν σπαταλά CPU.
 * - Προφόρτωση της δεύτερης εικόνας ώστε το πρώτο fade να μη «τρεμοπαίζει».
 */
export function FadeSlideshow({
  images,
  alt,
  intervalMs = 5000,
  className = "",
}: {
  images: { src: string; alt?: string }[];
  alt: string;
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [reduce, setReduce] = useState(false);

  // prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // εναλλαγή
  useEffect(() => {
    if (reduce || images.length < 2) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [reduce, images.length, intervalMs]);

  // προφόρτωση όλων
  useEffect(() => {
    images.forEach((im) => {
      const img = new Image();
      img.src = im.src;
    });
  }, [images]);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-secondary/40 ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="relative aspect-[2/3] w-full">
        {images.map((im, i) => (
          <img
            key={im.src}
            src={im.src}
            alt={im.alt ?? alt}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out"
            style={{
              opacity: i === index ? 1 : 0,
              transitionDuration: reduce ? "0ms" : undefined,
            }}
          />
        ))}
      </div>

      {/* Δείκτες (μόνο αν υπάρχουν >1 εικόνες) */}
      {images.length > 1 && !reduce && (
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Εικόνα ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
