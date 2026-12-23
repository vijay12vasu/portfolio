import { useEffect, useRef } from 'react';

const PEARL_BG = '#EFF0F4';
const INDIGO_HEX = '79, 70, 229';
const TEAL_HEX = '13, 148, 136';
const INK_HEX = '17, 19, 24';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  zCam: number;
  persp: number;
}

interface NodePadSpec {
  id: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  accent?: 'indigo' | 'teal';
}

interface TracePathSpec {
  waypoints: [number, number][];
}

interface PlateSpec {
  id: 'data' | 'core' | 'ui';
  label: string;
  baseY: number;
  nodes: NodePadSpec[];
  traces: TracePathSpec[];
}

interface PacketSpec {
  kind: 'horizontal' | 'vertical';
  accent: 'indigo' | 'teal';
  speed: number;
  offset: number;
  // For horizontal packets
  plateIndex?: number;
  traceIndex?: number;
  // For vertical packets
  fromPlate?: number;
  toPlate?: number;
  x?: number;
  z?: number;
  targetNodeId?: string;
}

const PLATE_HALF_W = 128;
const PLATE_HALF_D = 98;
const PLATE_CORNER_R = 14;
const PLATE_THICKNESS = 8;

const SYSTEM_PLATES: PlateSpec[] = [
  {
    id: 'data',
    label: '03 // DATA',
    baseY: -80,
    nodes: [
      { id: 'd-store-a', x: -72, z: -42, w: 22, d: 18, h: 7, accent: 'teal' },
      { id: 'd-store-b', x: -72, z: 34, w: 20, d: 16, h: 6 },
      { id: 'd-index', x: 0, z: 0, w: 28, d: 22, h: 8, accent: 'indigo' },
      { id: 'd-cache', x: 74, z: -38, w: 20, d: 16, h: 6, accent: 'teal' },
      { id: 'd-vault', x: 68, z: 42, w: 24, d: 18, h: 7 },
    ],
    traces: [
      { waypoints: [[-72, -42], [-28, -42], [-28, 0], [0, 0]] },
      { waypoints: [[0, 0], [36, 0], [36, 42], [68, 42]] },
      { waypoints: [[-72, 34], [-28, 34], [-28, 0], [0, 0], [74, 0], [74, -38]] },
    ],
  },
  {
    id: 'core',
    label: '02 // CORE',
    baseY: 0,
    nodes: [
      { id: 'c-ingest', x: -72, z: -42, w: 22, d: 18, h: 7, accent: 'indigo' },
      { id: 'c-router', x: -16, z: -42, w: 18, d: 16, h: 6 },
      { id: 'c-engine', x: 0, z: 0, w: 30, d: 24, h: 9, accent: 'indigo' },
      { id: 'c-worker', x: 74, z: -38, w: 20, d: 18, h: 7, accent: 'teal' },
      { id: 'c-queue', x: -64, z: 42, w: 20, d: 16, h: 6 },
      { id: 'c-guard', x: 68, z: 42, w: 22, d: 18, h: 7, accent: 'teal' },
    ],
    traces: [
      { waypoints: [[-72, -42], [-16, -42], [-16, 0], [0, 0]] },
      { waypoints: [[0, 0], [42, 0], [42, -38], [74, -38]] },
      { waypoints: [[-64, 42], [0, 42], [0, 0]] },
      { waypoints: [[0, 0], [0, 42], [68, 42]] },
    ],
  },
  {
    id: 'ui',
    label: '01 // UI',
    baseY: 80,
    nodes: [
      { id: 'u-shell', x: -72, z: -42, w: 24, d: 18, h: 6, accent: 'indigo' },
      { id: 'u-canvas', x: 0, z: 0, w: 28, d: 22, h: 7, accent: 'teal' },
      { id: 'u-state', x: 74, z: -38, w: 20, d: 16, h: 6 },
      { id: 'u-bridge', x: 68, z: 42, w: 22, d: 16, h: 6, accent: 'indigo' },
    ],
    traces: [
      { waypoints: [[-72, -42], [-72, 0], [0, 0]] },
      { waypoints: [[0, 0], [74, 0], [74, -38]] },
      { waypoints: [[0, 0], [0, 42], [68, 42]] },
    ],
  },
];

