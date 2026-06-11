import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trash2, Plus, Info, Sun, RefreshCw, Maximize2 } from 'lucide-react';
import './LightSimulation.css';

export default function LightSimulation() {
  const canvasRef = useRef(null);
  
  // Simulation State
  const [lasers, setLasers] = useState([
    { id: 'l1', x: 100, y: 250, angle: 0, color: '#00f2fe', rayCount: 15, spread: 10, intensity: 1 }
  ]);
  
  const [mirrors, setMirrors] = useState([
    { id: 'm1', x1: 500, y1: 150, x2: 500, y2: 350 }
  ]);
  
  const [lenses, setLenses] = useState([
    { id: 'len1', x: 350, y: 250, r: 60, n: 1.5 }
  ]);

  const [blockers, setBlockers] = useState([
    { id: 'b1', x1: 650, y1: 200, x2: 650, y2: 300 }
  ]);

  // UI States
  const [selectedElement, setSelectedElement] = useState(null); // { type, id, part }
  const [activeTab, setActiveTab] = useState('lasers'); // 'lasers' | 'mirrors' | 'lenses' | 'blockers'
  const [currentPreset, setCurrentPreset] = useState('custom');

  // Dragging state (ref to avoid re-renders during drag)
  const dragRef = useRef({
    isDragging: false,
    element: null, // { type, id, part }
    startX: 0,
    startY: 0,
    originalData: null
  });

  // Presets
  const applyPreset = (presetName) => {
    setCurrentPreset(presetName);
    setSelectedElement(null);
    if (presetName === 'prism') {
      // Newton experiment / Lens Focus
      setLasers([
        { id: 'l1', x: 80, y: 250, angle: 0, color: '#38ef7d', rayCount: 30, spread: 8, intensity: 1 }
      ]);
      setLenses([
        { id: 'len1', x: 380, y: 250, r: 75, n: 1.6 }
      ]);
      setMirrors([]);
      setBlockers([]);
    } else if (presetName === 'focus') {
      // Parallel rays entering lens
      setLasers([
        { id: 'l1', x: 80, y: 250, angle: 0, color: '#00f2fe', rayCount: 21, spread: 0, intensity: 1 }
      ]);
      setLenses([
        { id: 'len1', x: 400, y: 250, r: 90, n: 1.5 }
      ]);
      setMirrors([]);
      setBlockers([]);
    } else if (presetName === 'reflection') {
      // Double reflection / Kaleidoscope
      setLasers([
        { id: 'l1', x: 100, y: 150, angle: 0.3, color: '#ff007f', rayCount: 1, spread: 0, intensity: 1 }
      ]);
      setMirrors([
        { id: 'm1', x1: 500, y1: 50, x2: 650, y2: 250 },
        { id: 'm2', x1: 500, y1: 450, x2: 650, y2: 250 },
        { id: 'm3', x1: 300, y1: 50, x2: 300, y2: 450 }
      ]);
      setLenses([]);
      setBlockers([]);
    } else if (presetName === 'empty') {
      setLasers([
        { id: 'l1', x: 100, y: 250, angle: 0, color: '#00f2fe', rayCount: 10, spread: 5, intensity: 1 }
      ]);
      setMirrors([]);
      setLenses([]);
      setBlockers([]);
    }
  };

  // Canvas drawing and ray-tracing loops
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;

    const render = () => {
      // Clear Canvas
      ctx.fillStyle = '#0d1117';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Background
      ctx.strokeStyle = '#161b22';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw Lenses
      lenses.forEach(lens => {
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 242, 254, 0.08)';
        ctx.fill();
        ctx.strokeStyle = selectedElement?.type === 'lens' && selectedElement?.id === lens.id ? '#00f2fe' : 'rgba(0, 242, 254, 0.4)';
        ctx.lineWidth = selectedElement?.type === 'lens' && selectedElement?.id === lens.id ? 2 : 1.5;
        ctx.stroke();

        // Draw refractive index text
        ctx.fillStyle = 'rgba(0, 242, 254, 0.6)';
        ctx.font = '10px monospace';
        ctx.fillText(`n=${lens.n.toFixed(2)}`, lens.x - 18, lens.y + 4);

        // Draw resize handle
        if (selectedElement?.type === 'lens' && selectedElement?.id === lens.id) {
          ctx.beginPath();
          ctx.arc(lens.x + lens.r, lens.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#00f2fe';
          ctx.fill();
        }
      });

      // Draw Mirrors
      mirrors.forEach(mirror => {
        ctx.beginPath();
        ctx.moveTo(mirror.x1, mirror.y1);
        ctx.lineTo(mirror.x2, mirror.y2);
        ctx.strokeStyle = selectedElement?.type === 'mirror' && selectedElement?.id === mirror.id ? '#38ef7d' : '#ffffff';
        ctx.lineWidth = selectedElement?.type === 'mirror' && selectedElement?.id === mirror.id ? 4 : 3;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 4;
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow

        // Backing lines to indicate solid mirror back
        const dx = mirror.x2 - mirror.x1;
        const dy = mirror.y2 - mirror.y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        const nx = -dy / len;
        const ny = dx / len;
        
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0.1; i < 1.0; i += 0.1) {
          const px = mirror.x1 + dx * i;
          const py = mirror.y1 + dy * i;
          ctx.moveTo(px, py);
          ctx.lineTo(px + nx * 8, py + ny * 8);
        }
        ctx.stroke();

        // Draw endpoint handles if selected
        if (selectedElement?.type === 'mirror' && selectedElement?.id === mirror.id) {
          ctx.fillStyle = '#38ef7d';
          ctx.beginPath();
          ctx.arc(mirror.x1, mirror.y1, 6, 0, Math.PI * 2);
          ctx.arc(mirror.x2, mirror.y2, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw Blockers
      blockers.forEach(blocker => {
        ctx.beginPath();
        ctx.moveTo(blocker.x1, blocker.y1);
        ctx.lineTo(blocker.x2, blocker.y2);
        ctx.strokeStyle = selectedElement?.type === 'blocker' && selectedElement?.id === blocker.id ? '#ff4b2b' : '#ff416c';
        ctx.lineWidth = 6;
        ctx.stroke();

        if (selectedElement?.type === 'blocker' && selectedElement?.id === blocker.id) {
          ctx.fillStyle = '#ff4b2b';
          ctx.beginPath();
          ctx.arc(blocker.x1, blocker.y1, 6, 0, Math.PI * 2);
          ctx.arc(blocker.x2, blocker.y2, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Ray Tracing Calculation
      lasers.forEach(laser => {
        const rayDirs = [];
        if (laser.rayCount === 1) {
          rayDirs.push(laser.angle);
        } else {
          const halfSpread = (laser.spread * Math.PI) / 180;
          const step = laser.rayCount > 1 ? (halfSpread * 2) / (laser.rayCount - 1) : 0;
          for (let i = 0; i < laser.rayCount; i++) {
            rayDirs.push(laser.angle - halfSpread + i * step);
          }
        }

        // Draw Emitter shape
        ctx.save();
        ctx.translate(laser.x, laser.y);
        ctx.rotate(laser.angle);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.strokeStyle = selectedElement?.type === 'laser' && selectedElement?.id === laser.id ? '#00f2fe' : '#8b949e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-15, -12);
        ctx.lineTo(15, -8);
        ctx.lineTo(15, 8);
        ctx.lineTo(-15, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Glowing emitter core
        ctx.fillStyle = laser.color;
        ctx.beginPath();
        ctx.arc(10, 0, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Draw rotation handle if selected
        if (selectedElement?.type === 'laser' && selectedElement?.id === laser.id) {
          const rx = laser.x + Math.cos(laser.angle) * 45;
          const ry = laser.y + Math.sin(laser.angle) * 45;
          ctx.beginPath();
          ctx.arc(rx, ry, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#00f2fe';
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(laser.x, laser.y);
          ctx.lineTo(rx, ry);
          ctx.strokeStyle = 'rgba(0, 242, 254, 0.5)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Trace each ray
        rayDirs.forEach(angle => {
          let rx = laser.x;
          let ry = laser.y;
          let rdx = Math.cos(angle);
          let rdy = Math.sin(angle);
          
          let path = [{ x: rx, y: ry }];
          let maxBounces = 25;
          let insideLens = null; // Track circle we are inside of

          for (let bounce = 0; bounce < maxBounces; bounce++) {
            let closestT = Infinity;
            let intersection = null;
            let hitType = null; // 'mirror' | 'lens' | 'blocker'
            let hitElement = null;
            let normalX = 0;
            let normalY = 0;

            // Check mirrors
            mirrors.forEach(mirror => {
              const res = checkLineIntersection(rx, ry, rdx, rdy, mirror.x1, mirror.y1, mirror.x2, mirror.y2);
              if (res && res.t > 0.01 && res.t < closestT) {
                closestT = res.t;
                intersection = res.point;
                hitType = 'mirror';
                hitElement = mirror;
                
                // Calculate normal
                const dx = mirror.x2 - mirror.x1;
                const dy = mirror.y2 - mirror.y1;
                const len = Math.sqrt(dx * dx + dy * dy);
                normalX = -dy / len;
                normalY = dx / len;
                
                // Ensure normal points against incoming ray
                if (rdx * normalX + rdy * normalY > 0) {
                  normalX = -normalX;
                  normalY = -normalY;
                }
              }
            });

            // Check blockers
            blockers.forEach(blocker => {
              const res = checkLineIntersection(rx, ry, rdx, rdy, blocker.x1, blocker.y1, blocker.x2, blocker.y2);
              if (res && res.t > 0.01 && res.t < closestT) {
                closestT = res.t;
                intersection = res.point;
                hitType = 'blocker';
                hitElement = blocker;
              }
            });

            // Check lenses
            lenses.forEach(lens => {
              const res = checkCircleIntersection(rx, ry, rdx, rdy, lens.x, lens.y, lens.r);
              if (res && res.t > 0.01 && res.t < closestT) {
                closestT = res.t;
                intersection = res.point;
                hitType = 'lens';
                hitElement = lens;

                // Normal is outward radial from circle center
                normalX = (intersection.x - lens.x) / lens.r;
                normalY = (intersection.y - lens.y) / lens.r;

                // Adjust normal based on entry/exit
                if (rdx * normalX + rdy * normalY > 0) {
                  // Exiting
                  normalX = -normalX;
                  normalY = -normalY;
                }
              }
            });

            if (intersection) {
              path.push(intersection);
              if (hitType === 'blocker') {
                break; // Stop ray tracing
              } else if (hitType === 'mirror') {
                // Perfect reflection
                const dot = rdx * normalX + rdy * normalY;
                rdx = rdx - 2 * dot * normalX;
                rdy = rdy - 2 * dot * normalY;
                rx = intersection.x;
                ry = intersection.y;
              } else if (hitType === 'lens') {
                // Refraction (Snell's Law)
                const dot = rdx * normalX + rdy * normalY; // -cos(theta_1)
                const cos1 = -dot;
                
                // Determine refractive indices
                let n1 = 1.0;
                let n2 = hitElement.n;
                
                // Check if entering or exiting
                const exiting = (rdx * (intersection.x - hitElement.x) + rdy * (intersection.y - hitElement.y)) > 0;
                if (exiting) {
                  n1 = hitElement.n;
                  n2 = 1.0;
                }

                const r = n1 / n2;
                const sin2_t = r * r * (1 - cos1 * cos1);
                
                if (sin2_t > 1.0) {
                  // Total Internal Reflection
                  const dotRefl = rdx * normalX + rdy * normalY;
                  rdx = rdx - 2 * dotRefl * normalX;
                  rdy = rdy - 2 * dotRefl * normalY;
                } else {
                  // Refraction direction vector
                  const cos2 = Math.sqrt(1.0 - sin2_t);
                  rdx = r * rdx + (r * cos1 - cos2) * normalX;
                  rdy = r * rdy + (r * cos1 - cos2) * normalY;
                }
                rx = intersection.x;
                ry = intersection.y;
              }
            } else {
              // Ray exits canvas
              path.push({
                x: rx + rdx * 1200,
                y: ry + rdy * 1200
              });
              break;
            }
          }

          // Draw the ray path
          ctx.beginPath();
          ctx.moveTo(path[0].x, path[0].y);
          for (let i = 1; i < path.length; i++) {
            ctx.lineTo(path[i].x, path[i].y);
          }
          
          ctx.strokeStyle = laser.color;
          ctx.lineWidth = laser.rayCount > 5 ? 1.5 : 2.5;
          ctx.globalAlpha = laser.rayCount > 10 ? 0.35 : 0.7;
          ctx.shadowColor = laser.color;
          ctx.shadowBlur = laser.rayCount > 10 ? 4 : 8;
          ctx.stroke();
          
          ctx.globalAlpha = 1.0;
          ctx.shadowBlur = 0;
        });
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [lasers, mirrors, lenses, blockers, selectedElement]);

  // Utility Ray Casting Math Functions
  const checkLineIntersection = (x3, y3, dx, dy, x1, y1, x2, y2) => {
    const x4 = x3 + dx;
    const y4 = y3 + dy;
    
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(den) < 0.0001) return null;
    
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den;
    
    // Convert to ray formulation:
    // We solved: A + t(B-A) = P + u D
    // t is along segment AB, u is along ray direction.
    // Let's map back to our standard t and u.
    const segmentDx = x2 - x1;
    const segmentDy = y2 - y1;
    
    // Standard Cramer's solve for:
    // Px + ray_t * dx = x1 + seg_u * segmentDx
    // Py + ray_t * dy = y1 + seg_u * segmentDy
    const denom = dx * segmentDy - dy * segmentDx;
    if (Math.abs(denom) < 0.0001) return null;
    
    const ray_t = (segmentDx * (y3 - y1) - segmentDy * (x3 - x1)) / denom;
    const seg_u = (dx * (y3 - y1) - dy * (x3 - x1)) / denom;
    
    if (ray_t >= 0 && seg_u >= 0 && seg_u <= 1) {
      return {
        t: ray_t,
        point: { x: x3 + dx * ray_t, y: y3 + dy * ray_t }
      };
    }
    return null;
  };

  const checkCircleIntersection = (ox, oy, dx, dy, cx, cy, r) => {
    // Ray-Circle intersection
    const wx = ox - cx;
    const wy = oy - cy;
    
    const b = wx * dx + wy * dy;
    const c = (wx * wx + wy * wy) - r * r;
    
    const disc = b * b - c;
    if (disc < 0) return null;
    
    const discSqrt = Math.sqrt(disc);
    let t1 = -b - discSqrt;
    let t2 = -b + discSqrt;
    
    let t = -1;
    if (t1 > 0.01) t = t1;
    else if (t2 > 0.01) t = t2;
    
    if (t > 0.01) {
      return {
        t: t,
        point: { x: ox + dx * t, y: oy + dy * t }
      };
    }
    return null;
  };

  // Drag and Drop Mouse Handlers
  const handleMouseDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    
    // Check if we clicked handles or centers of objects
    // 1. Lasers
    for (let l of lasers) {
      // Rotation handle
      const rx = l.x + Math.cos(l.angle) * 45;
      const ry = l.y + Math.sin(l.angle) * 45;
      if (Math.hypot(mx - rx, my - ry) < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'laser', id: l.id, part: 'rotation' },
          startX: mx,
          startY: my,
          originalData: { ...l }
        };
        setSelectedElement({ type: 'laser', id: l.id });
        setActiveTab('lasers');
        return;
      }
      // Center
      if (Math.hypot(mx - l.x, my - l.y) < 20) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'laser', id: l.id, part: 'center' },
          startX: mx,
          startY: my,
          originalData: { ...l }
        };
        setSelectedElement({ type: 'laser', id: l.id });
        setActiveTab('lasers');
        return;
      }
    }

    // 2. Lenses
    for (let len of lenses) {
      // Resize handle
      const rx = len.x + len.r;
      const ry = len.y;
      if (Math.hypot(mx - rx, my - ry) < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'lens', id: len.id, part: 'resize' },
          startX: mx,
          startY: my,
          originalData: { ...len }
        };
        setSelectedElement({ type: 'lens', id: len.id });
        setActiveTab('lenses');
        return;
      }
      // Center
      if (Math.hypot(mx - len.x, my - len.y) < len.r) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'lens', id: len.id, part: 'center' },
          startX: mx,
          startY: my,
          originalData: { ...len }
        };
        setSelectedElement({ type: 'lens', id: len.id });
        setActiveTab('lenses');
        return;
      }
    }

    // 3. Mirrors
    for (let m of mirrors) {
      if (Math.hypot(mx - m.x1, my - m.y1) < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'mirror', id: m.id, part: 'p1' },
          startX: mx,
          startY: my,
          originalData: { ...m }
        };
        setSelectedElement({ type: 'mirror', id: m.id });
        setActiveTab('mirrors');
        return;
      }
      if (Math.hypot(mx - m.x2, my - m.y2) < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'mirror', id: m.id, part: 'p2' },
          startX: mx,
          startY: my,
          originalData: { ...m }
        };
        setSelectedElement({ type: 'mirror', id: m.id });
        setActiveTab('mirrors');
        return;
      }
      // Center (click on line)
      const dist = distToSegment({ x: mx, y: my }, { x: m.x1, y: m.y1 }, { x: m.x2, y: m.y2 });
      if (dist < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'mirror', id: m.id, part: 'center' },
          startX: mx,
          startY: my,
          originalData: { ...m }
        };
        setSelectedElement({ type: 'mirror', id: m.id });
        setActiveTab('mirrors');
        return;
      }
    }

    // 4. Blockers
    for (let b of blockers) {
      if (Math.hypot(mx - b.x1, my - b.y1) < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'blocker', id: b.id, part: 'p1' },
          startX: mx,
          startY: my,
          originalData: { ...b }
        };
        setSelectedElement({ type: 'blocker', id: b.id });
        setActiveTab('blockers');
        return;
      }
      if (Math.hypot(mx - b.x2, my - b.y2) < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'blocker', id: b.id, part: 'p2' },
          startX: mx,
          startY: my,
          originalData: { ...b }
        };
        setSelectedElement({ type: 'blocker', id: b.id });
        setActiveTab('blockers');
        return;
      }
      const dist = distToSegment({ x: mx, y: my }, { x: b.x1, y: b.y1 }, { x: b.x2, y: b.y2 });
      if (dist < 10) {
        dragRef.current = {
          isDragging: true,
          element: { type: 'blocker', id: b.id, part: 'center' },
          startX: mx,
          startY: my,
          originalData: { ...b }
        };
        setSelectedElement({ type: 'blocker', id: b.id });
        setActiveTab('blockers');
        return;
      }
    }

    // Clicked empty space
    setSelectedElement(null);
  };

  const handleMouseMove = (e) => {
    if (!dragRef.current.isDragging) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    
    const dx = mx - dragRef.current.startX;
    const dy = my - dragRef.current.startY;
    const { type, id, part } = dragRef.current.element;
    const orig = dragRef.current.originalData;

    setCurrentPreset('custom');

    if (type === 'laser') {
      setLasers(prev => prev.map(l => {
        if (l.id !== id) return l;
        if (part === 'center') {
          return { ...l, x: orig.x + dx, y: orig.y + dy };
        } else if (part === 'rotation') {
          const newAngle = Math.atan2(my - l.y, mx - l.x);
          return { ...l, angle: newAngle };
        }
        return l;
      }));
    } else if (type === 'lens') {
      setLenses(prev => prev.map(len => {
        if (len.id !== id) return len;
        if (part === 'center') {
          return { ...len, x: orig.x + dx, y: orig.y + dy };
        } else if (part === 'resize') {
          const newR = Math.max(10, Math.hypot(mx - len.x, my - len.y));
          return { ...len, r: newR };
        }
        return len;
      }));
    } else if (type === 'mirror') {
      setMirrors(prev => prev.map(m => {
        if (m.id !== id) return m;
        if (part === 'p1') {
          return { ...m, x1: orig.x1 + dx, y1: orig.y1 + dy };
        } else if (part === 'p2') {
          return { ...m, x2: orig.x2 + dx, y2: orig.y2 + dy };
        } else if (part === 'center') {
          return {
            ...m,
            x1: orig.x1 + dx,
            y1: orig.y1 + dy,
            x2: orig.x2 + dx,
            y2: orig.y2 + dy
          };
        }
        return m;
      }));
    } else if (type === 'blocker') {
      setBlockers(prev => prev.map(b => {
        if (b.id !== id) return b;
        if (part === 'p1') {
          return { ...b, x1: orig.x1 + dx, y1: orig.y1 + dy };
        } else if (part === 'p2') {
          return { ...b, x2: orig.x2 + dx, y2: orig.y2 + dy };
        } else if (part === 'center') {
          return {
            ...b,
            x1: orig.x1 + dx,
            y1: orig.y1 + dy,
            x2: orig.x2 + dx,
            y2: orig.y2 + dy
          };
        }
        return b;
      }));
    }
  };

  const handleMouseUp = () => {
    dragRef.current.isDragging = false;
    dragRef.current.element = null;
  };

  // Math helper: distance from point to segment
  const distToSegment = (p, v, w) => {
    const l2 = Math.hypot(v.x - w.x, v.y - w.y) ** 2;
    if (l2 === 0) return Math.hypot(p.x - v.x, p.y - v.y);
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
  };

  // Add elements helpers
  const addLaser = () => {
    const newId = 'laser_' + Date.now();
    setLasers([...lasers, {
      id: newId,
      x: 100,
      y: 100 + Math.random() * 200,
      angle: 0,
      color: '#00f2fe',
      rayCount: 10,
      spread: 5,
      intensity: 1
    }]);
    setSelectedElement({ type: 'laser', id: newId });
    setActiveTab('lasers');
  };

  const addMirror = () => {
    const newId = 'mirror_' + Date.now();
    setMirrors([...mirrors, {
      id: newId,
      x1: 400,
      y1: 150,
      x2: 400,
      y2: 350
    }]);
    setSelectedElement({ type: 'mirror', id: newId });
    setActiveTab('mirrors');
  };

  const addLens = () => {
    const newId = 'lens_' + Date.now();
    setLenses([...lenses, {
      id: newId,
      x: 350,
      y: 250,
      r: 60,
      n: 1.5
    }]);
    setSelectedElement({ type: 'lens', id: newId });
    setActiveTab('lenses');
  };

  const addBlocker = () => {
    const newId = 'blocker_' + Date.now();
    setBlockers([...blockers, {
      id: newId,
      x1: 450,
      y1: 200,
      x2: 450,
      y2: 300
    }]);
    setSelectedElement({ type: 'blocker', id: newId });
    setActiveTab('blockers');
  };

  // Delete selected item
  const deleteSelected = () => {
    if (!selectedElement) return;
    const { type, id } = selectedElement;
    if (type === 'laser') setLasers(lasers.filter(l => l.id !== id));
    if (type === 'mirror') setMirrors(mirrors.filter(m => m.id !== id));
    if (type === 'lens') setLenses(lenses.filter(len => len.id !== id));
    if (type === 'blocker') setBlockers(blockers.filter(b => b.id !== id));
    setSelectedElement(null);
  };

  // Value updating handlers
  const updateSelectedLaser = (key, val) => {
    setLasers(prev => prev.map(l => l.id === selectedElement.id ? { ...l, [key]: val } : l));
  };

  const updateSelectedLens = (key, val) => {
    setLenses(prev => prev.map(l => l.id === selectedElement.id ? { ...l, [key]: val } : l));
  };

  const getSelectedData = () => {
    if (!selectedElement) return null;
    const { type, id } = selectedElement;
    if (type === 'laser') return lasers.find(l => l.id === id);
    if (type === 'mirror') return mirrors.find(m => m.id === id);
    if (type === 'lens') return lenses.find(len => len.id === id);
    if (type === 'blocker') return blockers.find(b => b.id === id);
    return null;
  };

  const selectedData = getSelectedData();

  return (
    <div className="simulation-container glass-panel">
      <div className="simulation-header">
        <div className="simulation-title-section">
          <Sun className="pulse-icon text-primary-color" />
          <div>
            <h3>Interactive Optics Playground</h3>
            <p className="subtitle">Real-time light ray refraction & reflection engine</p>
          </div>
        </div>
        <div className="preset-buttons">
          <button 
            className={`preset-btn ${currentPreset === 'focus' ? 'active' : ''}`}
            onClick={() => applyPreset('focus')}
          >
            Lens Focus
          </button>
          <button 
            className={`preset-btn ${currentPreset === 'prism' ? 'active' : ''}`}
            onClick={() => applyPreset('prism')}
          >
            Prism Bending
          </button>
          <button 
            className={`preset-btn ${currentPreset === 'reflection' ? 'active' : ''}`}
            onClick={() => applyPreset('reflection')}
          >
            Mirrors Room
          </button>
          <button 
            className="preset-btn reset"
            onClick={() => applyPreset('empty')}
          >
            <RotateCcw size={14} /> Clear Board
          </button>
        </div>
      </div>

      <div className="simulation-workspace">
        <div className="canvas-wrapper">
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          />
          <div className="workspace-tip">
            <Info size={12} /> Drag components to move. Drag edge circles to rotate lasers or resize lenses.
          </div>
        </div>

        <div className="simulation-controls">
          <div className="add-tools">
            <h4>Add Components</h4>
            <div className="tool-grid">
              <button onClick={addLaser} className="tool-btn add-laser">
                <Plus size={16} /> Laser
              </button>
              <button onClick={addMirror} className="tool-btn add-mirror">
                <Plus size={16} /> Mirror
              </button>
              <button onClick={addLens} className="tool-btn add-lens">
                <Plus size={16} /> Refraction Lens
              </button>
              <button onClick={addBlocker} className="tool-btn add-blocker">
                <Plus size={16} /> Blocker
              </button>
            </div>
          </div>

          <div className="properties-panel">
            <div className="properties-header">
              <h4>Properties Panel</h4>
              {selectedElement && (
                <button onClick={deleteSelected} className="delete-btn" title="Delete Element">
                  <Trash2 size={16} />
                </button>
              )}
            </div>

            {selectedElement ? (
              <div className="properties-body">
                <div className="element-badge" style={{ 
                  borderColor: selectedElement.type === 'laser' ? '#00f2fe' : 
                               selectedElement.type === 'mirror' ? '#38ef7d' : 
                               selectedElement.type === 'lens' ? '#c084fc' : '#ff416c'
                }}>
                  Selected: {selectedElement.type.toUpperCase()}
                </div>

                {selectedElement.type === 'laser' && selectedData && (
                  <div className="control-groups">
                    <div className="control-group">
                      <label>Color Source</label>
                      <div className="color-presets">
                        {['#00f2fe', '#38ef7d', '#ff007f', '#ffc837', '#ffffff'].map(c => (
                          <button
                            key={c}
                            className={`color-dot ${selectedData.color === c ? 'active' : ''}`}
                            style={{ backgroundColor: c }}
                            onClick={() => updateSelectedLaser('color', c)}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="control-group">
                      <div className="label-val">
                        <label>Ray Count</label>
                        <span>{selectedData.rayCount}</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="50"
                        value={selectedData.rayCount}
                        onChange={(e) => updateSelectedLaser('rayCount', parseInt(e.target.value))}
                      />
                    </div>

                    <div className="control-group">
                      <div className="label-val">
                        <label>Beam Spread (°)</label>
                        <span>{selectedData.spread}°</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="45"
                        value={selectedData.spread}
                        onChange={(e) => updateSelectedLaser('spread', parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                )}

                {selectedElement.type === 'lens' && selectedData && (
                  <div className="control-groups">
                    <div className="control-group">
                      <div className="label-val">
                        <label>Refractive Index (n)</label>
                        <span>{selectedData.n.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="1.0"
                        max="2.2"
                        step="0.05"
                        value={selectedData.n}
                        onChange={(e) => updateSelectedLens('n', parseFloat(e.target.value))}
                      />
                      <div className="refraction-presets">
                        <span onClick={() => updateSelectedLens('n', 1.0)} className="ref-tag">Vacuum (1.0)</span>
                        <span onClick={() => updateSelectedLens('n', 1.33)} className="ref-tag">Water (1.33)</span>
                        <span onClick={() => updateSelectedLens('n', 1.5)} className="ref-tag">Glass (1.50)</span>
                        <span onClick={() => updateSelectedLens('n', 1.8)} className="ref-tag">Flint (1.80)</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedElement.type === 'mirror' && (
                  <div className="properties-message">
                    <p>Perfect reflective surface. Drag either endpoint to rotate/resize or drag the center line to relocate.</p>
                  </div>
                )}

                {selectedElement.type === 'blocker' && (
                  <div className="properties-message">
                    <p>Absorption obstacle. Blocks all incident light rays completely.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="no-selection-msg">
                <Info size={24} />
                <p>Click on any laser, mirror, lens, or blocker on the canvas to configure its advanced optical properties.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
