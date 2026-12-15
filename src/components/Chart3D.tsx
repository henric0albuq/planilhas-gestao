import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "../lib/gsap";

type Chart3DProps = {
  variant: "hero" | "dashboard";
};

function StaticChart() {
  return (
    <svg className="static-chart" viewBox="0 0 640 420" role="img" aria-label="Ilustração de gráficos financeiros">
      <defs>
        <linearGradient id="bar-gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6ef3c5" />
          <stop offset="1" stopColor="#0e9f74" />
        </linearGradient>
        <radialGradient id="chart-glow">
          <stop stopColor="#3de0b0" stopOpacity=".4" />
          <stop offset="1" stopColor="#3de0b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="320" cy="350" rx="270" ry="38" fill="url(#chart-glow)" />
      <path d="M75 332H566M95 300H545M118 269H526M140 238H505" stroke="#6ef3c5" opacity=".14" />
      {[126, 181, 236, 291, 346, 401, 456].map((x, index) => {
        const heights = [78, 123, 97, 168, 139, 218, 183];
        const height = heights[index];
        return (
          <rect
            key={x}
            x={x}
            y={332 - height}
            width="28"
            height={height}
            rx="8"
            fill="url(#bar-gradient)"
            opacity={0.65 + index * 0.045}
          />
        );
      })}
      <circle cx="480" cy="135" r="52" fill="none" stroke="#3de0b0" strokeWidth="17" opacity=".28" />
      <circle cx="480" cy="135" r="52" fill="none" stroke="#6ef3c5" strokeWidth="17" strokeDasharray="210 130" transform="rotate(-40 480 135)" />
      <path d="M120 226C192 194 228 203 275 163S364 155 407 112 483 106 528 75" fill="none" stroke="#6ef3c5" strokeWidth="4" />
      <circle cx="528" cy="75" r="7" fill="#6ef3c5" />
    </svg>
  );
}

export default function Chart3D({ variant }: Chart3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = hostRef.current;
    if (!host) return;
    if (reducedMotion) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (error) {
      console.warn("WebGL indisponível; exibindo a ilustração estática.", error);
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 3.2, variant === "hero" ? 11 : 13);
    const chart = new THREE.Group();
    scene.add(chart);
    scene.add(new THREE.AmbientLight(0xb7ffe5, 1.45));
    const keyLight = new THREE.DirectionalLight(0x83ffda, 3);
    keyLight.position.set(-4, 8, 7);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x10b981, 90, 18);
    fillLight.position.set(4, 2, -2);
    scene.add(fillLight);
    const rimLight = new THREE.PointLight(0x3de0b0, 70, 18);
    rimLight.position.set(-5, 2, 4);
    scene.add(rimLight);

    const barMaterial = new THREE.MeshStandardMaterial({
      color: 0x3de0b0,
      emissive: 0x0b704f,
      emissiveIntensity: 0.65,
      metalness: 0.35,
      roughness: 0.28,
    });
    const bars: { mesh: THREE.Mesh; target: number; phase: number }[] = [];
    for (let index = 0; index < 7; index += 1) {
      const height = 0.35 + Math.random() * 1.8;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1, 0.62), barMaterial);
      mesh.position.set((index - 3) * 0.83, height / 2 - 0.2, 0);
      mesh.scale.y = 0.001;
      chart.add(mesh);
      bars.push({ mesh, target: height, phase: index * 0.34 });
    }

    const floor = new THREE.GridHelper(11, 18, 0x3de0b0, 0x3de0b0);
    floor.position.y = -0.22;
    const floorMaterials = Array.isArray(floor.material) ? floor.material : [floor.material];
    floorMaterials.forEach((material) => {
      material.transparent = true;
      material.opacity = 0.19;
    });
    chart.add(floor);

    const donutGroup = new THREE.Group();
    donutGroup.position.set(2.9, 1.9, -0.2);
    chart.add(donutGroup);
    const donutColors = [0x6ef3c5, 0x3de0b0, 0x10b981, 0x0e9f74];
    donutColors.forEach((color, index) => {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(0.63, 0.13, 12, 72, Math.PI * 0.42),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.25,
          metalness: 0.3,
          roughness: 0.3,
        }),
      );
      arc.rotation.z = index * Math.PI * 0.5;
      donutGroup.add(arc);
    });

    const trendPoints = [
      new THREE.Vector3(-3.2, 0.4, 0.7),
      new THREE.Vector3(-2, 0.9, 0.7),
      new THREE.Vector3(-0.9, 0.72, 0.7),
      new THREE.Vector3(0.25, 1.45, 0.7),
      new THREE.Vector3(1.4, 1.38, 0.7),
      new THREE.Vector3(2.7, 2.45, 0.7),
    ];
    const trendCurve = new THREE.CatmullRomCurve3(trendPoints);
    const trendTube = new THREE.Mesh(
      new THREE.TubeGeometry(trendCurve, 80, 0.035, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0x9bffe1,
        emissive: 0x3de0b0,
        emissiveIntensity: 1.8,
        metalness: 0.25,
        roughness: 0.2,
      }),
    );
    chart.add(trendTube);
    const cursor = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xc4ffed }),
    );
    chart.add(cursor);

    const particleCount = window.innerWidth < 640 ? 36 : 90;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 13;
      particlePositions[index * 3 + 1] = Math.random() * 6 - 1;
      particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0x6ef3c5, size: 0.025, transparent: true, opacity: 0.68 }),
    );
    scene.add(particles);

    const pointer = new THREE.Vector2(0, 0);
    const targetRotation = new THREE.Vector2(0, 0);
    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointer.set(
        ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
        ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
      );
    };
    host.addEventListener("pointermove", onPointerMove);
    const onPointerLeave = () => pointer.set(0, 0);
    host.addEventListener("pointerleave", onPointerLeave);

    let frameId = 0;
    let visible = false;
    let elapsed = 0;
    let lastRetarget = 0;
    let scrollRotation = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frameId = requestAnimationFrame(render);
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;
      targetRotation.set(pointer.y * 0.1, pointer.x * 0.13 + scrollRotation);
      chart.rotation.x += (targetRotation.x - chart.rotation.x) * 0.035;
      chart.rotation.y += (targetRotation.y - chart.rotation.y) * 0.035;
      donutGroup.rotation.y += delta * 0.35;
      donutGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.12;
      cursor.position.copy(trendCurve.getPoint((elapsed * 0.09) % 1));
      bars.forEach(({ mesh, target, phase }) => {
        const wave = 0.94 + Math.sin(elapsed * 1.5 + phase) * 0.05;
        const nextHeight = target * wave;
        mesh.scale.y += (nextHeight - mesh.scale.y) * Math.min(delta * 2.4, 1);
        mesh.position.y = mesh.scale.y / 2 - 0.2;
      });
      if (elapsed - lastRetarget > 3.4) {
        lastRetarget = elapsed;
        bars.forEach((bar) => {
          bar.target = 0.45 + Math.random() * 1.8;
        });
      }
      particles.rotation.y += delta * 0.012;
      if (visible) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersectionObserver.observe(host);

    const scrollTrigger = ScrollTrigger.create({
      trigger: host,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        scrollRotation = (self.progress - 0.5) * 0.28;
      },
    });
    render();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      scrollTrigger.kill();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      className={`chart3d chart3d--${variant}${fallback ? " chart3d--fallback" : ""}`}
      role="img"
      aria-label="Visualização ilustrativa de barras, indicadores e tendência financeira"
    >
      {fallback && <StaticChart />}
    </div>
  );
}
