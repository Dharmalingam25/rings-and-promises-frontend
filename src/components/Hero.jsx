import { useEffect, useRef, useState } from 'react';
import './Hero.css';
import heroImage from '../assets/hero-bouquet.jpg';

export default function Hero() {
  const imageRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero relative overflow-hidden">
      <div className="hero-inner">
        <h1 className="hero-title">Rings &amp; Promises</h1>
        <p className="hero-subtext">
          Weddings and celebrations, planned with care — from the first promise to the final dance.
        </p>

        <div
          ref={imageRef}
          className={`hero-image-frame shadow-xl ${isVisible ? 'is-visible' : ''}`}
        >
          <img
            src={heroImage}
            alt="Scenic wedding venue landscape"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
