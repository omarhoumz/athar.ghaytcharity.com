// Isometric cut-away of the new well. Numbered badges match the cost list next
// to it, so the drawing itself carries no translatable text except the depth.
// Scene units: x 0-10 (left-right), y 0-6 (back-front), z up; the ground is
// cut open on the front (y=6) and right (x=10) faces.

const U = 26
const OX = 166
const OY = 58
const iso = (x, y, z) => [
  OX + (x - y) * 0.866 * U,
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

function Badge({ at, n, muted, dx = 0, dy = 0 }) {
  const [x, y] = iso(...at)
  return (
    <g transform={`translate(${x + dx} ${y + dy})`}>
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
        fill={muted ? '#64748b' : '#1d4ed8'}
        fontFamily='LamaSans, sans-serif'
      >
        {n}
      </text>
    </g>
  )
}

// Strata line across both cut faces at height z
const stratum = (z) => pts([0, 6, z], [10, 6, z], [10, 0, z])

export function WellDiagram({ label, depthLabel, dir }) {
  const [dimX, dimTop] = iso(7.7, 6, 0)
  const [, dimBottom] = iso(7.7, 6, -8.3)
  const [labelX, labelY] = iso(7.95, 6, -4.1)

  return (
    <svg
      viewBox='0 0 400 520'
      role='img'
      aria-label={label}
      className='mx-auto w-full max-w-md'
    >
      {/* Ground block */}
      <polygon
        points={pts([0, 0, 0], [10, 0, 0], [10, 6, 0], [0, 6, 0])}
        fill='#ead7b0'
      />
      <polygon
        points={pts([0, 6, 0], [10, 6, 0], [10, 6, DEPTH], [0, 6, DEPTH])}
        fill='#c99a63'
      />
      <polygon
        points={pts([10, 0, 0], [10, 6, 0], [10, 6, DEPTH], [10, 0, DEPTH])}
        fill='#a97c4c'
      />
      {/* Rock layers */}
      {[-2.4, -5.2].map((z) => (
        <polyline
          key={z}
          points={stratum(z)}
          fill='none'
          stroke='#8a6239'
          strokeWidth='1.5'
          strokeDasharray='6 5'
          opacity='0.6'
        />
      ))}
      {/* Groundwater */}
      <polygon
        points={pts([0, 6, -7.2], [10, 6, -7.2], [10, 6, DEPTH], [0, 6, DEPTH])}
        fill='#7fb6e8'
      />
      <polygon
        points={pts(
          [10, 0, -7.2],
          [10, 6, -7.2],
          [10, 6, DEPTH],
          [10, 0, DEPTH],
        )}
        fill='#5f9bd3'
      />

      {/* Borehole with casing pipe */}
      <polygon
        points={pts([6.2, 6, 0], [6.8, 6, 0], [6.8, 6, -8.4], [6.2, 6, -8.4])}
        fill='#3f2d1f'
      />
      <polyline
        points={pts([6.5, 6, 0.1], [6.5, 6, -7.9])}
        stroke='#cbd5e1'
        strokeWidth='3'
      />
      {/* Pump */}
      <polygon
        points={pts(
          [6.28, 6, -7.7],
          [6.72, 6, -7.7],
          [6.72, 6, -8.35],
          [6.28, 6, -8.35],
        )}
        fill='#2563eb'
        stroke='white'
        strokeWidth='1'
      />

      {/* Depth dimension */}
      <g stroke='white' strokeWidth='1.5'>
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

      {/* Water pipe from the well head to the tank */}
      <polyline
        points={pts(
          [6.5, 6, 0.1],
          [6.5, 1.75, 0.1],
          [3, 1.75, 0.1],
          [3, 1.75, 1.2],
        )}
        fill='none'
        stroke='#2563eb'
        strokeWidth='4'
        strokeLinejoin='round'
        strokeLinecap='round'
      />
      {/* Power cable from the panels to the pump */}
      <polyline
        points={pts([8.1, 2.2, 0.5], [8.1, 4.2, 0.05], [6.7, 4.2, 0.05])}
        fill='none'
        stroke='#f59e0b'
        strokeWidth='2'
        strokeDasharray='4 3'
      />

      {/* Existing solar panels */}
      <g stroke='#475569' strokeWidth='2'>
        <polyline points={pts([7.1, 0.9, 0], [7.1, 0.9, 1.5])} />
        <polyline points={pts([9.1, 0.9, 0], [9.1, 0.9, 1.5])} />
        <polyline points={pts([7.1, 2.1, 0], [7.1, 2.1, 0.5])} />
        <polyline points={pts([9.1, 2.1, 0], [9.1, 2.1, 0.5])} />
      </g>
      <polygon
        points={pts(
          [7, 0.8, 1.55],
          [9.2, 0.8, 1.55],
          [9.2, 2.2, 0.5],
          [7, 2.2, 0.5],
        )}
        fill='#1e3a8a'
        stroke='#93c5fd'
        strokeWidth='1'
      />
      <g stroke='#93c5fd' strokeWidth='0.8' opacity='0.8'>
        <polyline points={pts([7.73, 0.8, 1.55], [7.73, 2.2, 0.5])} />
        <polyline points={pts([8.47, 0.8, 1.55], [8.47, 2.2, 0.5])} />
        <polyline points={pts([7, 1.5, 1.03], [9.2, 1.5, 1.03])} />
      </g>

      {/* Existing tank on legs */}
      <g stroke='#64748b' strokeWidth='2.5'>
        <polyline points={pts([1.6, 2.4, 0], [1.6, 2.4, 1.2])} />
        <polyline points={pts([2.9, 2.4, 0], [2.9, 2.4, 1.2])} />
        <polyline points={pts([2.9, 1.1, 0], [2.9, 1.1, 1.2])} />
      </g>
      <Box
        x0={1.5}
        x1={3}
        y0={1}
        y1={2.5}
        z0={1.2}
        z1={2.7}
        top='#e2e8f0'
        front='#cbd5e1'
        side='#94a3b8'
      />

      <Badge at={[6.5, 6, -4.6]} n='1' dx={-26} />
      <Badge at={[6.5, 6, -8.05]} n='2' dx={-26} />
      <Badge at={[4.8, 1.75, 0.1]} n='3' dy={-16} />
      <Badge at={[8.1, 1.5, 1.05]} n='4' dy={-22} muted />
      <Badge at={[2.25, 1.75, 2.7]} n='5' dy={-18} muted />
    </svg>
  )
}
