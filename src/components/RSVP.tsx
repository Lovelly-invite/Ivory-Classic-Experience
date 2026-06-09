
import { CONFIG } from '../config';

export const RSVP: React.FC = () => {
  return (
    <div className="section section-dark" id="rsvp">
      <div className="section-subtitle">Kehadiran & Doa</div>
      <h2 className="section-title serif">Konfirmasi Kehadiran</h2>
      
      <div className="rsvp-form">
        <form onSubmit={(e) => { e.preventDefault(); alert('Terima kasih atas konfirmasinya!'); }}>
          <div className="form-group">
            <label>Nama Lengkap</label>
            <input type="text" required placeholder="Masukkan nama Anda" />
          </div>
          <div className="form-group">
            <label>Konfirmasi Kehadiran</label>
            <select required>
              <option value="Hadir">Ya, Saya akan hadir</option>
              <option value="Tidak Hadir">Maaf, saya tidak bisa hadir</option>
            </select>
          </div>
          <div className="form-group">
            <label>Jumlah Tamu</label>
            <select required>
              <option value="1">1 Orang</option>
              <option value="2">2 Orang</option>
            </select>
          </div>
          <div className="form-group">
            <label>Ucapan & Doa (Opsional)</label>
            <textarea placeholder="Tuliskan doa untuk kedua mempelai..."></textarea>
          </div>
          <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>Kirim Konfirmasi</button>
        </form>
      </div>

      <div style={{ marginTop: '80px' }}>
        <div className="section-subtitle">Tanda Kasih</div>
        <h2 className="section-title serif" style={{ fontSize: '2rem' }}>Wedding Gift</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Doa restu Anda merupakan karunia yang sangat berarti bagi kami. <br/> Namun jika Anda ingin memberikan tanda kasih, dapat melalui:</p>
        
        <div className="bank-container">
          {CONFIG.rekening.map((rek, idx) => (
            <div className="bank-card" key={idx}>
              <div className="bank-name">{rek.bank}</div>
              <div className="bank-rek">{rek.noRek}</div>
              <div className="bank-owner">a.n. {rek.atasNama}</div>
              <button 
                className="btn" 
                onClick={() => {
                  navigator.clipboard.writeText(rek.noRek);
                  alert('Nomor rekening disalin!');
                }}
              >
                Salin No. Rekening
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
