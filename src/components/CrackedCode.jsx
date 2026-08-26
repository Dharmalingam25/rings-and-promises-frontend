import { useEffect, useState } from 'react';
import './CrackedCode.css';

const slideModules = import.meta.glob('/src/assets/slideshow/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP,avif}', {
  eager: true,
  import: 'default'
});

const slides = Object.values(slideModules);

export default function CrackedCode() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000); // Changed to 5 seconds (5000ms)

    return () => clearInterval(interval);
  }, []);

  if (slides.length === 0) {
    return null;
  }

  return (
    <section className="cracked-code relative overflow-hidden">
      <div className="cracked-code-inner">
        <h2 className="cracked-code-title">We've perfected the art of celebration.</h2>
        <p className="cracked-code-subtext">
          Every detail, from the venue to the final farewell, handled by people who care as much
          about your day as you do.
        </p>

        <div className="slideshow-frame shadow-xl">
          {slides.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Event highlight ${index + 1}`}
              className={`slideshow-image ${index === activeIndex ? 'is-active' : ''}`}
            />
          ))}

          {slides.length > 1 && (
            <div className="slideshow-dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  className={`slideshow-dot ${index === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
