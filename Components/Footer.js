export default function Footer() {
  return (
    <footer style={{
      width: '100%',
      background: 'rgba(28, 33, 48, 0.82)', // Deep blue-black, strong transparency
      color: '#FFD166', // Gold for key elements
      fontFamily: "'Merriweather', 'Montserrat', serif",
      padding: '32px 0 18px 0',
      textAlign: 'center',
      borderTop: '3.5px solid #FFD166',
      marginTop: '46px',
      boxShadow: '0 -3px 24px rgba(44,41,11,0.21)'
    }}>
      <div style={{
        fontSize: '1.32rem',
        fontWeight: 'bold',
        color: '#FFD166', // Gold
        marginBottom: '12px',
        letterSpacing: '1.5px',
        textShadow: '0 2px 8px #404040'
      }}>
        HeritEdge © {new Date().getFullYear()}
      </div>
      <div style={{
        fontSize: '1.13rem',
        color: '#fff',  // Pure white for subtitle
        lineHeight: '1.8',
        fontWeight: '600',
        textShadow: '0 2px 14px #3e3e3e'
      }}>
        Showcasing the Rich Heritage of Indian Union Territories
      </div>
      <div style={{
        marginTop: '17px',
        fontSize: '1.09rem',
        color: '#FFD166', // Gold for important info
        fontWeight: '500',
        letterSpacing: '1px',
        textShadow: '0 2px 10px #292929'
      }}>
        Smart India Hackathon Project &nbsp;|&nbsp; Created by Student Developers &nbsp;|&nbsp; All Rights Reserved
      </div>
    </footer>
  );
}