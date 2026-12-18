import React, { useEffect, useRef, useState } from 'react';

function createAnatomicalBrainModel() {
  const nodes = [];
  const edges = [];

  // Deterministic pseudo-random for reproducible organic sulci/gyri folds
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Generate left & right cerebral hemisphere cortical points
  const hemisphereCount = 2;
  const rings = 14;
  const segs = 18;

  for (let h = 0; h < hemisphereCount; h++) {
    const side = h === 0 ? -1 : 1;
    const hStartIndex = nodes.length;

    for (let i = 0; i <= rings; i++) {
      const v = i / rings; // 0 (top) -> 1 (bottom)
      const phi = v * Math.PI * 0.88;

      for (let j = 0; j < segs; j++) {
        const u = j / segs;
        const theta = u * Math.PI * 2;

        // Anatomical brain silhouette shaping
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);
        let x = Math.cos(theta) * sinPhi;
        let y = -cosPhi;
        let z = Math.sin(theta) * sinPhi;

        // Push outward to form two distinct hemispheres separated by longitudinal fissure
        x = Math.abs(x) * 0.68 + 0.12;
        x *= side;

        // Elongate anterior-posterior (z axis) and taper frontal pole slightly
        z *= 1.28;
        if (z > 0) {
          x *= 1 - z * 0.12; // subtle frontal taper
        }

        // Flatten base of cerebrum & carve temporal lobe curve
        if (y > 0.25) {
          y = 0.25 + (y - 0.25) * 0.45;
        }
        // Temporal lobe bulge lower sides
        const temporalBulge = Math.exp(-Math.pow((y - 0.18) * 4, 2)) * Math.exp(-Math.pow((z - 0.05) * 2.2, 2));
        x += side * temporalBulge * 0.14;

        // Organic cortical gyri/sulci undulations
        const fold =
          Math.sin(x * 7.5 + z * 5.2) * 0.045 +
          Math.cos(y * 8.4 - z * 6.1) * 0.038 +
          (rand() - 0.5) * 0.025;

        const scale = 1 + fold;
        nodes.push({
          x: x * scale,
          y: y * scale - 0.08,
          z: z * scale,
          region: 'cortex',
          side,
          phase: rand() * Math.PI * 2,
          size: 1.5 + rand() * 1.4,
        });
      }
    }

    // Connect nearby cortical neighbors for organic gyri & white-matter pathways
    const hTotal = nodes.length - hStartIndex;
    for (let i = 0; i < hTotal; i++) {
      const a = nodes[hStartIndex + i];
      let connections = 0;
      for (let j = i + 1; j < hTotal && connections < 3; j++) {
        const b = nodes[hStartIndex + j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist > 0.11 && dist < 0.29) {
          edges.push({
            a: hStartIndex + i,
            b: hStartIndex + j,
            isTract: false,
            speed: 0.45 + rand() * 0.55,
            offset: rand(),
          });
          connections++;
        }
      }
    }
  }

  // Add cerebellum (posterior-inferior striated lobes)
  const cerebStart = nodes.length;
  for (let side of [-1, 1]) {
    for (let i = 0; i < 28; i++) {
      const a1 = (i / 28) * Math.PI * 2;
      const r = 0.22 + (i % 3) * 0.06;
      nodes.push({
        x: side * (0.16 + Math.abs(Math.cos(a1)) * 0.26),
        y: 0.34 + Math.sin(a1) * r * 0.72,
        z: -0.64 + Math.cos(a1 * 1.7) * 0.18,
        region: 'cerebellum',
        side,
        phase: rand() * Math.PI * 2,
        size: 1.4 + rand() * 1.1,
      });
    }
  }
  for (let i = cerebStart; i < nodes.length - 1; i++) {
    if (i % 2 === 0) {
      edges.push({
        a: i,
        b: i + 1,
        isTract: false,
        speed: 0.6,
        offset: rand(),
      });
    }
  }

  // Add brainstem & deep corpus callosum neural tracts
  const stemStart = nodes.length;
  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    nodes.push({
      x: (rand() - 0.5) * 0.14,
      y: 0.18 + t * 0.58,
      z: -0.18 - t * 0.16,
      region: 'stem',
      side: 0,
      phase: rand() * Math.PI * 2,
      size: 1.5,
    });
  }
  for (let i = stemStart; i < nodes.length - 1; i++) {
    edges.push({
      a: i,
      b: i + 1,
      isTract: true,
      speed: 0.9,
      offset: rand(),
    });
  }

  // Long-range synaptic pathways bridging brainstem -> cortex & inter-hemisphere
  for (let k = 0; k < 28; k++) {
    const aIdx = Math.floor(rand() * cerebStart);
    const bIdx = Math.floor(rand() * nodes.length);
    if (aIdx !== bIdx) {
      const a = nodes[aIdx];
      const b = nodes[bIdx];
      const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (dist > 0.35 && dist < 1.1) {
        edges.push({
          a: aIdx,
          b: bIdx,
          isTract: true,
          speed: 0.7 + rand() * 0.75,
          offset: rand(),
        });
      }
    }
  }

  return { nodes, edges };
}

