import React from 'react';

const translations = {
    'Name': 'নাম',
    'Distance': 'দূরত্ব',
    'Size': 'আকার',
    'Speed': 'গতি',
    'Mercury': 'বুধ',
    'Venus': 'শুক্র',
    'Earth': 'পৃথিবী',
    'Mars': 'মঙ্গল',
    'Jupiter': 'বৃহস্পতি',
    'Saturn': 'শনি',
    'Uranus': 'ইউরেনাস',
    'Neptune': 'নেপচুন',
    'Sun': 'সূর্য',
    'Moon': 'চাঁদ'
};

export default function InfoPanel({ selected, onClose }) {
    if (!selected) return null;

    const translate = (text) => translations[text] || text;

    return (
        <div style={{
            position: 'absolute',
            top: '80px',
            right: '20px',
            background: 'linear-gradient(135deg, #FFD700, #FF69B4)',
            color: '#333',
            padding: '25px',
            borderRadius: '20px',
            width: '280px',
            fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif',
            border: '4px solid #FFF',
            boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
            animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}>
            <button
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: '-15px',
                    right: '-15px',
                    background: '#FF4500',
                    border: '3px solid #FFF',
                    color: 'white',
                    fontSize: '24px',
                    cursor: 'pointer',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                }}
            >
                &times;
            </button>
            <h2 style={{
                marginTop: 0,
                borderBottom: '2px dashed #FFF',
                paddingBottom: '10px',
                textAlign: 'center',
                fontSize: '28px',
                color: '#FFF',
                textShadow: '2px 2px 0px #FF4500'
            }}>
                🌟 {translate(selected.name)} 🌟
            </h2>
            <div style={{ marginTop: '15px', fontSize: '16px', lineHeight: '1.6' }}>
                <p style={{ marginBottom: '10px' }}>📝 {selected.description}</p>
                <p style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '10px' }}>
                    🤓 <strong>মজার তথ্য:</strong><br />
                    {selected.funFact}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px', fontSize: '14px' }}>
                    <div>🌡️ <strong>তাপমাত্রা:</strong><br />{selected.temperature}</div>
                    <div>🌑 <strong>উপগ্রহ:</strong><br />{selected.moons}</div>
                    <div>🚀 <strong>দূরত্ব:</strong><br />{selected.distance} AU</div>
                    <div>🌍 <strong>আকার:</strong><br />{selected.size} x পৃথিবী</div>
                </div>
            </div>
        </div>
    );
}
