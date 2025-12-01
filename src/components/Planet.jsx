import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';

export default function Planet({ size, distance, color, speed, name, onSelect, children, startAngle = 0, hasRing, texture }) {
    const planetRef = useRef();
    const planetGroupRef = useRef();

    // Load texture if provided
    const textureMap = texture ? useLoader(TextureLoader, texture) : null;

    useFrame(({ clock }) => {
        const elapsed = clock.getElapsedTime();

        // Orbit around the sun
        if (planetGroupRef.current) {
            const angle = elapsed * speed + startAngle;
            planetGroupRef.current.position.x = Math.cos(angle) * distance;
            planetGroupRef.current.position.z = Math.sin(angle) * distance;
        }

        // Planet rotation
        if (planetRef.current) {
            planetRef.current.rotation.y += 0.01;
        }
    });

    return (
        <group>
            {/* Orbit line - Static at center - Dotted and Visible */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[distance - 0.1, distance + 0.1, 128]} />
                <meshBasicMaterial
                    color="#666666"
                    transparent
                    opacity={0.6}
                    wireframe
                />
            </mesh>

            {/* Moving Planet Group */}
            <group ref={planetGroupRef}>
                <mesh
                    ref={planetRef}
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect && onSelect({ name, distance, size, speed });
                    }}
                >
                    <sphereGeometry args={[size, 32, 32]} />
                    {textureMap ? (
                        <meshStandardMaterial map={textureMap} />
                    ) : (
                        <meshStandardMaterial color={color} />
                    )}
                </mesh>

                {/* Saturn Ring */}
                {hasRing && (
                    <mesh rotation={[Math.PI / 2.5, 0, 0]}>
                        <ringGeometry args={[size * 1.4, size * 2.2, 64]} />
                        <meshStandardMaterial
                            color="#c678dd"
                            side={2}
                            transparent
                            opacity={0.8}
                        />
                    </mesh>
                )}

                {children}
            </group>
        </group>
    );
}
