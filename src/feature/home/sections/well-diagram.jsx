// Isometric cut-away of the new well and how its water reaches the douar.
// Numbered badges match the cost list next to it, so the drawing carries no
// translatable text except the depth label.
//
// Scene units: x 0-12 (left-right), y 0-7 (back-front), z up. Light comes
// from the top left: top faces lightest, front (y) faces mid, right (x) faces
// darkest, and shadows fall to the bottom right.

const U = 24
const OX = 170
const OY = 74
const C30 = 0.866
const iso = (x, y, z = 0) => [
  OX + (x - y) * C30 * U,
  OY + (x + y) * 0.5 * U - z * U,
]
const pts = (...ps) =>
  ps
    .map((p) =>
      iso(...p)
        .map((n) => n.toFixed(1))
        .join(','),
    )
    .join(' ')
const DEPTH = -9
const W = 12
const D = 7

// Axis-aligned box: draws the three visible faces
function Box({ x0, x1, y0, y1, z0, z1, top, front, side }) {
  return (
    <g>
      <polygon
        points={pts([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0])}
        fill={front}
      />
      <polygon
        points={pts([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0])}
        fill={side}
      />
      <polygon
        points={pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])}
        fill={top}
      />
    </g>
  )
}

// Flat shadow on the ground, cast away from the light (towards +x, +y)
function Shadow({ x0, x1, y0, y1, reach = 0.6 }) {
  return (
    <polygon
      points={pts(
        [x1, y0],
        [x1 + reach, y0 + reach * 0.4],
        [x1 + reach, y1 + reach],
        [x0 + reach * 0.4, y1 + reach],
        [x0, y1],
      )}
      fill='#7a5a36'
      opacity='0.18'
    />
  )
}

// Vertical cylinder (the existing water tank)
function Cylinder({ cx, cy, r, z0, z1 }) {
  const ring = (z, from, to, steps = 24) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const a = from + ((to - from) * i) / steps
      return iso(cx + r * Math.cos(a), cy + r * Math.sin(a), z)
    })
  const toStr = (ps) =>
    ps.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')
  // In this projection the silhouette edges sit at -45° and 135°
  const a0 = -Math.PI / 4
  const a1 = (3 * Math.PI) / 4
  return (
    <g>
      <polygon
        points={toStr([...ring(z0, a0, a1), ...ring(z1, a1, a0)])}
        fill='url(#wd-tank)'
      />
      <polygon
        points={toStr([...ring(z1 - 0.32, a0, a1), ...ring(z1 - 0.42, a1, a0)])}
        fill='#94a3b8'
        opacity='0.45'
      />
      <polygon
        points={toStr(ring(z1, 0, 2 * Math.PI, 40))}
        fill='#eef2f7'
        stroke='#cbd5e1'
        strokeWidth='1'
      />
    </g>
  )
}

// A sqaya: tiled fountain wall facing the viewer (front face y = y1), with a tap
function Sqaya({ x0, x1, y0, y1, delay }) {
  const z1 = 1.15
  const tap = iso((x0 + x1) / 2, y1 + 0.02, 0.62)
  return (
    <g>
      <Shadow x0={x0} x1={x1} y0={y0} y1={y1} reach={0.9} />
      <Box
        x0={x0}
        x1={x1}
        y0={y0}
        y1={y1}
        z0={0}
        z1={z1}
        top='#f1e4cc'
        front='#0f766e'
        side='#b99566'
      />
      {/* zellige panel */}
      <polygon
        points={pts(
          [x0 + 0.08, y1, z1 - 0.1],
          [x1 - 0.08, y1, z1 - 0.1],
          [x1 - 0.08, y1, 0.22],
          [x0 + 0.08, y1, 0.22],
        )}
        fill='#2dd4bf'
        opacity='0.45'
      />
      <g stroke='#e0f2fe' strokeWidth='0.8' opacity='0.7'>
        {[1, 2, 3].map((i) => {
          const x = x0 + ((x1 - x0) * i) / 4
          return (
            <polyline key={i} points={pts([x, y1, 0.25], [x, y1, z1 - 0.12])} />
          )
        })}
        {[0.55, 0.85].map((z) => (
          <polyline key={z} points={pts([x0, y1, z], [x1, y1, z])} />
        ))}
      </g>
      <circle cx={tap[0]} cy={tap[1]} r='2.6' fill='#cbd5e1' />
      <circle
        className='drop'
        style={{ animationDelay: delay }}
        cx={tap[0]}
        cy={tap[1] + 4}
        r='1.9'
        fill='#38bdf8'
      />
      {/* jerrycans waiting their turn */}
      {[0.15, 0.5, 0.85].map((f, i) => {
        const x = x0 + (x1 - x0) * f - 0.12
        const white = i === 1
        return (
          <Box
            key={f}
            x0={x}
            x1={x + 0.24}
            y0={y1 + 0.25}
            y1={y1 + 0.45}
            z0={0}
            z1={0.34}
            top={white ? '#f8fafc' : '#fdba74'}
            front={white ? '#e2e8f0' : '#f97316'}
            side={white ? '#cbd5e1' : '#c2410c'}
          />
        )
      })}
    </g>
  )
}

