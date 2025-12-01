import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Moon({ size, distance, color, speed, parentName, onSelect }) {
    const moonRef = useRef();
    const orbitRef = useRef();

    useFrame(({ clock }) => {
        const elapsed = clock.getElapsedTime();

        if (orbitRef.current) {
            const angle = elapsed * speed;
            orbitRef.current.rotation.y = angle; // Rotate the group
        }
    });

    return (
        <group ref={orbitRef}>
            {/* If this is a child of Earth, distance is relative to Earth */}
            <mesh
                ref={moonRef}
                position={[distance, 0, 0]}
                onClick={(e) => {
                    e.stopPropagation();
                    onSelect && onSelect({ name: 'Moon', distance, size, speed });
                }}
            >
                <sphereGeometry args={[size, 32, 32]} />
                <meshStandardMaterial color={color} />
            </mesh>
        </group>
    );
}
