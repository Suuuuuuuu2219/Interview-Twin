import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

export const FloatingGeometry = ({ color = "#8b5cf6", position = [0, 0, 0] }) => {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = t * 0.2;
            meshRef.current.rotation.y = t * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2} position={position}>
            <mesh ref={meshRef}>
                <octahedronGeometry args={[1, 0]} />
                <MeshDistortMaterial 
                    color={color}
                    speed={2}
                    distort={0.4}
                    roughness={0}
                    metalness={1}
                />
            </mesh>
            {/* Inner wireframe glow */}
            <mesh scale={1.2}>
                <octahedronGeometry args={[1, 0]} />
                <meshPhongMaterial 
                    color={color} 
                    wireframe 
                    transparent 
                    opacity={0.3} 
                    emissive={color}
                    emissiveIntensity={0.5}
                />
            </mesh>
        </Float>
    );
};
