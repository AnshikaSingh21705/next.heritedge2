'use client';

import { useState } from 'react';
import Link from 'next/link';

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
      {/* Header with Home link */}
      <div
        style={{
          padding: '15px 20px',
          background: '#fff3cd',
          borderBottom: '2px solid #f6c343',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          href="/"
          style={{
            padding: '8px 16px',
            background: '#0070f3',
            color: 'white',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1rem',
          }}
        >
          🏠 Home
        </Link>

        <h1
          style={{
            flex: 1,
            textAlign: 'center',
            margin: 0,
            fontSize: '1.8rem',
            fontWeight: '700',
            color: '#664d03',
          }}
        >
          🏛 VR Experience
        </h1>

        <div style={{ width: '90px' }} />
      </div>

      {/* Monument buttons */}
      <div
        style={{
          padding: '10px',
          background: '#f0f0f0',
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        {monuments.map((m) => (
          <button
            key={m.file}
            onClick={() => setSrc(`/vr/${m.file}`)}
            style={{
              margin: '0 8px',
              padding: '10px 18px',
              cursor: 'pointer',
              borderRadius: '8px',
              border: '2px solid #0070f3',
              backgroundColor: src.includes(m.file) ? '#0070f3' : 'white',
              color: src.includes(m.file) ? 'white' : '#0070f3',
              fontWeight: '600',
            }}
          >
            {m.name}
          </button>
        ))}
      </div>

      {/* VR iframe */}
      <iframe
        src={src}
        style={{ flexGrow: 1, border: 'none' }}
        allowFullScreen
        title="VR Experience"
      />
    </div>
  );
}






