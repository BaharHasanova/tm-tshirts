import { useEffect, useMemo, useState } from "react";
import TShirtVisual from "./TShirtVisual.jsx";

export default function ProductModal({ product, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const images = useMemo(() => product?.gallery ?? (product?.image ? [product.image] : []), [product]);
  const hasGallery = images.length > 1;

  const showImage = (direction) => {
    if (!hasGallery) return;
    setActiveImage((current) => (current + direction + images.length) % images.length);
  };

  useEffect(() => {
    setActiveImage(0);
    setTouchStart(null);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") showImage(-1);
      if (event.key === "ArrowRight") showImage(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose, images.length, hasGallery]);

  if (!product) return null;

  const visibleProduct = { ...product, image: images[activeImage] ?? product.image };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/62 p-3 backdrop-blur-md sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <button className="absolute inset-0 cursor-default" type="button" aria-label="Close details" onClick={onClose} />
      <div className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[34px] bg-white shadow-2xl md:grid-cols-[1.05fr_.95fr]">
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/88 text-xl font-black text-ink shadow-lg transition hover:bg-ink hover:text-white"
        >
          x
        </button>

        <div
          className="relative min-h-[320px] overflow-hidden bg-bone md:min-h-[620px]"
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={(event) => {
            if (touchStart === null) return;
            const distance = touchStart - event.changedTouches[0].clientX;
            if (Math.abs(distance) > 42) showImage(distance > 0 ? 1 : -1);
            setTouchStart(null);
          }}
        >
          <TShirtVisual key={visibleProduct.image} product={visibleProduct} />

          {hasGallery && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => showImage(-1)}
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/86 text-xl font-black text-ink shadow-lg backdrop-blur transition hover:bg-ink hover:text-white"
              >
                {"<"}
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => showImage(1)}
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/86 text-xl font-black text-ink shadow-lg backdrop-blur transition hover:bg-ink hover:text-white"
              >
                {">"}
              </button>

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink/62 px-3 py-2 shadow-lg backdrop-blur">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`Show image ${index + 1}`}
                    onClick={() => setActiveImage(index)}
                    className={`h-2.5 rounded-full transition ${
                      activeImage === index ? "w-8 bg-white" : "w-2.5 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>

              <div className="absolute left-4 top-4 rounded-full bg-white/86 px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-ink shadow-sm backdrop-blur">
                {activeImage + 1} / {images.length}
              </div>
            </>
          )}
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 lg:p-10">
          <div className="inline-flex rounded-full bg-ink px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-white">
            {product.tag}
          </div>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-ink sm:text-5xl">{product.name}</h2>
          <p className="mt-4 text-base leading-8 text-ink/65">{product.description}</p>

          <div className="mt-8 grid gap-3 text-sm">
            <DetailRow label="Fit" value="Oversized" />
            <DetailRow label="Material" value="Premium cotton" />
            <DetailRow label="Collection" value={product.tag} />
          </div>

          <div className="mt-8">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-ink/40">Available colors</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <span key={color} className="rounded-full border border-ink/10 px-4 py-2 text-sm font-bold text-ink/70">
                  {color}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="mt-10 w-full rounded-full bg-carpet px-6 py-4 text-base font-black text-white shadow-redglow transition hover:-translate-y-0.5 hover:bg-ink focus:outline-none focus:ring-4 focus:ring-carpet/20"
          >
            I'm Interested
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-ink/[0.04] px-4 py-3">
      <span className="font-bold text-ink/45">{label}</span>
      <span className="font-black text-ink">{value}</span>
    </div>
  );
}
