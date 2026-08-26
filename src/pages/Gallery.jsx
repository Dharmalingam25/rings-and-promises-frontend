import { useState } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Gallery.css';

const galleryModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif,heic}', {
  eager: true,
  import: 'default'
});

const images = Object.values(galleryModules);

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const openLightbox = (index) => setActiveIndex(index);
  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  const showNext = () => setActiveIndex((prev) => (prev + 1) % images.length);

  return (
    <section className="gallery-page relative overflow-hidden">
      <div className="gallery-header relative z-10">
        <span className="eyebrow">Our Work</span>
        <h1>Moments We've Captured</h1>
        <p>A glimpse into the celebrations we've had the honor of bringing to life.</p>
      </div>

      {images.length === 0 ? (
        <p className="gallery-empty">Gallery photos coming soon.</p>
      ) : (
        <div className="gallery-masonry relative z-10">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className="gallery-item group"
              onClick={() => openLightbox(index)}
            >
              <img src={src} alt={`Event highlight ${index + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {activeIndex !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <FiX />
          </button>

          <button
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>

          <img
            src={images[activeIndex]}
            alt={`Event highlight ${activeIndex + 1}`}
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
