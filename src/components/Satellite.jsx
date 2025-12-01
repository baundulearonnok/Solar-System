import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';

export default function Satellite({ name, size, distance, speed, startAngle = 0, texture }) {
    const satelliteRef = useRef();
    const satelliteGroupRef = useRef();

    // Load texture if provided
    const textureMap = texture ? useLoader(TextureLoader, texture) : null;

    useFrame(({ clock }) => {
        const elapsed = clock.getElapsedTime();

        // Orbit around the parent planet
        if (satelliteGroupRef.current) {
            const angle = elapsed * speed + startAngle;
            satelliteGroupRef.current.position.x = Math.cos(angle) * distance;
            satelliteGroupRef.current.position.z = Math.sin(angle) * distance;
        }

        // Satellite rotation
        if (satelliteRef.current) {
            satelliteRef.current.rotation.y += 0.02;
        }
    });

    return (
        <group ref={satelliteGroupRef}>
            <mesh ref={satelliteRef}>
                <sphereGeometry args={[size, 16, 16]} />
                {textureMap ? (
                    <meshStandardMaterial map={textureMap} />
                ) : (
                    <meshStandardMaterial color="#888888" />
                )}
            </mesh>
        </group>
    );
}
