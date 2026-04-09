import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, MeshWobbleMaterial, Float } from '@react-three/drei';

export const ScannerCube = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.y = t * 0.5;
            meshRef.current.rotation.z = t * 0.2;
        }
    });

    return (
        <Float speed={3} rotationIntensity={1} floatIntensity={2}>
            <Box args={[1.5, 1.5, 1.5]} ref={meshRef}>
                <MeshWobbleMaterial 
                    attach="material" 
                    color="#10b981" 
                    factor={0.4} 
                    speed={1} 
                    roughness={0}
                    metalness={0.8}
                    transparent
                    opacity={0.8}
                />
            </Box>
            {/* Outline wireframe */}
            <Box args={[1.6, 1.6, 1.6]}>
                <meshPhongMaterial color="#06b6d4" wireframe />
            </Box>
        </Float>
    );
};
