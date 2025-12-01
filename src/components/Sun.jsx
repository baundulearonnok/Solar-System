import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';

export default function Sun({ onSelect }) {
  const sunRef = useRef();

  // Load Sun texture
  const sunTexture = useLoader(TextureLoader, '/textures/sun.png');

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001;
    }
  });

  return (
    <mesh
      ref={sunRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect && onSelect({
          name: 'Sun',
          distance: 0,
          size: 109,
          speed: 0,
          description: "সূর্য আমাদের সৌরজগতের কেন্দ্রবিন্দু। এটি একটি বিশাল জ্বলন্ত নক্ষত্র যা আমাদের আলো ও তাপ দেয়।",
          funFact: "সূর্যের ভেতরে প্রায় ১৩ লক্ষ পৃথিবী এঁটে যাবে!",
          temperature: "৫,৫০০°সে (পৃষ্ঠ) / ১.৫ কোটি°সে (কেন্দ্রে)",
          moons: 0
        });
      }}
    >
      <sphereGeometry args={[2.5, 32, 32]} />
      <meshStandardMaterial
        map={sunTexture}
        emissive="#FDB813"
        emissiveIntensity={1.5}
      />
    </mesh>
  );
}