// Earthen house with a flat roof and parapet
function House({ x0, x1, y0, y1, h }) {
  const win = iso(x0 + (x1 - x0) * 0.5, y1, h * 0.6)
  return (
    <g>
      <Shadow x0={x0} x1={x1} y0={y0} y1={y1} reach={1.1} />
      <Box
        x0={x0}
        x1={x1}
        y0={y0}
        y1={y1}
        z0={0}
        z1={h}
        top='#e7c9a0'
        front='#c58f5a'
        side='#a06d3f'
      />
      <Box
        x0={x0}
        x1={x1}
        y0={y0}
        y1={y0 + 0.12}
        z0={h}
        z1={h + 0.18}
        top='#d9b384'
        front='#b47c48'
        side='#8f5f34'
      />
      <rect
        x={win[0] - 4}
        y={win[1] - 5}
        width='8'
        height='9'
        fill='#5b3a1e'
        opacity='0.75'
      />
    </g>
  )
}

function Palm({ x, y }) {
  const [bx, by] = iso(x, y, 0)
  const [tx, ty] = iso(x, y, 2.1)
  return (
    <g>
      <ellipse
        cx={bx + 8}
        cy={by + 3}
        rx='12'
        ry='4'
        fill='#5b4026'
        opacity='0.14'
      />
      <path
        d={`M${bx},${by} Q${bx + 4},${(by + ty) / 2} ${tx},${ty}`}
        stroke='#8b5e34'
        strokeWidth='3'
        fill='none'
      />
      {[-150, -110, -60, -20, 20].map((deg) => {
        const a = (deg * Math.PI) / 180
        return (
          <path
            key={deg}
            d={`M${tx},${ty} q${(Math.cos(a) * 12).toFixed(1)},${(Math.sin(a) * 8 - 6).toFixed(1)} ${(Math.cos(a) * 22).toFixed(1)},${(Math.sin(a) * 12 + 4).toFixed(1)}`}
            stroke={deg < -100 ? '#3f8f3f' : '#4fa64f'}
            strokeWidth='4'
            strokeLinecap='round'
            fill='none'
          />
        )
      })}
    </g>
  )
}

function Shrub({ x, y, s = 1 }) {
  const [cx, cy] = iso(x, y, 0.15 * s)
  return (
    <g>
      <ellipse
        cx={cx + 3}
        cy={cy + 4}
        rx={7 * s}
        ry={2.5 * s}
        fill='#5b4026'
        opacity='0.14'
      />
      <circle cx={cx - 3 * s} cy={cy} r={4 * s} fill='#7a9a3c' />
      <circle cx={cx + 3 * s} cy={cy - 1} r={4.5 * s} fill='#8fb14a' />
    </g>
  )
}

function Badge({ at, n, muted, dx = 0, dy = 0 }) {
  const [x, y] = iso(...at)
  return (
    <g transform={`translate(${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)})`}>
      <circle
        r='12'
        fill='white'
        stroke={muted ? '#94a3b8' : '#2563eb'}
        strokeWidth='2.5'
      />
      <text
        textAnchor='middle'
        dominantBaseline='central'
        fontSize='13'
        fontWeight='700'
        fill={muted ? '#475569' : '#1d4ed8'}
        fontFamily='LamaSans, sans-serif'
      >
        {n}
      </text>
    </g>
  )
}

