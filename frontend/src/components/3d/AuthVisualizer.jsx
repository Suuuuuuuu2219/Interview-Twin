import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';

export const AuthVisualizer = () => {
    const meshRef = useRef();
    
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.cos(t / 4) / 4;
            meshRef.current.rotation.y = Math.sin(t / 4) / 4;
            meshRef.current.rotation.z = Math.sin(t / 1.5) / 10;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere args={[1, 100, 100]} scale={1.8}>
                <MeshDistortMaterial
                    color="#06b6d4"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0}
                    metalness={1}
                />
            </Sphere>
            <Sphere args={[1, 100, 100]} scale={2.2} ref={meshRef}>
                <meshPhongMaterial
                    color="#8b5cf6"
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </Sphere>
        </Float>
    );
};
