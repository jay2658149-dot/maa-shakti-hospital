import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function DnaHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 11;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const pointLight1 = new THREE.PointLight(0x5eead4, 2.2, 30);
    pointLight1.position.set(6, 6, 8);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x10b981, 1.8, 30);
    pointLight2.position.set(-6, -4, 6);
    scene.add(pointLight2);

    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    const sphereGeo = new THREE.SphereGeometry(0.24, 20, 20);
    const strandMatA = new THREE.MeshPhysicalMaterial({ color: 0x5eead4, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 });
    const strandMatB = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.9 });
    const rungMat = new THREE.MeshBasicMaterial({ color: 0x99f6e4, transparent: true, opacity: 0.45 });

    const pairs = 16;
    const radius = 1.65;
    const heightSpread = 0.48;

    for (let i = 0; i < pairs; i++) {
      const y = (i - pairs / 2) * heightSpread;
      const angle = i * 0.48;

      const nodeA = new THREE.Mesh(sphereGeo, strandMatA);
      nodeA.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      dnaGroup.add(nodeA);

      const nodeB = new THREE.Mesh(sphereGeo, strandMatB);
      nodeB.position.set(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius);
      dnaGroup.add(nodeB);

      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, radius * 2, 8), rungMat);
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -angle;
      dnaGroup.add(rung);
    }

    const energyRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.03, 16, 80),
      new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.35 })
    );
    energyRing.rotation.x = Math.PI / 2.6;
    scene.add(energyRing);

    const floaters: THREE.Mesh[] = [];
    const floaterGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const floaterMat = new THREE.MeshStandardMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.55, roughness: 0.2 });

    for (let i = 0; i < 10; i++) {
      const orb = new THREE.Mesh(floaterGeo, floaterMat);
      orb.position.set((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4);
      orb.userData = { speed: 0.5 + Math.random() * 0.8, offset: Math.random() * Math.PI * 2 };
      scene.add(orb);
      floaters.push(orb);
    }

    let targetRotX = 0.15;
    let targetRotY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetRotY = (e.clientX / window.innerWidth) * 2 - 1 ? ((e.clientX / window.innerWidth) * 2 - 1) * 0.6 : 0;
      targetRotX = ((e.clientY / window.innerHeight) * 2 - 1) * 0.35;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      if (!container.clientWidth || !container.clientHeight) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frame: number;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      dnaGroup.rotation.y += 0.012;
      dnaGroup.rotation.x += (targetRotX - dnaGroup.rotation.x) * 0.05;
      dnaGroup.rotation.z = Math.sin(t * 0.6) * 0.12 + targetRotY * 0.15;

      const pulse = 1 + Math.sin(t * 2) * 0.05;
      energyRing.scale.set(pulse, pulse, pulse);
      energyRing.rotation.z = t * 0.3;

      floaters.forEach((orb) => {
        orb.position.y += Math.sin(t * orb.userData.speed + orb.userData.offset) * 0.004;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] flex items-center justify-center">
      <div ref={containerRef} className="w-full h-full [&>canvas]:w-full [&>canvas]:h-full [&>canvas]:outline-none" />
      <div className="absolute bottom-4 right-5 px-3 py-1 rounded-full bg-black/25 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-emerald-100 pointer-events-none">
        Interactive 3D • Move Cursor
      </div>
    </div>
  );
}