export default function RealisticBrainCanvas() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [tractMode, setTractMode] = useState(false);
  const tractModeRef = useRef(false);

  useEffect(() => {
    tractModeRef.current = tractMode;
  }, [tractMode]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const model = createAnatomicalBrainModel();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    let animId = 0;
    let startTime = performance.now();
    let smoothTiltX = 0;
    let smoothTiltY = 0;

    const render = (now) => {
      const elapsed = reducedMotion ? 2.1 : (now - startTime) * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Deep volumetric clinical studio backdrop
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.06,
        width * 0.5,
        height * 0.5,
        width * 0.85
      );
      bgGrad.addColorStop(0, '#182952');
      bgGrad.addColorStop(0.55, '#0F1B3A');
      bgGrad.addColorStop(1, '#081024');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural diagnostic rings
      const cx = width * 0.5;
      const cy = height * 0.52;
      const baseRadius = Math.min(width, height) * 0.34;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = 'rgba(223, 18, 94, 0.16)';
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 0.94, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Smooth pointer parallax interpolation
      const targetTiltX = pointerRef.current.active ? pointerRef.current.y * 0.38 : 0.14;
      const targetTiltY = pointerRef.current.active ? pointerRef.current.x * 0.55 : 0;
      smoothTiltX += (targetTiltX - smoothTiltX) * 0.06;
      smoothTiltY += (targetTiltY - smoothTiltY) * 0.06;

      // Continuous anatomical slow rotation
      const yaw = elapsed * 0.28 + smoothTiltY;
      const pitch = 0.22 + Math.sin(elapsed * 0.4) * 0.06 + smoothTiltX;

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const fov = 3.1;

      // Project 3D coordinates to 2D canvas
      const projected = model.nodes.map((n) => {
        // Rotate around Y (yaw)
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        // Rotate around X (pitch)
        const y2 = n.y * cosP - z1 * sinP;
        const z2 = z1 * cosP + n.y * sinP;

        const perspective = fov / (fov - z2);
        return {
          sx: cx + x1 * baseRadius * perspective,
          sy: cy + y2 * baseRadius * perspective,
          z: z2,
          scale: perspective,
          node: n,
        };
      });

      // Soft inner cerebral volumetric glow (gives 3D mass behind cortical surface)
      const coreGlow = ctx.createRadialGradient(
        cx - baseRadius * 0.12,
        cy - baseRadius * 0.18,
        baseRadius * 0.08,
        cx,
        cy,
        baseRadius * 1.15
      );
      if (tractModeRef.current) {
        coreGlow.addColorStop(0, 'rgba(223, 18, 94, 0.22)');
        coreGlow.addColorStop(0.6, 'rgba(42, 68, 128, 0.14)');
        coreGlow.addColorStop(1, 'rgba(8, 16, 36, 0)');
      } else {
        coreGlow.addColorStop(0, 'rgba(255, 194, 216, 0.24)');
        coreGlow.addColorStop(0.5, 'rgba(223, 18, 94, 0.16)');
        coreGlow.addColorStop(1, 'rgba(8, 16, 36, 0)');
      }
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Depth-sort edges from back to front
      const sortedEdges = model.edges
        .map((e) => {
          const pa = projected[e.a];
          const pb = projected[e.b];
          return {
            e,
            pa,
            pb,
            avgZ: (pa.z + pb.z) * 0.5,
          };
        })
        .sort((m, n) => m.avgZ - n.avgZ);

      // Draw cortical folds & neural tracts
      for (let i = 0; i < sortedEdges.length; i++) {
        const { e, pa, pb, avgZ } = sortedEdges[i];
        const depthNorm = Math.max(0, Math.min(1, (avgZ + 1.2) / 2.4));

        if (e.isTract) {
          ctx.strokeStyle = tractModeRef.current
            ? `rgba(255, 122, 168, ${0.18 + depthNorm * 0.45})`
            : `rgba(223, 18, 94, ${0.10 + depthNorm * 0.26})`;
          ctx.lineWidth = 0.8 + depthNorm * 0.9;
        } else {
          ctx.strokeStyle = tractModeRef.current
            ? `rgba(147, 197, 253, ${0.06 + depthNorm * 0.18})`
            : `rgba(255, 179, 206, ${0.09 + depthNorm * 0.34})`;
          ctx.lineWidth = 0.65 + depthNorm * 1.05;
        }

        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();

        // Traveling synaptic action potential pulse along active pathways
        if (!reducedMotion && (e.isTract || i % 7 === 0)) {
          const t = (elapsed * e.speed + e.offset) % 1;
          const px = pa.sx + (pb.sx - pa.sx) * t;
          const py = pa.sy + (pb.sy - pa.sy) * t;
          const alpha = Math.sin(t * Math.PI) * (0.35 + depthNorm * 0.65);

          ctx.fillStyle = `rgba(255, 224, 236, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, (e.isTract ? 2.1 : 1.5) * pa.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Depth-sort cortical surface nodes for specular 3D depth
      const sortedNodes = [...projected].sort((a, b) => a.z - b.z);
      for (let i = 0; i < sortedNodes.length; i++) {
        const p = sortedNodes[i];
        const depthNorm = Math.max(0, Math.min(1, (p.z + 1.2) / 2.4));
        const pulse = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(elapsed * 2.2 + p.node.phase);
        const r = p.node.size * p.scale * (0.65 + depthNorm * 0.55);

        if (p.node.region === 'stem') {
          ctx.fillStyle = `rgba(226, 232, 240, ${0.22 + depthNorm * 0.48})`;
        } else if (p.node.region === 'cerebellum') {
          ctx.fillStyle = `rgba(244, 114, 162, ${0.20 + depthNorm * 0.55})`;
        } else {
          // Rim specular highlight on front-facing gyri crests
          const rCol = tractModeRef.current ? 190 : 255;
          const gCol = tractModeRef.current ? 220 : Math.floor(130 + depthNorm * 95);
          const bCol = tractModeRef.current ? 255 : Math.floor(175 + depthNorm * 65);
          ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${0.18 + depthNorm * 0.62 + pulse * 0.14})`;
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0, active: false };
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={() => setTractMode((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setTractMode((prev) => !prev);
        }
      }}
      aria-label="Interactive 3D anatomical brain and neural pathway simulation. Tap or click to toggle visualization mode."
      className="relative aspect-[4/3] min-h-[240px] sm:min-h-[290px] w-full overflow-hidden rounded-2xl border border-slate-200/80 shadow-[0_12px_36px_rgba(15,30,70,0.12)] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081024]/85 via-[#081024]/30 to-transparent px-4 sm:px-5 py-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white/85">
        <span>{tractMode ? 'Neural Tractography' : '3D Cortical Anatomy'}</span>
        <span className="text-white/65">Tap to switch</span>
      </div>
    </div>
  );
}
