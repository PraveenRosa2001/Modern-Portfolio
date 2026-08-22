import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import * as THREE from 'three';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { getTechSvg } from '../../lib/techSvgIcons';

// Singleton WebGL Master Engine to avoid browser MAX_WEBGL_CONTEXTS limit
class TechBallEngine {
  constructor() {
    this.nodes = new Set();
    this.isInitialized = false;
    this.animationFrameId = null;
    this.clock = new THREE.Clock();
    this.textureCache = new Map();
    this.width = 240;
    this.height = 240;
  }

  init() {
    if (this.isInitialized) return;
    this.isInitialized = true;

    // 1. Single Shared WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if (this.renderer.outputColorSpace) {
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    // 2. Shared Scene & Camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, this.width / this.height, 0.1, 1000);
    this.camera.position.z = 3.1;

    // 3. Studio Lighting for Crisp 3D Facets
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    this.scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(4, 5, 4);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xa78bfa, 0.85);
    dirLight2.position.set(-4, -3, -3);
    this.scene.add(dirLight2);

    // 4. Group & Faceted 3D Icosahedron Mesh
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.geometry = new THREE.IcosahedronGeometry(1.15, 1);
    this.material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.08,
      flatShading: true,
      polygonOffset: true,
      polygonOffsetFactor: -1
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.group.add(this.mesh);

    // 5. Decal Projection Geometries & Materials
    const decalScale = new THREE.Vector3(1.48, 1.48, 1.48);

    this.frontDecalMat = new THREE.MeshStandardMaterial({
      transparent: true,
      roughness: 0.3,
      metalness: 0.05,
      flatShading: true,
      depthTest: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -8
    });
    this.frontDecalGeo = new DecalGeometry(
      this.mesh,
      new THREE.Vector3(0, 0, 1.05),
      new THREE.Euler(0, 0, 0),
      decalScale
    );
    this.frontDecalMesh = new THREE.Mesh(this.frontDecalGeo, this.frontDecalMat);
    this.group.add(this.frontDecalMesh);

    this.backDecalMat = new THREE.MeshStandardMaterial({
      transparent: true,
      roughness: 0.3,
      metalness: 0.05,
      flatShading: true,
      depthTest: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -8
    });
    this.backDecalGeo = new DecalGeometry(
      this.mesh,
      new THREE.Vector3(0, 0, -1.05),
      new THREE.Euler(0, Math.PI, 0),
      decalScale
    );
    this.backDecalMesh = new THREE.Mesh(this.backDecalGeo, this.backDecalMat);
    this.group.add(this.backDecalMesh);

    this.startLoop();
  }

  getTexture(techName) {
    if (!techName) techName = 'React.js';
    if (this.textureCache.has(techName)) {
      return this.textureCache.get(techName);
    }

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const texture = new THREE.CanvasTexture(canvas);
    if (this.renderer) {
      texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    }
    texture.colorSpace = THREE.SRGBColorSpace;

    const svgString = getTechSvg(techName);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      ctx.clearRect(0, 0, 512, 512);
      ctx.drawImage(img, 24, 24, 464, 464);
      texture.needsUpdate = true;
      URL.revokeObjectURL(url);
    };
    img.src = url;

    this.textureCache.set(techName, texture);
    return texture;
  }

  register(node) {
    this.init();
    this.nodes.add(node);
  }

  unregister(node) {
    this.nodes.delete(node);
    if (this.nodes.size === 0) {
      this.destroy();
    }
  }

  startLoop() {
    if (this.animationFrameId) return;
    const loop = () => {
      this.animationFrameId = requestAnimationFrame(loop);
      this.render();
    };
    loop();
  }

  render() {
    if (this.nodes.size === 0 || !this.renderer) return;
    const elapsedTime = this.clock.getElapsedTime();

    for (const node of this.nodes) {
      if (!node.ctx || !node.canvas) continue;

      // Update node physics / interactive rotation
      node.update(elapsedTime);

      // Bind front & back textures
      const frontTex = this.getTexture(node.frontIcon);
      const backTex = this.getTexture(node.backIcon || node.frontIcon);
      this.frontDecalMat.map = frontTex;
      this.backDecalMat.map = backTex;

      // Position group with organic bobbing & rotation
      this.group.position.y = Math.sin(elapsedTime * 2.0 + node.phaseOffset) * 0.07;
      this.group.rotation.x = node.currentRotationX;
      this.group.rotation.y = node.currentRotationY;

      // Render 3D scene to the master WebGL surface
      this.renderer.render(this.scene, this.camera);

      // Blit to the node's individual 2D canvas
      const width = node.canvas.width;
      const height = node.canvas.height;
      node.ctx.clearRect(0, 0, width, height);
      node.ctx.drawImage(this.renderer.domElement, 0, 0, width, height);
    }
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.isInitialized = false;
    this.geometry?.dispose();
    this.material?.dispose();
    this.frontDecalGeo?.dispose();
    this.frontDecalMat?.dispose();
    this.backDecalGeo?.dispose();
    this.backDecalMat?.dispose();
    this.textureCache.forEach((tex) => tex.dispose());
    this.textureCache.clear();
    this.renderer?.dispose();
    this.renderer = null;
  }
}

