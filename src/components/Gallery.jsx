import './Gallery.css';

const images = [
  { src: '/images/gallery-1.png', alt: 'Mauritian Biryani' },
  { src: '/images/gallery-2.png', alt: 'Samosas and appetizers' },
  { src: '/images/gallery-3.png', alt: 'Dhal Puri' },
  { src: '/images/gallery-4.png', alt: 'Mauritian desserts' },
  { src: '/images/gallery-5.png', alt: 'Octopus curry' },
  { src: '/images/gallery-6.png', alt: 'Alouda drink' },
];

const Gallery = () => {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery__header">
          <p className="section-eyebrow">Visual Journey</p>
          <h2 className="section-title">Gallery</h2>
          <p className="section-description">
            A glimpse into our kitchen and the vibrant dishes that define the Mauritius Paradise experience.
          </p>
        </div>
        <div className="gallery__grid">
          {images.map((img, index) => (
            <div
              key={index}
              className={`gallery__item gallery__item--${index + 1}`}
            >
              <img src={img.src} alt={img.alt} className="gallery__image" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-label">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
