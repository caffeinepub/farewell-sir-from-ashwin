import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useState } from "react";
import { useGetAllPhotos } from "../hooks/useQueries";

const SEEDED_PHOTOS = [
  {
    src: "/assets/uploads/Screenshot_20260319-072243-display-0.png-1.png",
    label: "Ashwin with Vishal Sir",
  },
];

export function Gallery() {
  const { data: backendPhotos = [] } = useGetAllPhotos();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxLabel, setLightboxLabel] = useState("");
  const [current, setCurrent] = useState(0);

  const allPhotos = [
    ...SEEDED_PHOTOS,
    ...backendPhotos.map((src) => ({ src, label: "Class Memory" })),
  ];

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + allPhotos.length) % allPhotos.length),
    [allPhotos.length],
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % allPhotos.length),
    [allPhotos.length],
  );

  const openLightbox = (src: string, label: string) => {
    setLightboxSrc(src);
    setLightboxLabel(label);
  };

  return (
    <section id="gallery" className="py-28 px-6 bg-icy-blue-dark">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 section-reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Photo Gallery 📸
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Cherished Memories
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>
        <div className="relative section-reveal">
          <div className="relative overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {allPhotos.map((photo, i) => (
                <div
                  key={photo.src}
                  className="min-w-full flex justify-center px-4"
                >
                  <button
                    type="button"
                    className="relative cursor-zoom-in rounded-2xl overflow-hidden border-2 border-gold shadow-gold w-full"
                    style={{ maxWidth: 560 }}
                    onClick={() => openLightbox(photo.src, photo.label)}
                    data-ocid={`gallery.item.${i + 1}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.label}
                      className="w-full object-cover hover:scale-105 transition-transform duration-500"
                      style={{ maxHeight: 420 }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white text-sm font-medium text-left">
                        {photo.label}
                      </p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
          {allPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                data-ocid="gallery.pagination_prev"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 bg-white/90 rounded-full p-2 shadow-md hover:bg-gold hover:text-white transition-all"
                aria-label="Previous photo"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={next}
                data-ocid="gallery.pagination_next"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 bg-white/90 rounded-full p-2 shadow-md hover:bg-gold hover:text-white transition-all"
                aria-label="Next photo"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <div className="flex justify-center gap-2 mt-6">
            {allPhotos.map((photo, i) => (
              <button
                type="button"
                key={photo.src}
                onClick={() => setCurrent(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? "bg-gold scale-125" : "bg-gold/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {lightboxSrc && (
        <dialog
          open
          aria-label="Photo lightbox"
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 w-full h-full max-w-full max-h-full border-0"
          data-ocid="gallery.modal"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
            onClick={() => setLightboxSrc(null)}
            data-ocid="gallery.close_button"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <img
            src={lightboxSrc}
            alt={lightboxLabel}
            className="max-w-full max-h-[90vh] rounded-xl shadow-2xl"
          />
        </dialog>
      )}
    </section>
  );
}