// Vertical interconnect bus columns shared across the stacked plates
const VERTICAL_BUSES: { x: number; z: number; fromPlate: number; toPlate: number; accent: 'indigo' | 'teal' }[] = [
  { x: -72, z: -42, fromPlate: 0, toPlate: 1, accent: 'indigo' },
  { x: 0, z: 0, fromPlate: 0, toPlate: 1, accent: 'teal' },
  { x: 74, z: -38, fromPlate: 0, toPlate: 1, accent: 'teal' },
  { x: 68, z: 42, fromPlate: 0, toPlate: 1, accent: 'indigo' },
  { x: -72, z: -42, fromPlate: 1, toPlate: 2, accent: 'indigo' },
  { x: 0, z: 0, fromPlate: 1, toPlate: 2, accent: 'indigo' },
  { x: 74, z: -38, fromPlate: 1, toPlate: 2, accent: 'teal' },
  { x: 68, z: 42, fromPlate: 1, toPlate: 2, accent: 'teal' },
];

// 12 smooth packets traveling horizontally inside plates & vertically across interconnects
const PACKETS: PacketSpec[] = [
  { kind: 'horizontal', plateIndex: 0, traceIndex: 0, speed: 0.34, offset: 0.08, accent: 'teal' },
  { kind: 'horizontal', plateIndex: 0, traceIndex: 1, speed: 0.30, offset: 0.56, accent: 'indigo' },
  { kind: 'horizontal', plateIndex: 0, traceIndex: 2, speed: 0.28, offset: 0.31, accent: 'teal' },
  { kind: 'horizontal', plateIndex: 1, traceIndex: 0, speed: 0.39, offset: 0.14, accent: 'indigo' },
  { kind: 'horizontal', plateIndex: 1, traceIndex: 1, speed: 0.35, offset: 0.67, accent: 'teal' },
  { kind: 'horizontal', plateIndex: 1, traceIndex: 2, speed: 0.32, offset: 0.44, accent: 'indigo' },
  { kind: 'horizontal', plateIndex: 1, traceIndex: 3, speed: 0.36, offset: 0.85, accent: 'teal' },
  { kind: 'horizontal', plateIndex: 2, traceIndex: 0, speed: 0.33, offset: 0.22, accent: 'indigo' },
  { kind: 'horizontal', plateIndex: 2, traceIndex: 1, speed: 0.37, offset: 0.74, accent: 'teal' },
  { kind: 'vertical', fromPlate: 0, toPlate: 1, x: 0, z: 0, speed: 0.44, offset: 0.12, accent: 'indigo', targetNodeId: 'c-engine' },
  { kind: 'vertical', fromPlate: 1, toPlate: 2, x: -72, z: -42, speed: 0.41, offset: 0.52, accent: 'indigo', targetNodeId: 'u-shell' },
  { kind: 'vertical', fromPlate: 2, toPlate: 1, x: 68, z: 42, speed: 0.38, offset: 0.81, accent: 'teal', targetNodeId: 'c-guard' },
];

// Counter-clockwise top perimeter of a rounded rectangle in (x, z) plane looking down from +Y
function buildRoundedPlatePerimeter(halfW: number, halfD: number, r: number, segsPerCorner = 5): [number, number][] {
  const pts: [number, number][] = [];
  const corners: { cx: number; cz: number; startAngle: number }[] = [
    { cx: halfW - r, cz: halfD - r, startAngle: 0 }, // front-right (+X, +Z) -> sweep 0..PI/2? Wait: x = cx + r*cos(a), z = cz + r*sin(a)
    { cx: halfW - r, cz: -halfD + r, startAngle: -Math.PI / 2 },
    { cx: -halfW + r, cz: -halfD + r, startAngle: Math.PI },
    { cx: -halfW + r, cz: halfD - r, startAngle: Math.PI / 2 },
  ];
  // Check order so edges go (+W,+D) -> (+W,-D) -> (-W,-D) -> (-W,+D)
  // Corner 0 (bottom-front-right): a from PI/2 down to 0
  // Corner 1 (back-right): a from 0 down to -PI/2
  // Corner 2 (back-left): a from -PI/2 down to -PI
  // Corner 3 (front-left): a from PI down to PI/2
  const ordered = [
    { cx: halfW - r, cz: halfD - r, a0: Math.PI / 2, a1: 0 },
    { cx: halfW - r, cz: -halfD + r, a0: 0, a1: -Math.PI / 2 },
    { cx: -halfW + r, cz: -halfD + r, a0: -Math.PI / 2, a1: -Math.PI },
    { cx: -halfW + r, cz: halfD - r, a0: Math.PI, a1: Math.PI / 2 },
  ];
  void corners;

  for (const c of ordered) {
    for (let i = 0; i <= segsPerCorner; i++) {
      const a = c.a0 + ((c.a1 - c.a0) * i) / segsPerCorner;
      pts.push([c.cx + Math.cos(a) * r, c.cz + Math.sin(a) * r]);
    }
  }
  return pts;
}

