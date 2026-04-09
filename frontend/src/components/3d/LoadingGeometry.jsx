import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshWobbleMaterial } from '@react-three/drei';

export const LoadingGeometry = () => {
    const meshRef = useRef();

    useFrame(({ clock }) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = clock.getElapsedTime() * 0.5;
            meshRef.current.rotation.y = clock.getElapsedTime() * 0.8;
        }
    });

    return (
        <group>
            <ambientLight intensity={0.5} />
            <pointLight position={[5, 5, 5]} intensity={1.5} color="#ec4899" />
            <pointLight position={[-5, -5, -5]} intensity={1} color="#06b6d4" />
            <Icosahedron ref={meshRef} args={[1.2, 0]}>
                <MeshWobbleMaterial 
                    color="#09090b" 
                    emissive="#ec4899" 
                    emissiveIntensity={0.4}
                    wireframe 
                    factor={1} 
                    speed={2} 
                />
            </Icosahedron>
        </group>
    );
};
