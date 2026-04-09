import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';

export const DataSphere = () => {
    const sphereRef = useRef();

    useFrame(({ clock }) => {
        if (sphereRef.current) {
            sphereRef.current.rotation.y = clock.getElapsedTime() * 0.15;
            sphereRef.current.rotation.z = clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Stars radius={50} depth={50} count={500} factor={4} saturation={0} fade speed={0.5} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} color="#06b6d4" />
            <pointLight position={[-5, -5, -5]} intensity={2} color="#8b5cf6" />
            <group ref={sphereRef}>
                <Sphere args={[1.5, 64, 64]}>
                    <MeshDistortMaterial 
                        color="#0f172a" 
                        attach="material" 
                        distort={0.3} 
                        speed={1.5} 
                        roughness={0.2} 
                        metalness={0.8}
                        emissive="#06b6d4"
                        emissiveIntensity={0.2}
                        wireframe
                    />
                </Sphere>
            </group>
        </Float>
    );
};
