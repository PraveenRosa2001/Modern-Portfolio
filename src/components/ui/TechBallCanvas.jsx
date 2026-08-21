import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import * as THREE from 'three';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { getTechSvg } from '../../lib/techSvgIcons';

export default function TechBallCanvas({ frontIcon, backIcon, color = '#7C5CFF' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 120;
    const height = currentMount.clientHeight || 120;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 3.1;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    if (renderer.outputColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    currentMount.appendChild(renderer.domElement);

    // High quality lighting highlighting facets & crystal structure
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xa78bfa, 0.8);
    dirLight2.position.set(-4, -3, -3);
    scene.add(dirLight2);

    // Group for rotation and floating
    const group = new THREE.Group();
    scene.add(group);

    // 1. Faceted Icosahedron Ball (matte white/crystal facets)
    const geometry = new THREE.IcosahedronGeometry(1.15, 1);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.08,
      flatShading: true,
      polygonOffset: true,
      polygonOffsetFactor: -1
    });
    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);

    // 2. Helper to create decal texture directly from crisp SVG
    const createDecalTexture = (techName) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      const texture = new THREE.CanvasTexture(canvas);
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.colorSpace = THREE.SRGBColorSpace;

      const svgString = getTechSvg(techName);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();

      img.onload = () => {
        ctx.clearRect(0, 0, 512, 512);
        // Draw icon large across the facet surface
        ctx.drawImage(img, 24, 24, 464, 464);
        texture.needsUpdate = true;
        URL.revokeObjectURL(url);
      };
      img.src = url;

      return texture;
    };

    const frontTexture = createDecalTexture(frontIcon || 'React.js');
    const backTexture = createDecalTexture(backIcon || frontIcon || 'C#');

    // 3. Project Decals directly onto the icosahedron mesh facets
    const decalScale = new THREE.Vector3(1.48, 1.48, 1.48);

    // Front Decal (projected along +Z)
    const frontDecalMat = new THREE.MeshStandardMaterial({
      map: frontTexture,
      transparent: true,
      roughness: 0.3,
      metalness: 0.05,
      flatShading: true,
      depthTest: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -8
    });
    const frontDecalGeo = new DecalGeometry(
      mesh,
      new THREE.Vector3(0, 0, 1.05),
      new THREE.Euler(0, 0, 0),
      decalScale
    );
    const frontDecalMesh = new THREE.Mesh(frontDecalGeo, frontDecalMat);
    group.add(frontDecalMesh);

    // Back Decal (projected along -Z)
    const backDecalMat = new THREE.MeshStandardMaterial({
      map: backTexture,
      transparent: true,
      roughness: 0.3,
      metalness: 0.05,
      flatShading: true,
      depthTest: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -8
    });
    const backDecalGeo = new DecalGeometry(
      mesh,
      new THREE.Vector3(0, 0, -1.05),
      new THREE.Euler(0, Math.PI, 0),
      decalScale
    );
    const backDecalMesh = new THREE.Mesh(backDecalGeo, backDecalMat);
    group.add(backDecalMesh);

    // Animation & Interactive Mouse / Touch Drag variables
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let targetRotationX = 0.15;
    let targetRotationY = 0;
    let rotationVelocityX = 0;
    let rotationVelocityY = 0;
    let animationFrameId;
    let clock = new THREE.Clock();

    const onMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      targetRotationY += deltaX * 0.022;
      targetRotationX += deltaY * 0.022;

      rotationVelocityX = deltaY * 0.008;
      rotationVelocityY = deltaX * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    // Touch support
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.y;

      targetRotationY += deltaX * 0.022;
      targetRotationX += deltaY * 0.022;

      rotationVelocityX = deltaY * 0.008;
      rotationVelocityY = deltaX * 0.008;

      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onMouseUp);

    // Animation Loop with increased lively rotation speed
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Floating bobbing effect
      group.position.y = Math.sin(elapsedTime * 2.0) * 0.07;

      // Auto rotation with faster, smooth speed
      if (!isDragging) {
        targetRotationY += 0.028; // Increased rotation speed as requested
        targetRotationX += Math.sin(elapsedTime * 1.2) * 0.003;

        // Decay drag velocity
        rotationVelocityX *= 0.93;
        rotationVelocityY *= 0.93;
        targetRotationX += rotationVelocityX;
        targetRotationY += rotationVelocityY;
      }

      // Smooth camera/group interpolation
      group.rotation.x += (targetRotationX - group.rotation.x) * 0.12;
      group.rotation.y += (targetRotationY - group.rotation.y) * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);

      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      frontDecalGeo.dispose();
      frontDecalMat.dispose();
      backDecalGeo.dispose();
      backDecalMat.dispose();
      frontTexture.dispose();
      backTexture.dispose();
      renderer.dispose();
    };
  }, [frontIcon, backIcon, color]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none flex items-center justify-center"
    />
  );
}

TechBallCanvas.propTypes = {
  frontIcon: PropTypes.string,
  backIcon: PropTypes.string,
  color: PropTypes.string
};