const PLATE_PERIMETER = buildRoundedPlatePerimeter(PLATE_HALF_W, PLATE_HALF_D, PLATE_CORNER_R, 5);

function samplePolyline(waypoints: [number, number][], t: number): [number, number] {
  if (waypoints.length === 0) return [0, 0];
  if (waypoints.length === 1) return waypoints[0];

  let totalLen = 0;
  const segLens: number[] = [];
  for (let i = 0; i < waypoints.length - 1; i++) {
    const dx = waypoints[i + 1][0] - waypoints[i][0];
    const dz = waypoints[i + 1][1] - waypoints[i][1];
    const len = Math.hypot(dx, dz);
    segLens.push(len);
    totalLen += len;
  }

  let targetDist = Math.max(0, Math.min(1, t)) * totalLen;
  for (let i = 0; i < segLens.length; i++) {
    const len = segLens[i];
    if (targetDist <= len || i === segLens.length - 1) {
      const localT = len > 0 ? targetDist / len : 0;
      return [
        waypoints[i][0] + (waypoints[i + 1][0] - waypoints[i][0]) * localT,
        waypoints[i][1] + (waypoints[i + 1][1] - waypoints[i][1]) * localT,
      ];
    }
    targetDist -= len;
  }
  return waypoints[waypoints.length - 1];
}

/**
 * 60fps pure-2D-canvas interactive 3D Exploded Isometric System Architecture Stack on #EFF0F4 Pearl.
 * Renders 3 milled isometric hardware/software layers (03 // DATA, 02 // CORE, 01 // UI)
 * with extruded bevel edges, downward cast shadows, engraved 6x6 grid + Manhattan PCB traces,
 * 3D micro-node pads, vertical bus interconnects, live #4F46E5/#0D9488 packet trails,
 * expanding surface node ripples, and damped-spring desktop hover explode & tilt physics.
 */
