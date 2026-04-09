import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

export const NetworkMatrix = () => {
    const pointsRef = useRef();
    
    // Generate random points in a sphere
    const count = 2000;
    const positions = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const radius = 5;
        for (let i = 0; i < count; i++) {
            const phi = Math.acos(2 * Math.random() - 1);
            const theta = 2 * Math.PI * Math.random();
            const r = radius * Math.pow(Math.random(), 1 / 3);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    }, []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (pointsRef.current) {
            pointsRef.current.rotation.y = t * 0.1;
            pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.2;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <Points positions={positions} ref={pointsRef}>
                <PointMaterial
                    transparent
                    color="#06b6d4"
                    size={0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </Float>
    );
};