// Pipe with a slow moving flow dash on top
function Pipe({ points, width = 4, slow }) {
  return (
    <g>
      <polyline
        points={points}
        fill='none'
        stroke='#1d4ed8'
        strokeWidth={width}
        strokeLinejoin='round'
        strokeLinecap='round'
      />
      <polyline
        className={slow ? 'flow slow' : 'flow'}
        points={points}
        fill='none'
        stroke='#7dd3fc'
        strokeWidth={width - 2}
        strokeLinejoin='round'
        strokeLinecap='round'
        strokeDasharray='5 9'
      />
    </g>
  )
}

// Rock layer band on both cut faces, between heights z1 (top) and z0
const bandFront = (z1, z0) =>
  pts([0, D, z1], [W, D, z1], [W, D, z0], [0, D, z0])
const bandSide = (z1, z0) => pts([W, 0, z1], [W, D, z1], [W, D, z0], [W, 0, z0])

const layers = [
  { z1: 0, z0: -2.2, front: '#d6a56b', side: '#b98650' },
  { z1: -2.2, z0: -5, front: '#c08a55', side: '#a1703f' },
  { z1: -5, z0: -7.2, front: '#9c7350', side: '#7f5b3d' },
]
const pebbles = [
  [5.4, 2.2],
  [9.6, 4.6],
  [10.8, 5.9],
  [2.6, 6.6],
  [6.1, 5.2],
  [11.2, 3.6],
  [8.4, 6.4],
  [6.4, 1.6],
  [7.9, 4.9],
]
const speckles = [
  [1.5, -3.4],
  [3.6, -6.1],
  [10.2, -3.1],
  [5.2, -1.2],
  [10.8, -6.3],
  [2.4, -1.4],
  [4.6, -4.2],
]
const SUN = [42, 40]

