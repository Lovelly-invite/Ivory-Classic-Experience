import React, { useState, useEffect } from 'react';
import { CONFIG } from '../config';
import './Cover.css';

interface CoverProps {
  isOpened: boolean;
  onOpen: () => void;
}

export const Cover: React.FC<CoverProps> = ({ isOpened, onOpen }) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (isOpened) {
      setTimeout(() => setHidden(true), 1000);
    }
  }, [isOpened]);

  if (hidden) return null;

  return (
    <div className={`cover-container bg-pattern ${isOpened ? 'cover-hidden' : ''}`}>
      <div className="cover-content">
        <div className="subtitle">The Wedding Of</div>
        <h1 className="couple-names serif" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
          {CONFIG.namaPria.split(' ')[0]} <span className="ampersand" style={{ fontSize: '2.5rem' }}>&</span> {CONFIG.namaWanita.split(' ')[0]}
        </h1>
        <div className="details-value serif">{CONFIG.hariTanggalDisplay}</div>
        
        <p className="guest-greeting" style={{ marginTop: '40px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <div className="guest-name serif" style={{ fontSize: '1.5rem', margin: '10px 0 30px' }}>
          Tamu Undangan
        </div>
        
        <button className="btn" onClick={onOpen}>
          Buka Undangan
        </button>
      </div>
    </div>
  );
};
