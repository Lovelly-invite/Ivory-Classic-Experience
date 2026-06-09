
import { CONFIG } from '../config';

export const Gallery: React.FC = () => {
  // Use placeholders if gallery is empty
  const images = CONFIG.fotoGaleri.length > 0 ? CONFIG.fotoGaleri : [
    { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'Prewedding 1' },
    { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'Prewedding 2' },
    { url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'Prewedding 3' },
  ];

  return (
    <div className="section bg-pattern">
      <div className="section-subtitle">Momen Bahagia</div>
      <h2 className="section-title serif">Galeri Foto</h2>
      
      <div className="gallery-grid">
        {images.map((img, idx) => (
          <div className="gallery-item" key={idx}>
            <img src={img.url} alt={`Gallery ${idx + 1}`} />
            <div className="gallery-caption serif">{img.caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
