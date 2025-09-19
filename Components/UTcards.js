'use client'
import utsData from '../Assets/assets';
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function UTCards() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '34px',
      margin: '32px 0',
      padding: '0 18px',
      background: 'transparent'
    }}>
      {utsData.map((ut, idx) => (
        <Link
          key={ut.name}
          href={`/ut/${ut.slug}`}
          style={{ textDecoration: 'none' }}
        >
          {/* Outer wrapper (gradient border) */}
          <div
            style={{
              borderRadius: '20px',
              padding: '3px', // thickness of border
              background: hoveredIdx === idx
                ? 'linear-gradient(135deg, #e47f30, #e9b945)'
                : 'linear-gradient(135deg, #e9b945, #f6e5a3)',
              transition: 'all 0.25s ease',
              transform: hoveredIdx === idx ? 'translateY(-6px) scale(1.035)' : 'none',
              boxShadow: hoveredIdx === idx
                ? "0 10px 30px rgba(228,127,48,0.28), 0 2px 18px rgba(155, 118, 31, 0.3)"
                : "0 4px 14px rgba(228,127,48,0.15)",
            }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Inner card */}
            <div style={{
              borderRadius: '17px',
              background: 'rgba(255,245,230,0.98)',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <Image
                src={ut.image}
                alt={ut.name}
                width={300}
                height={200}
                style={{
                  width: '100%',
                  height: '160px',
                  objectFit: 'cover',
                  display: 'block',
                  borderRadius: '17px 17px 0 0'
                }}
              />
              {/* UT name bar restored (your original look) */}
              <div style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '100%',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.70rem',
                fontWeight: '900',
                color: '#fff',
                background: 'rgba(33,30,19,0.33)', // same overlay as before
                fontFamily: "'Montserrat', 'Merriweather', serif",
                letterSpacing: '1px',
                textShadow: '0 3px 14px rgba(0,0,0,0.22), 0 1px 8px rgba(0,0,0,0.17)',
                borderTopLeftRadius: '13px',
                borderTopRightRadius: '13px'
              }}>
                {ut.name}
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}





