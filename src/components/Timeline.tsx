
import { CONFIG } from '../config';

export const Timeline: React.FC = () => {
  return (
    <div className="section section-dark">
      <div className="section-subtitle">Kisah Cinta Kami</div>
      <h2 className="section-title serif">Our Journey</h2>
      
      <div className="timeline-container">
        {CONFIG.timeline.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-year">{item.tahun}</div>
            <h3 className="timeline-heading serif">{item.judul}</h3>
            <p className="timeline-desc">{item.cerita}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
