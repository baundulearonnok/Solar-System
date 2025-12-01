import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import SolarSystem from './components/SolarSystem';
import InfoPanel from './components/InfoPanel';

const facts = [
  "সূর্য এত বড় যে এর ভেতরে প্রায় ১৩ লক্ষ পৃথিবী এঁটে যাবে! 🌞",
  "বুধ গ্রহের এক বছর পৃথিবীর ৮৮ দিনের সমান! 🏃",
  "শুক্র গ্রহ সৌরজগতের সবচেয়ে উজ্জ্বল গ্রহ! ✨",
  "মঙ্গলে অলিম্পাস মনস নামে সৌরজগতের সবচেয়ে বড় আগ্নেয়গিরি আছে! 🌋",
  "বৃহস্পতি গ্রহের ৬৭টি চাঁদ আছে! 🌕",
  "শনি গ্রহের বলয় বরফ আর পাথর দিয়ে তৈরি! ❄️",
  "ইউরেনাস গ্রহটি কাত হয়ে ঘোরে! 🙃",
  "নেপচুন সূর্য থেকে সবচেয়ে দূরে অবস্থিত! 🥶"
];

function App() {
  const [selected, setSelected] = useState(null);
  const [factIndex, setFactIndex] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setFactIndex((prev) => (prev + 1) % facts.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSelect = (obj) => {
    setSelected(obj);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', position: 'relative', overflow: 'hidden' }}>
      {/* Top Banner */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        padding: '10px 20px',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        zIndex: 10,
        fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif',
        fontSize: '18px'
      }}>
        <span style={{ marginRight: '10px' }}>💫</span>
        <span><strong>জানেন কি?</strong> {facts[factIndex]}</span>
        <span style={{ marginLeft: '10px' }}>✨</span>
      </div>

      {/* Left Panel - How to Explore */}
      <div style={{
        position: 'absolute',
        top: '80px',
        left: '20px',
        background: 'rgba(30, 30, 60, 0.8)',
        padding: '20px',
        borderRadius: '15px',
        color: 'white',
        zIndex: 10,
        width: '220px',
        fontFamily: 'sans-serif',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h3 style={{ margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
          🎮 কিভাবে দেখবেন
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', lineHeight: '2' }}>
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>🖱️ ড্র্যাগ করে ঘোরান</li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>🔍 জুম করতে স্ক্রল করুন</li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>👆 গ্রহ ও চাঁদে ক্লিক করুন</li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>🎯 রিসেট করতে ডাবল ক্লিক</li>
        </ul>
      </div>

      <Canvas camera={{ position: [0, 20, 40], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 0]} intensity={2} />
        <SolarSystem onSelect={handleSelect} />
        <Stars radius={300} depth={60} count={20000} factor={7} saturation={0} fade />
        <OrbitControls enableZoom={true} />
      </Canvas>

      <InfoPanel selected={selected} onClose={() => setSelected(null)} />

      {/* Footer */}
      <div style={{
        position: 'absolute',
        bottom: 10,
        right: 20,
        color: 'rgba(255,255,255,0.5)',
        pointerEvents: 'none',
        fontSize: '12px',
        fontFamily: 'sans-serif'
      }}>
        Solar System Explorer v1.0 🚀
      </div>
    </div>
  );
}

export default App;
