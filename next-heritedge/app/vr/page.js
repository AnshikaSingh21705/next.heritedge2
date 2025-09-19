'use client';

import { useState } from 'react';

const monuments = [
  { name: 'Qutub Minar', file: 'qutub-minar.html' },
  { name: 'Red Fort', file: 'red-fort.html' },
  { name: 'Jama Masjid', file: 'jama-masjid.html' },
  { name: 'Akshardham', file: 'akshardham.html' },
];

export default function VRPage() {
  const [src, setSrc] = useState('/vr/qutub-minar.html');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div style={{ padding: '10px', background: '#f0f0f0' }}>
        {monuments.map((m) => (
          <button
            key={m.file}
            onClick={() => setSrc(`/vr/${m.file}`)}
            style={{
              marginRight: 10,
              padding: '10px 20px',
              cursor: 'pointer',
              backgroundColor: src.includes(m.file) ? '#0070f3' : '#ccc',
              color: src.includes(m.file) ? 'white' : 'black',
            }}
          >
            {m.name}
          </button>
        ))}
      </div>
      <iframe
        src={src}
        style={{ flexGrow: 1, border: 'none' }}
        allowFullScreen
        title="VR Experience"
      />
    </div>
  );
}