const engine = new TechBallEngine();

export default function TechBallCanvas({ frontIcon, backIcon, color = '#7C5CFF' }) {
  const canvasRef = useRef(null);
  const nodeRef = useRef({
    frontIcon,
    backIcon,
    color,
    phaseOffset: Math.random() * Math.PI * 2,
    targetRotationX: 0.15,
    targetRotationY: Math.random() * Math.PI * 2,
    currentRotationX: 0.15,
    currentRotationY: 0,
    rotationVelocityX: 0,
    rotationVelocityY: 0,
    isDragging: false,
    previousMousePosition: { x: 0, y: 0 },
    canvas: null,
    ctx: null,
    update(elapsedTime) {
      if (!this.isDragging) {
        this.targetRotationY += 0.028;
        this.targetRotationX += Math.sin(elapsedTime * 1.2 + this.phaseOffset) * 0.003;

        this.rotationVelocityX *= 0.93;
        this.rotationVelocityY *= 0.93;
        this.targetRotationX += this.rotationVelocityX;
        this.targetRotationY += this.rotationVelocityY;
      }
      this.currentRotationX += (this.targetRotationX - this.currentRotationX) * 0.14;
      this.currentRotationY += (this.targetRotationY - this.currentRotationY) * 0.14;
    }
  });

  // Keep nodeRef icon and color synchronized
  useEffect(() => {
    nodeRef.current.frontIcon = frontIcon;
    nodeRef.current.backIcon = backIcon;
    nodeRef.current.color = color;
  }, [frontIcon, backIcon, color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 110;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const ctx = canvas.getContext('2d', { alpha: true });
    nodeRef.current.canvas = canvas;
    nodeRef.current.ctx = ctx;

    const node = nodeRef.current;
    engine.register(node);

    // Interactive Drag Listeners
    const onMouseDown = (e) => {
      node.isDragging = true;
      node.previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!node.isDragging) return;
      const deltaX = e.clientX - node.previousMousePosition.x;
      const deltaY = e.clientY - node.previousMousePosition.y;

      node.targetRotationY += deltaX * 0.022;
      node.targetRotationX += deltaY * 0.022;
      node.rotationVelocityX = deltaY * 0.008;
      node.rotationVelocityY = deltaX * 0.008;

      node.previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      node.isDragging = false;
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        node.isDragging = true;
        node.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!node.isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - node.previousMousePosition.x;
      const deltaY = e.touches[0].clientY - node.previousMousePosition.y;

      node.targetRotationY += deltaX * 0.022;
      node.targetRotationX += deltaY * 0.022;
      node.rotationVelocityX = deltaY * 0.008;
      node.rotationVelocityY = deltaX * 0.008;

      node.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onMouseUp);

    return () => {
      engine.unregister(node);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="cursor-grab active:cursor-grabbing select-none block mx-auto"
    />
  );
}

TechBallCanvas.propTypes = {
  frontIcon: PropTypes.string,
  backIcon: PropTypes.string,
  color: PropTypes.string
};
