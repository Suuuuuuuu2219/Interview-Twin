import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const WaveformSphere = ({ active = false }) => {
    const materialRef = useRef();
    const sphereRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        
        if (sphereRef.current) {
            sphereRef.current.rotation.y = time * (active ? 0.8 : 0.2);
            sphereRef.current.rotation.x = time * (active ? 0.5 : 0.1);
        }

        if (materialRef.current) {
            // Smoothly interpolate between active (high distortion/speed) and idle
            materialRef.current.distort = THREE.MathUtils.lerp(
                materialRef.current.distort,
                active ? 0.8 : 0.2,
                0.1
            );
            materialRef.current.speed = THREE.MathUtils.lerp(
                materialRef.current.speed,
                active ? 6 : 1.5,
                0.1
            );
            
            // Pulse color
            const targetColor = active ? new THREE.Color("#ec4899") : new THREE.Color("#06b6d4");
            const targetEmissive = active ? new THREE.Color("#ef4444") : new THREE.Color("#0ea5e9");
            
            materialRef.current.color.lerp(targetColor, 0.05);
            if (materialRef.current.emissive) {
                materialRef.current.emissive.lerp(targetEmissive, 0.05);
            }
        }
    });

    return (
        <group>
            <ambientLight intensity={0.5} />
            <directionalLight position={[2, 5, 2]} intensity={2} color="#8b5cf6" />
            <pointLight position={[-2, -2, 2]} intensity={3} color="#06b6d4" />
            
            <Sphere ref={sphereRef} args={[1, 128, 128]} scale={2}>
                <MeshDistortMaterial 
                    ref={materialRef}
                    color="#06b6d4"
                    attach="material"
                    distort={0.2}
                    speed={1.5}
                    roughness={0.1}
                    metalness={0.9}
                    wireframe={active}
                    emissive="#0ea5e9"
                    emissiveIntensity={0.6}
                />
            </Sphere>
        </group>
    );
};