export function HeroCanvas({ inView }: { inView: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ clientX: 0, clientY: 0, normX: 0, normY: 0, active: false });
  const smoothRef = useRef({
    yaw: 0.68,
    pitch: 0.52,
    explode: 0,
  });
  const inViewRef = useRef(inView);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    inViewRef.current = inView;
    syncLoopRef.current?.();
  }, [inView]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 1280;
    let height = 720;
    let rafId: number | null = null;
    let lastTimestamp = performance.now();
    let elapsedTime = 1.6;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(320, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = PEARL_BG;
      ctx.fillRect(0, 0, width, height);

      const isMobile = width < 768;
      const pointer = pointerRef.current;
      const smooth = smoothRef.current;

      const targetYaw = pointer.active && !reducedMotion && !isMobile ? 0.68 + pointer.normX * 0.14 : 0.68;
      const targetPitch = pointer.active && !reducedMotion && !isMobile ? 0.52 - pointer.normY * 0.08 : 0.52;
      const targetExplode = pointer.active && !reducedMotion && !isMobile ? 1 : 0;

      if (reducedMotion) {
        smooth.yaw = 0.68;
        smooth.pitch = 0.52;
        smooth.explode = 0.2;
      } else {
        smooth.yaw += (targetYaw - smooth.yaw) * 0.075;
        smooth.pitch += (targetPitch - smooth.pitch) * 0.075;
        smooth.explode += (targetExplode - smooth.explode) * 0.07;
      }

      const yaw = smooth.yaw + (reducedMotion ? 0 : Math.sin(timeSec * 0.32) * 0.018);
      const pitch = smooth.pitch;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const stackScale = isMobile
        ? Math.min(width / 390, height / 500, 0.88)
        : Math.min(width / 960, height / 560, 1.46);
      const originX = width * (isMobile ? 0.53 : width < 1160 ? 0.735 : 0.72);
      const originY = height * (isMobile ? 0.55 : 0.515);
      const camDist = 1480;

      const project = (world: Vec3): ProjectedPoint => {
        const x1 = world.x * cosY + world.z * sinY;
        const z1 = -world.x * sinY + world.z * cosY;
        const y2 = world.y * cosP - z1 * sinP;
        const z2 = world.y * sinP + z1 * cosP;
        const persp = camDist / (camDist - z2);
        return {
          sx: originX + x1 * stackScale * persp,
          sy: originY - y2 * stackScale * persp,
          zCam: z2,
          persp,
        };
      };

      // Subtle breathing bob & pointer explode expansion
      const bob = reducedMotion ? 0 : Math.sin(timeSec * 1.15) * 3.5;
      const gapMultiplier = 1 + smooth.explode * 0.24;
      const plateYs = SYSTEM_PLATES.map((plate, idx) => {
        const spreadFactor = idx === 0 ? -1 : idx === 2 ? 1 : 0;
        const bobOffset = idx === 2 ? bob : idx === 0 ? -bob * 0.65 : bob * 0.2;
        return plate.baseY * gapMultiplier + spreadFactor * 3 + bobOffset;
      });

      // Compute screen-space nearest plate / node for interactive hover feedback
      let hoveredPlateIdx: number = 1; // emphasize middle core plate subtly at rest
      let hoveredNodeKey: string | null = null;

      if (pointer.active && !isMobile && !reducedMotion) {
        let bestPlateDist = Infinity;
        for (let idx = 0; idx < SYSTEM_PLATES.length; idx++) {
          const centerProj = project({ x: 0, y: plateYs[idx], z: 0 });
          const d = Math.hypot(pointer.clientX - centerProj.sx, pointer.clientY - centerProj.sy);
          if (d < bestPlateDist && d < 165 * stackScale) {
            bestPlateDist = d;
            hoveredPlateIdx = idx;
          }
        }

        let bestNodeDist = 36 * stackScale;
        for (let idx = 0; idx < SYSTEM_PLATES.length; idx++) {
          const plate = SYSTEM_PLATES[idx];
          const py = plateYs[idx];
          for (const node of plate.nodes) {
            const np = project({ x: node.x, y: py + node.h, z: node.z });
            const d = Math.hypot(pointer.clientX - np.sx, pointer.clientY - np.sy);
            if (d < bestNodeDist) {
              bestNodeDist = d;
              hoveredNodeKey = `${plate.id}:${node.id}`;
            }
          }
        }
      }

      ctx.save();
      if (isMobile) {
        ctx.globalAlpha = 0.48;
      }

      // Helper: draw extruded rounded isometric plate slab + circuitry + nodes
      const drawVerticalBusSegment = (fromIdx: number, toIdx: number) => {
        const yFrom = plateYs[fromIdx];
        const yTo = plateYs[toIdx] - PLATE_THICKNESS;
        const buses = VERTICAL_BUSES.filter((b) => b.fromPlate === fromIdx && b.toPlate === toIdx);

        ctx.save();
        ctx.lineWidth = 1.05;
        ctx.setLineDash([3.5, 4]);
        ctx.strokeStyle = `rgba(${INK_HEX}, 0.16)`;
        for (const bus of buses) {
          const pA = project({ x: bus.x, y: yFrom, z: bus.z });
          const pB = project({ x: bus.x, y: yTo, z: bus.z });
          ctx.beginPath();
          ctx.moveTo(pA.sx, pA.sy);
          ctx.lineTo(pB.sx, pB.sy);
          ctx.stroke();
        }
        ctx.restore();

        if (!reducedMotion) {
          for (const pkt of PACKETS) {
            if (pkt.kind !== 'vertical') continue;
            const matchesSpan =
              (pkt.fromPlate === fromIdx && pkt.toPlate === toIdx) ||
              (pkt.fromPlate === toIdx && pkt.toPlate === fromIdx);
            if (!matchesSpan || pkt.x === undefined || pkt.z === undefined || pkt.fromPlate === undefined || pkt.toPlate === undefined) {
              continue;
            }
            const yStart = pkt.fromPlate < pkt.toPlate ? plateYs[pkt.fromPlate] : plateYs[pkt.fromPlate] - PLATE_THICKNESS;
            const yEnd = pkt.fromPlate < pkt.toPlate ? plateYs[pkt.toPlate] - PLATE_THICKNESS : plateYs[pkt.toPlate];
            const headT = (timeSec * pkt.speed + pkt.offset) % 1;
            const tailT = Math.max(0, headT - 0.16);
            const pHead = project({ x: pkt.x, y: yStart + (yEnd - yStart) * headT, z: pkt.z });
            const pTail = project({ x: pkt.x, y: yStart + (yEnd - yStart) * tailT, z: pkt.z });
            const rgb = pkt.accent === 'indigo' ? INDIGO_HEX : TEAL_HEX;

            ctx.lineWidth = 1.7;
            ctx.strokeStyle = `rgba(${rgb}, 0.56)`;
            ctx.beginPath();
            ctx.moveTo(pTail.sx, pTail.sy);
            ctx.lineTo(pHead.sx, pHead.sy);
            ctx.stroke();

            ctx.fillStyle = `rgba(${rgb}, 0.94)`;
            ctx.beginPath();
            ctx.arc(pHead.sx, pHead.sy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };

      const drawNodePad = (plateId: string, node: NodePadSpec, baseY: number) => {
        const hw = node.w * 0.5;
        const hd = node.d * 0.5;
        const y0 = baseY;
        const y1 = baseY + node.h;
        const isHovered = hoveredNodeKey === `${plateId}:${node.id}`;

        const topPts = [
          project({ x: node.x - hw, y: y1, z: node.z - hd }),
          project({ x: node.x + hw, y: y1, z: node.z - hd }),
          project({ x: node.x + hw, y: y1, z: node.z + hd }),
          project({ x: node.x - hw, y: y1, z: node.z + hd }),
        ];
        const botPts = [
          project({ x: node.x - hw, y: y0, z: node.z - hd }),
          project({ x: node.x + hw, y: y0, z: node.z - hd }),
          project({ x: node.x + hw, y: y0, z: node.z + hd }),
          project({ x: node.x - hw, y: y0, z: node.z + hd }),
        ];

        // Front-right side (+X face: edge 1 -> 2) & front-left side (+Z face: edge 2 -> 3)
        // Check camera-space visibility via 3D edge normal (-dz, 0, dx)
        const boxEdges: { a: number; b: number; dx: number; dz: number; fill: string }[] = [
          { a: 1, b: 2, dx: 0, dz: node.d, fill: isHovered ? '#C7D2FE' : '#C6CCDA' },
          { a: 2, b: 3, dx: -node.w, dz: 0, fill: isHovered ? '#DBEAFE' : '#D5DAE6' },
          { a: 3, b: 0, dx: 0, dz: -node.d, fill: '#D5DAE6' },
          { a: 0, b: 1, dx: node.w, dz: 0, fill: '#C6CCDA' },
        ];

        for (const edge of boxEdges) {
          const nx = -edge.dz;
          const nz = edge.dx;
          const nCamZ = (-nx * sinY + nz * cosY) * cosP;
          if (nCamZ <= 0) continue;

          ctx.fillStyle = edge.fill;
          ctx.beginPath();
          ctx.moveTo(topPts[edge.a].sx, topPts[edge.a].sy);
          ctx.lineTo(topPts[edge.b].sx, topPts[edge.b].sy);
          ctx.lineTo(botPts[edge.b].sx, botPts[edge.b].sy);
          ctx.lineTo(botPts[edge.a].sx, botPts[edge.a].sy);
          ctx.closePath();
          ctx.fill();
        }

        // Top face
        ctx.fillStyle = isHovered ? '#EEF2FF' : '#E4E7EF';
        ctx.beginPath();
        ctx.moveTo(topPts[0].sx, topPts[0].sy);
        ctx.lineTo(topPts[1].sx, topPts[1].sy);
        ctx.lineTo(topPts[2].sx, topPts[2].sy);
        ctx.lineTo(topPts[3].sx, topPts[3].sy);
        ctx.closePath();
        ctx.fill();

        ctx.lineWidth = 0.85;
        ctx.strokeStyle = isHovered ? `rgba(${INDIGO_HEX}, 0.82)` : `rgba(${INK_HEX}, 0.22)`;
        ctx.stroke();

        // Subtle accent indicator pin on primary compute/storage nodes or hovered node
        if (node.accent || isHovered) {
          const pin = project({ x: node.x, y: y1 + 0.5, z: node.z });
          const pinRgb = isHovered || node.accent === 'indigo' ? INDIGO_HEX : TEAL_HEX;
          ctx.fillStyle = `rgba(${pinRgb}, ${isHovered ? 0.98 : 0.85})`;
          ctx.beginPath();
          ctx.arc(pin.sx, pin.sy, isHovered ? 2.4 : 1.85, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const drawPlate = (plateIdx: number) => {
        const plate = SYSTEM_PLATES[plateIdx];
        const yTop = plateYs[plateIdx];
        const yBot = yTop - PLATE_THICKNESS;
        const isActivePlate = hoveredPlateIdx === plateIdx;

        // 1. Soft downward cast shadow onto lower plate or floor
        const shadowDrop = plateIdx === 0 ? 34 : (plateYs[plateIdx] - plateYs[plateIdx - 1]) * 0.42;
        const shadowY = yTop - shadowDrop;
        ctx.beginPath();
        for (let i = 0; i < PLATE_PERIMETER.length; i++) {
          const [px, pz] = PLATE_PERIMETER[i];
          const sp = project({ x: px + 6, y: shadowY, z: pz + 8 });
          if (i === 0) ctx.moveTo(sp.sx, sp.sy);
          else ctx.lineTo(sp.sx, sp.sy);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(${INK_HEX}, ${plateIdx === 0 ? 0.065 : 0.055})`;
        ctx.fill();

        // 2. Project perimeter top & bottom
        const topProj = PLATE_PERIMETER.map(([px, pz]) => project({ x: px, y: yTop, z: pz }));
        const botProj = PLATE_PERIMETER.map(([px, pz]) => project({ x: px, y: yBot, z: pz }));

        // 3. Extruded side bevel edges (only front-facing perimeter segments)
        for (let i = 0; i < PLATE_PERIMETER.length; i++) {
          const j = (i + 1) % PLATE_PERIMETER.length;
          const [ax, az] = PLATE_PERIMETER[i];
          const [bx, bz] = PLATE_PERIMETER[j];
          const dx = bx - ax;
          const dz = bz - az;
          const nx = -dz;
          const nz = dx;
          const len = Math.hypot(nx, nz) || 1;
          const unx = nx / len;
          const unz = nz / len;
          const nCamZ = (-unx * sinY + unz * cosY) * cosP;
          if (nCamZ <= -0.02) continue;

          // Directional bevel shading: left-facing brighter (#DDE1EB), right-facing deeper (#CFD4E0)
          const lightDot = unx * -0.58 + unz * 0.72;
          const bevelFill = lightDot > 0.15 ? '#DDE1EB' : '#CFD4E0';

          ctx.fillStyle = bevelFill;
          ctx.beginPath();
          ctx.moveTo(topProj[i].sx, topProj[i].sy);
          ctx.lineTo(topProj[j].sx, topProj[j].sy);
          ctx.lineTo(botProj[j].sx, botProj[j].sy);
          ctx.lineTo(botProj[i].sx, botProj[i].sy);
          ctx.closePath();
          ctx.fill();

          // Overlap-safe hairline bevel border
          ctx.lineWidth = 0.65;
          ctx.strokeStyle = bevelFill;
          ctx.stroke();
        }

        // Bottom outer bevel edge hairline for crisp architectural silhouette
        ctx.beginPath();
        let startedFront = false;
        for (let i = 0; i < PLATE_PERIMETER.length; i++) {
          const j = (i + 1) % PLATE_PERIMETER.length;
          const [ax, az] = PLATE_PERIMETER[i];
          const [bx, bz] = PLATE_PERIMETER[j];
          const nx = -(bz - az);
          const nz = bx - ax;
          const nCamZ = (-nx * sinY + nz * cosY) * cosP;
          if (nCamZ > 0) {
            if (!startedFront) {
              ctx.moveTo(botProj[i].sx, botProj[i].sy);
              startedFront = true;
            }
            ctx.lineTo(botProj[j].sx, botProj[j].sy);
          } else if (startedFront) {
            startedFront = false;
          }
        }
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = `rgba(${INK_HEX}, 0.15)`;
        ctx.stroke();

        // 4. Translucent matte porcelain top surface with subtle diagonal sheen
        const tl = project({ x: -PLATE_HALF_W, y: yTop, z: -PLATE_HALF_D });
        const br = project({ x: PLATE_HALF_W, y: yTop, z: PLATE_HALF_D });
        const grad = ctx.createLinearGradient(tl.sx, tl.sy, br.sx, br.sy);
        grad.addColorStop(0, 'rgba(249, 250, 252, 0.92)');
        grad.addColorStop(0.55, 'rgba(249, 250, 252, 0.86)');
        grad.addColorStop(1, 'rgba(235, 238, 245, 0.84)');

        ctx.beginPath();
        for (let i = 0; i < topProj.length; i++) {
          if (i === 0) ctx.moveTo(topProj[i].sx, topProj[i].sy);
          else ctx.lineTo(topProj[i].sx, topProj[i].sy);
        }
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp 1px top rim highlight
        ctx.lineWidth = isActivePlate ? 1.15 : 0.95;
        ctx.strokeStyle = isActivePlate ? `rgba(${INDIGO_HEX}, 0.34)` : `rgba(${INK_HEX}, 0.14)`;
        ctx.stroke();

        // 5. Delicate 6x6 engraved dot grid inside top surface
        ctx.fillStyle = `rgba(${INK_HEX}, 0.14)`;
        const gridPath = new Path2D();
        for (let gx = -2.5; gx <= 2.5; gx += 1) {
          for (let gz = -2.5; gz <= 2.5; gz += 1) {
            const dp = project({ x: gx * 34, y: yTop, z: gz * 26 });
            gridPath.moveTo(dp.sx + 0.85, dp.sy);
            gridPath.arc(dp.sx, dp.sy, 0.85, 0, Math.PI * 2);
          }
        }
        ctx.fill(gridPath);

        // 6. Manhattan PCB traces inside plate
        ctx.lineWidth = 1.0;
        ctx.strokeStyle = `rgba(${INK_HEX}, 0.13)`;
        const tracePath = new Path2D();
        for (const trace of plate.traces) {
          trace.waypoints.forEach(([wx, wz], wIdx) => {
            const tp = project({ x: wx, y: yTop, z: wz });
            if (wIdx === 0) tracePath.moveTo(tp.sx, tp.sy);
            else tracePath.lineTo(tp.sx, tp.sy);
          });
        }
        ctx.stroke(tracePath);

        // 7. Horizontal signal packet trails & isometric node surface ripples
        if (!reducedMotion) {
          for (const pkt of PACKETS) {
            if (pkt.kind !== 'horizontal' || pkt.plateIndex !== plateIdx || pkt.traceIndex === undefined) continue;
            const trace = plate.traces[pkt.traceIndex];
            if (!trace) continue;
            const headT = (timeSec * pkt.speed + pkt.offset) % 1;
            const tailSteps = 4;
            const rgb = pkt.accent === 'indigo' ? INDIGO_HEX : TEAL_HEX;

            for (let s = 0; s < tailSteps; s++) {
              const t0 = Math.max(0, headT - ((s + 1) / tailSteps) * 0.13);
              const t1 = Math.max(0, headT - (s / tailSteps) * 0.13);
              const [x0, z0] = samplePolyline(trace.waypoints, t0);
              const [x1, z1] = samplePolyline(trace.waypoints, t1);
              const p0 = project({ x: x0, y: yTop + 0.5, z: z0 });
              const p1 = project({ x: x1, y: yTop + 0.5, z: z1 });
              ctx.lineWidth = 1.65;
              ctx.strokeStyle = `rgba(${rgb}, ${(0.58 * (1 - s / tailSteps)).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(p0.sx, p0.sy);
              ctx.lineTo(p1.sx, p1.sy);
              ctx.stroke();
            }

            const [hx, hz] = samplePolyline(trace.waypoints, headT);
            const pHead = project({ x: hx, y: yTop + 0.5, z: hz });
            ctx.fillStyle = `rgba(${rgb}, 0.96)`;
            ctx.beginPath();
            ctx.arc(pHead.sx, pHead.sy, 2.15, 0, Math.PI * 2);
            ctx.fill();

            // Emit crisp elliptical micro-ring ripple when packet arrives at destination node
            if (headT > 0.86 || headT < 0.14) {
              const rippleProgress = headT > 0.86 ? (headT - 0.86) / 0.28 : (headT + 0.14) / 0.28;
              const [nx, nz] = trace.waypoints[trace.waypoints.length - 1];
              const radius = 8 + rippleProgress * 18;
              ctx.beginPath();
              for (let aIdx = 0; aIdx <= 16; aIdx++) {
                const a = (aIdx / 16) * Math.PI * 2;
                const rp = project({ x: nx + Math.cos(a) * radius, y: yTop + 0.4, z: nz + Math.sin(a) * radius });
                if (aIdx === 0) ctx.moveTo(rp.sx, rp.sy);
                else ctx.lineTo(rp.sx, rp.sy);
              }
              ctx.lineWidth = 1.0;
              ctx.strokeStyle = `rgba(${rgb}, ${(0.45 * (1 - rippleProgress)).toFixed(3)})`;
              ctx.stroke();
            }
          }

          // Vertical packet arrival ripples at top/middle layer nodes
          for (const pkt of PACKETS) {
            if (pkt.kind !== 'vertical' || pkt.toPlate !== plateIdx || pkt.x === undefined || pkt.z === undefined) continue;
            const headT = (timeSec * pkt.speed + pkt.offset) % 1;
            if (headT > 0.82 || headT < 0.18) {
              const rippleProgress = headT > 0.82 ? (headT - 0.82) / 0.36 : (headT + 0.18) / 0.36;
              const rgb = pkt.accent === 'indigo' ? INDIGO_HEX : TEAL_HEX;
              const radius = 9 + rippleProgress * 20;
              ctx.beginPath();
              for (let aIdx = 0; aIdx <= 16; aIdx++) {
                const a = (aIdx / 16) * Math.PI * 2;
                const rp = project({ x: pkt.x + Math.cos(a) * radius, y: yTop + 0.4, z: pkt.z + Math.sin(a) * radius });
                if (aIdx === 0) ctx.moveTo(rp.sx, rp.sy);
                else ctx.lineTo(rp.sx, rp.sy);
              }
              ctx.lineWidth = 1.0;
              ctx.strokeStyle = `rgba(${rgb}, ${(0.42 * (1 - rippleProgress)).toFixed(3)})`;
              ctx.stroke();
            }
          }
        }

        // 8. 3D Extruded micro-node pads (sorted far-to-near in camera depth)
        const sortedNodes = [...plate.nodes].sort((a, b) => {
          const da = project({ x: a.x, y: yTop, z: a.z }).zCam;
          const db = project({ x: b.x, y: yTop, z: b.z }).zCam;
          return da - db;
        });
        for (const node of sortedNodes) {
          drawNodePad(plate.id, node, yTop);
        }

        // 9. Crisp monospace plate label along front-left corner
        const labelOrigin = project({ x: -PLATE_HALF_W + 18, y: yTop, z: PLATE_HALF_D - 10 });
        const labelAlongX = project({ x: -PLATE_HALF_W + 58, y: yTop, z: PLATE_HALF_D - 10 });
        const labelAngle = Math.atan2(labelAlongX.sy - labelOrigin.sy, labelAlongX.sx - labelOrigin.sx);

        ctx.save();
        ctx.translate(labelOrigin.sx, labelOrigin.sy);
        ctx.rotate(labelAngle);
        ctx.font = `500 ${Math.max(8, Math.min(11.5, Number((8.5 * stackScale).toFixed(1))))}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = isActivePlate ? `rgba(${INDIGO_HEX}, 0.78)` : `rgba(${INK_HEX}, 0.42)`;
        ctx.fillText(plate.label, 0, -2);
        ctx.restore();
      };

      // Back-to-front painter's render:
      // Plate 03 (Data) -> Interconnects 03<->02 -> Plate 02 (Core) -> Interconnects 02<->01 -> Plate 01 (UI)
      drawPlate(0);
      drawVerticalBusSegment(0, 1);
      drawPlate(1);
      drawVerticalBusSegment(1, 2);
      drawPlate(2);

      ctx.restore();
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      rafId = null;
      if (reducedMotion || !inViewRef.current || document.hidden) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTimestamp) * 0.001));
      lastTimestamp = now;
      elapsedTime += dt;
      drawFrame(elapsedTime);
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrPause = () => {
      if (reducedMotion) {
        stopLoop();
        drawFrame(1.6);
        return;
      }
      if (inViewRef.current && !document.hidden) {
        if (rafId === null) {
          lastTimestamp = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };
    syncLoopRef.current = startOrPause;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (px >= 0 && px <= rect.width && py >= 0 && py <= rect.height) {
        pointerRef.current = {
          clientX: px,
          clientY: py,
          normX: Math.max(-1, Math.min(1, (px / rect.width) * 2 - 1)),
          normY: Math.max(-1, Math.min(1, (py / rect.height) * 2 - 1)),
          active: true,
        };
      } else {
        pointerRef.current.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const handleMotionChange = () => {
      reducedMotion = motionQuery.matches;
      startOrPause();
    };

    updateSize();
    drawFrame(elapsedTime);
    startOrPause();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (reducedMotion || !inViewRef.current) {
        drawFrame(elapsedTime);
      }
    });
    resizeObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', startOrPause);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      syncLoopRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', startOrPause);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#EFF0F4]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="hero-canvas-vignette pointer-events-none absolute inset-0" />
    </div>
  );
}
