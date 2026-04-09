import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

export const AIGlowingOrb = ({ color = "#8b5cf6" }) => {
    const sphereRef = useRef(null);

    useFrame((state) => {
        if (sphereRef.current) {
            sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        }
    });

    return (
        <Sphere ref={sphereRef} args={[1, 64, 64]} scale={2.2}>
            <MeshDistortMaterial 
                color={color}
                attach="material"
                distort={0.5}
                speed={2}
                roughness={0.2}
                metalness={0.8}
                emissive={color}
                emissiveIntensity={0.4}
            />
        </Sphere>
    );
};
