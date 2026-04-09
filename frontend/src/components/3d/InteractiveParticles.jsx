import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const InteractiveParticles = ({ count = 2000, color = "#06b6d4" }) => {
    const points = useRef();
    const mouse = useRef([0, 0]);

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const xFactor = -50 + Math.random() * 100;
            const yFactor = -50 + Math.random() * 100;
            const zFactor = -50 + Math.random() * 100;
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
        }
        return temp;
    }, [count]);

    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame((state) => {
        // Update mouse position
        mouse.current = [
            (state.mouse.x * state.viewport.width) / 2,
            (state.mouse.y * state.viewport.height) / 2
        ];

        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
            t = particle.t += speed / 2;
            const a = Math.cos(t) + Math.sin(t * 1) / 10;
            const b = Math.sin(t) + Math.cos(t * 2) / 10;
            const s = Math.cos(t);
            
            // Interaction logic
            particle.mx += (mouse.current[0] - particle.mx) * 0.01;
            particle.my += (mouse.current[1] - particle.my) * 0.01;

            dummy.position.set(
                (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            );
            dummy.scale.set(s, s, s);
            dummy.rotation.set(s * 5, s * 5, s * 5);
            dummy.updateMatrix();
            points.current.setMatrixAt(i, dummy.matrix);
        });
        points.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={points} args={[null, null, count]}>
            <dodecahedronGeometry args={[0.15, 0]} />
            <meshPhongMaterial color={color} />
        </instancedMesh>
    );
};
