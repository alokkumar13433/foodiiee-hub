import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { platingShowcase, galleryImages, galleryCategories } from '../data/gallery';
import '../styles/gallery.css';

function Lightbox({ images, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setCurrent((c) => (c - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setCurrent((c) => (c + 1) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onClose]);

  const img = images[current];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(0,0,0,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <button
        style={{ position: 'absolute', top: 20, right: 20, color: '#fff', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        onClick={onClose}
      >
        <X size={20} />
      </button>
      <button
        style={{ position: 'absolute', left: 20, color: '#fff', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        onClick={(e) => { e.stopPropagation(); setCurrent((c) => (c - 1 + images.length) % images.length); }}
      >
        <ChevronLeft size={22} />
      </button>
      <button
        style={{ position: 'absolute', right: 20, color: '#fff', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        onClick={(e) => { e.stopPropagation(); setCurrent((c) => (c + 1) % images.length); }}
      >
        <ChevronRight size={22} />
      </button>

      <motion.div
        key={current}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        style={{ maxWidth: '80vw', maxHeight: '80vh', textAlign: 'center' }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={img.src}
          alt={img.title}
          style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 12 }}
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=70'; }}
        />
        <div style={{ marginTop: 16, color: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, marginBottom: 4 }}>{img.title}</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>{img.restaurant} · {img.category}</div>
        </div>
        <div style={{ marginTop: 12, color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
          {current + 1} / {images.length}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [catFilter, setCatFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showcaseIdx, setShowcaseIdx] = useState(0);

  const filtered = catFilter === 'All' ? galleryImages : galleryImages.filter((g) => g.category === catFilter);

  const nextSlide = () => setShowcaseIdx((i) => (i + 1) % platingShowcase.length);
  const prevSlide = () => setShowcaseIdx((i) => (i - 1 + platingShowcase.length) % platingShowcase.length);

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div className="section-eyebrow" style={{ marginBottom: 8 }}>Visual Stories</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 400, letterSpacing: '-0.02em' }}>
            The <em style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Lookbook</em>
          </h1>
        </div>

        {/* Chef's Plating Showcase */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 4 }}>Chef's Craft</div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400 }}>Plating Showcase</h2>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-ghost btn-sm" onClick={prevSlide}>
                <ChevronLeft size={16} />
              </button>
              <button className="btn btn-ghost btn-sm" onClick={nextSlide}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="showcase-carousel">
            <AnimatePresence mode="wait">
              {platingShowcase.map((slide, i) =>
                i === showcaseIdx ? (
                  <motion.div
                    key={slide.id}
                    className="showcase-slide"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="showcase-image-wrap">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=70'; }}
                        loading="eager"
                      />
                    </div>
                    <div className="showcase-info">
                      <div className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>
                        {slide.restaurant}
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3vw, 42px)', color: '#fff', fontWeight: 400, marginBottom: 16, lineHeight: 1.1 }}>
                        {slide.title}
                      </h3>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                        {slide.description}
                      </p>
                      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{slide.chef}</div>
                    </div>
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>
            {/* Dots */}
            <div className="showcase-dots">
              {platingShowcase.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setShowcaseIdx(i)}
                  style={{
                    width: i === showcaseIdx ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: i === showcaseIdx ? 'var(--primary)' : 'rgba(255,255,255,0.3)',
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Dish Lookbook */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 4 }}>Browse All</div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400 }}>Dish Lookbook</h2>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {galleryCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCatFilter(c)}
                  style={{
                    padding: '7px 18px', borderRadius: 'var(--radius-pill)', fontSize: 13, fontWeight: 500,
                    background: catFilter === c ? 'var(--primary)' : 'var(--surface)',
                    color: catFilter === c ? '#fff' : 'var(--text-secondary)',
                    border: catFilter === c ? 'none' : '1.5px solid var(--border)',
                    transition: 'all 0.2s',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            className="gallery-grid"
            layout
          >
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="gallery-item"
                  onClick={() => setLightboxIndex(i)}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=60'; }}
                  />
                  <div className="gallery-item-overlay">
                    <div style={{ color: '#fff', fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 400 }}>{img.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12 }}>{img.restaurant}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
