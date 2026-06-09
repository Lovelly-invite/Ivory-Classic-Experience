
import { CONFIG } from '../config';
import './InvitationCard.css';

export const InvitationCard: React.FC = () => {
  const scrollToRSVP = () => {
    document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="card-container bg-pattern">
      <div className="invitation-card">
        {/* Decorative Borders */}
        <div className="card-border">
          <div className="corner corner-tl"></div>
          <div className="corner corner-tr"></div>
          <div className="corner corner-bl"></div>
          <div className="corner corner-br"></div>
        </div>

        {/* Left Panel */}
        <div className="card-panel">
          <div className="subtitle">Undangan Pernikahan</div>
          
          <h1 className="couple-names serif">{CONFIG.namaPria.split(' ')[0]} <br /> {CONFIG.namaPria.split(' ').slice(1).join(' ')}</h1>
          <div className="ampersand serif">&</div>
          <h1 className="couple-names serif">{CONFIG.namaWanita.split(' ')[0]} <br /> {CONFIG.namaWanita.split(' ').slice(1).join(' ')}</h1>

          <p className="quote">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya."
          </p>
        </div>

        {/* Right Panel */}
        <div className="card-panel right-panel">
          <div className="details-section">
            <div className="details-label">Tanggal Pernikahan</div>
            <div className="details-value serif">{CONFIG.hariTanggalDisplay}</div>
          </div>

          <div className="details-section">
            <div className="details-label">Akad Nikah</div>
            <div className="details-value serif">{CONFIG.jamAkad}</div>
          </div>

          <div className="details-section">
            <div className="details-label">Resepsi</div>
            <div className="details-value serif">{CONFIG.jamResepsi}</div>
          </div>

          <div className="details-section">
            <div className="details-label">Lokasi</div>
            <div className="details-value serif">{CONFIG.namaTempatResepsi}</div>
            <div className="details-sub">{CONFIG.alamatResepsi}</div>
          </div>

          <div className="rsvp-button-wrapper">
            <button className="rsvp-btn" onClick={scrollToRSVP}>Konfirmasi Kehadiran</button>
          </div>

          <div className="footer-text">
            Tradisi Dalam Harmoni
          </div>
        </div>
      </div>
    </div>
  );
};