export function WellDiagram({ label, depthLabel, dir }) {
  const [dimX, dimTop] = iso(8.2, D, 0)
  const [, dimBottom] = iso(8.2, D, -8.3)
  const [labelX, labelY] = iso(8.45, D, -4.1)

  return (
    <svg
      viewBox='0 0 440 530'
      role='img'
      aria-label={label}
      className='mx-auto w-full max-w-lg'
    >
      <defs>
        <linearGradient id='wd-top' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#f6e8c8' />
          <stop offset='1' stopColor='#e8d2a6' />
        </linearGradient>
        <linearGradient id='wd-tank' x1='0' y1='0' x2='1' y2='0'>
          <stop offset='0' stopColor='#f1f5f9' />
          <stop offset='0.55' stopColor='#cbd5e1' />
          <stop offset='1' stopColor='#94a3b8' />
        </linearGradient>
        <linearGradient id='wd-water' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#7dd3fc' />
          <stop offset='1' stopColor='#3b82f6' />
        </linearGradient>
        <style>{`
          .flow { animation: flow 2.4s linear infinite; }
          .flow.slow { animation-duration: 3.6s; }
          .rise { animation: rise 2s linear infinite; }
          .energy { animation: flow 1.6s linear infinite; }
          .drop { animation: drop 2.2s ease-in infinite; }
          .ripple { animation: ripple 6s ease-in-out infinite; }
          .sun { animation: sun 8s ease-in-out infinite; transform-origin: ${SUN[0]}px ${SUN[1]}px; }
          @keyframes flow { to { stroke-dashoffset: -28; } }
          @keyframes rise { to { stroke-dashoffset: 20; } }
          @keyframes drop {
            0% { opacity: 0; transform: translateY(0); }
            15% { opacity: 1; }
            80% { opacity: 1; transform: translateY(10px); }
            100% { opacity: 0; transform: translateY(12px); }
          }
          @keyframes ripple { 50% { transform: translateY(2px); } }
          @keyframes sun { 50% { transform: scale(1.06); } }
          @media (prefers-reduced-motion: reduce) {
            .flow, .rise, .energy, .drop, .ripple, .sun { animation: none; }
          }
        `}</style>
      </defs>

      {/* Sun: the light source for every face and shadow */}
      <g className='sun'>
        <circle cx={SUN[0]} cy={SUN[1]} r='24' fill='#fde68a' opacity='0.35' />
        <circle cx={SUN[0]} cy={SUN[1]} r='16' fill='#fde68a' />
      </g>

      {/* Ground block: top, the two cut faces with rock layers, groundwater */}
      <polygon
        points={pts([0, 0], [W, 0], [W, D], [0, D])}
        fill='url(#wd-top)'
      />
      {layers.map((l) => (
        <g key={l.z1}>
          <polygon points={bandFront(l.z1, l.z0)} fill={l.front} />
          <polygon points={bandSide(l.z1, l.z0)} fill={l.side} />
        </g>
      ))}
      <polygon points={bandFront(-7.2, DEPTH)} fill='url(#wd-water)' />
      <polygon points={bandSide(-7.2, DEPTH)} fill='#2f6fd1' />
      <polyline
        points={pts([0, D, 0], [W, D, 0], [W, 0, 0])}
        fill='none'
        stroke='#fbf0d6'
        strokeWidth='2'
      />
      <polyline
        className='ripple'
        points={pts(
          [0, D, -7.35],
          [3, D, -7.25],
          [6, D, -7.35],
          [9, D, -7.25],
          [W, D, -7.35],
          [W, 3.5, -7.25],
          [W, 0, -7.35],
        )}
        fill='none'
        stroke='#bae6fd'
        strokeWidth='1.5'
        opacity='0.8'
      />
      {speckles.map(([x, z]) => {
        const [px, py] = iso(x, D, z)
        return (
          <ellipse
            key={`${x}${z}`}
            cx={px}
            cy={py}
            rx='4'
            ry='2.2'
            fill='#6b4a2e'
            opacity='0.35'
          />
        )
      })}

      {/* Borehole with its lit edge, casing, rising water and the pump */}
      <polygon
        points={pts(
          [6.65, D, 0],
          [7.35, D, 0],
          [7.35, D, -8.4],
          [6.65, D, -8.4],
        )}
        fill='#3a2a1c'
      />
      <polyline
        points={pts([6.68, D, 0], [6.68, D, -8.4])}
        stroke='#7c5a3b'
        strokeWidth='1.5'
      />
      <polyline
        points={pts([7, D, 0.1], [7, D, -7.85])}
        stroke='#e2e8f0'
        strokeWidth='4'
      />
      <polyline
        className='rise'
        points={pts([7, D, -7.85], [7, D, 0.1])}
        stroke='#38bdf8'
        strokeWidth='2'
        strokeDasharray='4 6'
      />
      <Box
        x0={6.78}
        x1={7.22}
        y0={D - 0.01}
        y1={D}
        z0={-8.4}
        z1={-7.75}
        top='#3b82f6'
        front='#2563eb'
        side='#1e40af'
      />
      <Shadow x0={6.5} x1={7.5} y0={6.2} y1={7} reach={0.4} />
      <Box
        x0={6.5}
        x1={7.5}
        y0={6.2}
        y1={7}
        z0={0}
        z1={0.22}
        top='#e5e7eb'
        front='#cbd5e1'
        side='#9ca3af'
      />

      {/* Depth dimension */}
      <g stroke='white' strokeWidth='1.5' opacity='0.9'>
        <line x1={dimX} y1={dimTop} x2={dimX} y2={dimBottom} />
        <line x1={dimX - 5} y1={dimTop} x2={dimX + 5} y2={dimTop} />
        <line x1={dimX - 5} y1={dimBottom} x2={dimX + 5} y2={dimBottom} />
      </g>
      <text
        x={labelX}
        y={labelY}
        fill='white'
        fontSize='15'
        fontWeight='700'
        fontFamily='LamaSans, sans-serif'
        direction={dir}
        textAnchor={dir === 'rtl' ? 'end' : 'start'}
      >
        {depthLabel}
      </text>

      {/* Ground details */}
      {pebbles.map(([x, y]) => {
        const [px, py] = iso(x, y, 0)
        return (
          <ellipse
            key={`${x}${y}`}
            cx={px}
            cy={py}
            rx='3'
            ry='1.6'
            fill='#b8996b'
          />
        )
      })}
      <Shrub x={11.2} y={6.3} />
      <Shrub x={5.9} y={6.6} s={0.8} />
      <Shrub x={0.6} y={6.5} s={0.9} />

      {/* The douar */}
      <House x0={0.4} x1={2.4} y0={0.4} y1={2} h={1.5} />
      <House x0={2.8} x1={4.2} y0={0.3} y1={1.5} h={1.15} />
      <Palm x={5.3} y={0.7} />

      {/* Pipes: well head -> tank -> the two sqayas */}
      <Pipe
        points={pts(
          [7, 6.6, 0.12],
          [7, 4, 0.12],
          [5.25, 4, 0.12],
          [5.25, 4, 1.45],
        )}
      />
      <Pipe
        slow
        width={3.5}
        points={pts([3.9, 4.75, 0.12], [3.9, 5.25, 0.12], [1.65, 5.25, 0.12])}
      />
      <Pipe
        slow
        width={3.5}
        points={pts([3.9, 5.25, 0.12], [4.7, 5.25, 0.12], [4.7, 5.7, 0.12])}
      />
      {/* Power from the panels to the pump */}
      <polyline
        className='energy'
        points={pts(
          [9.6, 3.1, 0.3],
          [9.6, 5.4, 0.05],
          [7.6, 5.4, 0.05],
          [7.6, 6.3, 0.05],
        )}
        fill='none'
        stroke='#f59e0b'
        strokeWidth='2'
        strokeDasharray='4 4'
      />

      {/* Existing water tank on a stand */}
      <Shadow x0={3.15} x1={4.65} y0={3.05} y1={4.55} reach={1.3} />
      <g stroke='#64748b' strokeWidth='2.5'>
        {[
          [3.35, 4.35],
          [4.45, 4.35],
          [4.45, 3.25],
        ].map(([x, y]) => (
          <polyline key={`${x}${y}`} points={pts([x, y, 0], [x, y, 1.35])} />
        ))}
      </g>
      <Box
        x0={3.15}
        x1={4.65}
        y0={3.05}
        y1={4.55}
        z0={1.3}
        z1={1.42}
        top='#94a3b8'
        front='#64748b'
        side='#475569'
      />
      <Cylinder cx={3.9} cy={3.8} r={0.72} z0={1.42} z1={2.75} />

      {/* Existing solar panels */}
      <Shadow x0={8.4} x1={11.2} y0={1.3} y1={3} reach={0.9} />
      <g stroke='#475569' strokeWidth='2'>
        {[
          [8.6, 1.3, 1.6],
          [11, 1.3, 1.6],
          [8.6, 2.9, 0.55],
          [11, 2.9, 0.55],
        ].map(([x, y, h]) => (
          <polyline key={`${x}${y}`} points={pts([x, y, 0], [x, y, h])} />
        ))}
      </g>
      {[
        [8.4, 9.75],
        [9.85, 11.2],
      ].map(([a, b]) => (
        <g key={a}>
          <polygon
            points={pts(
              [a, 1.2, 1.65],
              [b, 1.2, 1.65],
              [b, 3, 0.5],
              [a, 3, 0.5],
            )}
            fill='#1e3a8a'
            stroke='#bfdbfe'
            strokeWidth='1.2'
          />
          <polyline
            points={pts([(a + b) / 2, 1.2, 1.65], [(a + b) / 2, 3, 0.5])}
            stroke='#93c5fd'
            strokeWidth='0.8'
          />
          <polyline
            points={pts([a, 2.1, 1.07], [b, 2.1, 1.07])}
            stroke='#93c5fd'
            strokeWidth='0.8'
          />
          <polygon
            points={pts(
              [a + 0.15, 1.3, 1.6],
              [a + 0.55, 1.3, 1.6],
              [a + 0.35, 1.9, 1.22],
              [a + 0.05, 1.9, 1.22],
            )}
            fill='white'
            opacity='0.25'
          />
        </g>
      ))}

      {/* Sqayas where families fill their jerrycans */}
      <Sqaya x0={1.1} x1={2.2} y0={5.35} y1={5.6} delay='0s' />
      <Sqaya x0={4.15} x1={5.25} y0={5.8} y1={6.05} delay='1.1s' />

      <Badge at={[7, D, -4.8]} n='1' dx={-28} />
      <Badge at={[7, D, -8.1]} n='2' dx={-28} />
      <Badge at={[6.1, 4, 0.12]} n='3' dy={-15} />
      <Badge at={[9.8, 2.1, 1.1]} n='4' dy={-26} muted />
      <Badge at={[3.9, 3.8, 2.1]} n='5' dx={-36} muted />
      <Badge at={[1.65, 5.6, 1.15]} n='6' dy={-22} muted />
    </svg>
  )
}
