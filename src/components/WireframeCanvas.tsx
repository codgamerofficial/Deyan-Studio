'use client';

import { useEffect, useRef, useState } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
  type?: 'concrete' | 'steel' | 'cable';
}

export default function WireframeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [modelType, setModelType] = useState<'skyscraper' | 'truss' | 'dome'>('skyscraper');
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track Mouse
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      // Normalize mouse coordinates from -1 to 1
      mouseRef.current.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouseRef.current.y = ((e.clientY - rect.top) / height) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Generate 3D Models
    const generateSkyscraper = () => {
      const points: Point3D[] = [];
      const edges: Edge[] = [];
      
      const floors = 12;
      const columns = 4;
      const radius = 80;
      
      // Generate floor rings
      for (let f = 0; f < floors; f++) {
        const y = -150 + f * 28; // Floor height
        const scale = 1 - (f / floors) * 0.4; // Tapering effect
        
        for (let c = 0; c < columns; c++) {
          const angle = (c / columns) * Math.PI * 2;
          points.push({
            x: Math.cos(angle) * radius * scale,
            y: y,
            z: Math.sin(angle) * radius * scale
          });
        }
      }

      // Add floor connections (horizontal ring edges)
      for (let f = 0; f < floors; f++) {
        const offset = f * columns;
        for (let c = 0; c < columns; c++) {
          edges.push({
            a: offset + c,
            b: offset + ((c + 1) % columns),
            type: 'concrete'
          });
        }
      }

      // Add vertical columns (vertical edges)
      for (let f = 0; f < floors - 1; f++) {
        const offset = f * columns;
        const nextOffset = (f + 1) * columns;
        for (let c = 0; c < columns; c++) {
          edges.push({
            a: offset + c,
            b: nextOffset + c,
            type: 'steel'
          });
          // Diagonal bracing
          edges.push({
            a: offset + c,
            b: nextOffset + ((c + 1) % columns),
            type: 'cable'
          });
        }
      }

      return { points, edges };
    };

    const generateTrussBridge = () => {
      const points: Point3D[] = [];
      const edges: Edge[] = [];

      const sections = 6;
      const spacing = 45;
      const w = 60;
      const h = 50;

      for (let s = 0; s <= sections; s++) {
        const z = -120 + s * spacing;
        // Bottom-left, Bottom-right, Top-left, Top-right
        points.push({ x: -w, y: h/2, z: z }); // 4s + 0
        points.push({ x: w, y: h/2, z: z });  // 4s + 1
        points.push({ x: -w, y: -h/2, z: z }); // 4s + 2
        points.push({ x: w, y: -h/2, z: z });  // 4s + 3
      }

      for (let s = 0; s <= sections; s++) {
        const idx = s * 4;
        // Draw cross rectangle
        edges.push({ a: idx, b: idx + 1, type: 'concrete' });
        edges.push({ a: idx + 1, b: idx + 3, type: 'steel' });
        edges.push({ a: idx + 3, b: idx + 2, type: 'steel' });
        edges.push({ a: idx + 2, b: idx, type: 'steel' });

        // Connect to next section
        if (s < sections) {
          const next = idx + 4;
          edges.push({ a: idx, b: next, type: 'steel' });
          edges.push({ a: idx + 1, b: next + 1, type: 'steel' });
          edges.push({ a: idx + 2, b: next + 2, type: 'steel' });
          edges.push({ a: idx + 3, b: next + 3, type: 'steel' });

          // Truss diagonals
          edges.push({ a: idx, b: next + 2, type: 'cable' });
          edges.push({ a: idx + 1, b: next + 3, type: 'cable' });
          edges.push({ a: idx + 2, b: next, type: 'cable' });
        }
      }

      return { points, edges };
    };

    const generateDome = () => {
      const points: Point3D[] = [];
      const edges: Edge[] = [];

      const rings = 5;
      const pointsPerRing = 8;
      const radius = 90;

      // Base to top
      for (let r = 0; r <= rings; r++) {
        const lat = (r / rings) * (Math.PI / 2); // Latitude 0 to 90 deg
        const y = Math.sin(lat) * radius * -0.8;
        const ringRad = Math.cos(lat) * radius;

        for (let p = 0; p < pointsPerRing; p++) {
          const lon = (p / pointsPerRing) * Math.PI * 2;
          points.push({
            x: Math.cos(lon) * ringRad,
            y: y + 30, // Offset down
            z: Math.sin(lon) * ringRad
          });
        }
      }

      // Add connections
      for (let r = 0; r <= rings; r++) {
        const offset = r * pointsPerRing;
        for (let p = 0; p < pointsPerRing; p++) {
          // Horizontal rings
          edges.push({
            a: offset + p,
            b: offset + ((p + 1) % pointsPerRing),
            type: 'steel'
          });

          // Vertical ribs
          if (r < rings) {
            edges.push({
              a: offset + p,
              b: offset + pointsPerRing + p,
              type: 'steel'
            });
            // Diagonal grid shell connections
            edges.push({
              a: offset + p,
              b: offset + pointsPerRing + ((p + 1) % pointsPerRing),
              type: 'cable'
            });
          }
        }
      }

      return { points, edges };
    };

    // Math Matrix Rotation
    let angleY = 0;
    let angleX = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Select active model
      let model = generateSkyscraper();
      if (modelType === 'truss') model = generateTrussBridge();
      if (modelType === 'dome') model = generateDome();

      // Slow drift rotation + Mouse control input
      angleY += 0.005 + mouseRef.current.x * 0.01;
      angleX += (mouseRef.current.y * 0.2 - angleX) * 0.05;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Project 3D to 2D
      const projected = model.points.map((p) => {
        // Rotate Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        // Rotate X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Perspective projection
        const d = 300; // Camera distance
        const f = d / (d + z2); // Focal length factor

        return {
          x: width / 2 + x1 * f * 1.5,
          y: height / 2 + y2 * f * 1.5,
          z: z2 // Keep Z for depth checking / sizing
        };
      });

      // Draw Grid Base (ground blueprint layer)
      ctx.strokeStyle = 'rgba(232, 163, 61, 0.04)';
      ctx.lineWidth = 1;
      const gridCells = 8;
      const gridSpacing = 30;
      for (let i = -gridCells; i <= gridCells; i++) {
        // Project horizontal grid lines
        // line 1: from -100 to 100
        const pt1 = { x: -gridCells * gridSpacing, y: 70, z: i * gridSpacing };
        const pt2 = { x: gridCells * gridSpacing, y: 70, z: i * gridSpacing };
        const pt3 = { x: i * gridSpacing, y: 70, z: -gridCells * gridSpacing };
        const pt4 = { x: i * gridSpacing, y: 70, z: gridCells * gridSpacing };

        // Rotation & Project helper function
        const drawGridLine = (pa: any, pb: any) => {
          let ax = pa.x * cosY - pa.z * sinY;
          let az = pa.x * sinY + pa.z * cosY;
          let ay = pa.y * cosX - az * sinX;
          let az2 = pa.y * sinX + az * cosX;
          const fa = 300 / (300 + az2);

          let bx = pb.x * cosY - pb.z * sinY;
          let bz = pb.x * sinY + pb.z * cosY;
          let by = pb.y * cosX - bz * sinX;
          let bz2 = pb.y * sinX + bz * cosX;
          const fb = 300 / (300 + bz2);

          ctx.beginPath();
          ctx.moveTo(width / 2 + ax * fa * 1.5, height / 2 + ay * fa * 1.5);
          ctx.lineTo(width / 2 + bx * fb * 1.5, height / 2 + by * fb * 1.5);
          ctx.stroke();
        };

        drawGridLine(pt1, pt2);
        drawGridLine(pt3, pt4);
      }

      // Draw Edges (Steel columns & beams)
      model.edges.forEach((edge) => {
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];

        if (!p1 || !p2) return;

        // Depth fog / transparency based on average Z
        const avgZ = (p1.z + p2.z) / 2;
        const opacity = Math.max(0.05, 0.6 - (avgZ + 150) / 300);

        if (edge.type === 'concrete') {
          ctx.strokeStyle = `rgba(177, 73, 46, ${opacity * 0.9})`; // Accent 2 (Rebar Rust)
          ctx.lineWidth = 2;
        } else if (edge.type === 'cable') {
          ctx.strokeStyle = `rgba(232, 163, 61, ${opacity * 0.35})`; // Accent 1 (Safety Amber)
          ctx.lineWidth = 0.5;
          ctx.setLineDash([2, 4]); // Dashed line for layout design
        } else {
          ctx.strokeStyle = `rgba(232, 163, 61, ${opacity * 0.8})`; // Accent 1 (Safety Amber)
          ctx.lineWidth = 1.2;
          ctx.setLineDash([]);
        }

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.setLineDash([]); // Reset
      });

      // Draw Nodes (Joints / pins)
      projected.forEach((p) => {
        const opacity = Math.max(0.1, 0.8 - (p.z + 150) / 300);
        ctx.fillStyle = `rgba(232, 163, 61, ${opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Add a slight structural halo rings around nodes closer to the screen
        if (p.z < -40) {
          ctx.strokeStyle = `rgba(232, 163, 61, ${opacity * 0.3})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Overlay CAD coordinate markers
      ctx.fillStyle = 'rgba(232, 163, 61, 0.3)';
      ctx.font = '10px Courier New';
      ctx.fillText(`CAM_ANGLE_Y: ${Math.round(angleY * (180/Math.PI)) % 360}°`, 20, height - 40);
      ctx.fillText(`CAM_ANGLE_X: ${Math.round(angleX * (180/Math.PI))}°`, 20, height - 25);
      ctx.fillText(`MODEL_NODES: ${model.points.length} | EDGES: ${model.edges.length}`, 20, height - 10);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [modelType]);

  return (
    <div className="relative w-full h-full min-h-[350px] md:min-h-[500px]">
      <canvas ref={canvasRef} className="w-full h-full" />
      
      {/* Model Selection Buttons */}
      <div className="absolute top-4 right-4 flex space-x-2 z-10">
        {(['skyscraper', 'truss', 'dome'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setModelType(type)}
            className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest border transition-all duration-300 ${
              modelType === type
                ? 'bg-accent-cyan/15 border-accent-cyan text-accent-cyan shadow-[0_0_10px_rgba(0,200,255,0.25)]'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
            }`}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
