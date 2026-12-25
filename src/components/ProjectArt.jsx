import { useId } from 'react'
const colors = {
  crop: '#48edbc',
  code: '#a987ff',
  judge: '#ff94d2',
  fsoc: '#60dfff',
  heritage: '#ffbc67',
  vault: '#82aaff',
}
const series = (n) => Array.from({ length: n }, (_, i) => i)

function Diagram({ type }) {
  switch (type) {
    case 'crop':
      return (
        <>
          <g transform="matrix(1 .4 -1 .4 310 70)">
            <rect
              width="241"
              height="241"
              rx="12"
              fill="#143d45"
              stroke="currentColor"
              strokeWidth="3"
            />
            {series(12).map((i) => (
              <path
                key={i}
                d={'M' + (10 + i * 20) + ' 10v220'}
                stroke={i % 2 ? '#229679' : '#72d86b'}
                strokeWidth="12"
                strokeDasharray="12 3"
              />
            ))}
          </g>
          <path
            d="M308 202V75M309 141H138V99"
            stroke="white"
            fill="none"
            strokeDasharray="6 5"
            strokeWidth="2"
          />
          <circle cx="308" cy="202" r="14" fill="#133d3c" stroke="white" strokeWidth="5" />
          <path d="M308 145Q230 60 308 54Q386 60 308 145" fill="#00e5ac" />
          <circle cx="308" cy="94" r="17" fill="#09263b" />
          <Panel x={60} y={54} label="NDVI · NDMI" />
          <Panel x={407} y={233} label="Geolocation" />
        </>
      )
    case 'code':
      return (
        <>
          <rect
            x="90"
            y="50"
            width="420"
            height="260"
            rx="20"
            fill="#161934"
            stroke="currentColor"
            strokeWidth="2"
          />
          {series(3).map((i) => (
            <circle
              key={i}
              cx={116 + i * 19}
              cy="75"
              r="5"
              fill={['#ff9fc3', '#ffe373', '#6affca'][i]}
            />
          ))}
          <path d="M90 95H510M128 95V310" stroke="#58598c" />
          <rect x="129" y="185" width="380" height="36" fill="#7d5fce66" />
          {['const idea = [3, 1, 2]', 'for (let n of idea) {', '   trace(n)', '}'].map((t, i) => (
            <text key={i} x="145" y={132 + i * 38} fill={i === 2 ? '#73e9ff' : '#dbd6ff'} fontSize="20">
              {t}
            </text>
          ))}
          {['3', '1', '2'].map((v, i) => (
            <g key={i} transform={'translate(' + (340 + i * 78) + ' 235)'}>
              <rect
                width="68"
                height="60"
                rx="10"
                fill={i === 1 ? '#7357e9' : '#292758'}
                stroke="currentColor"
              />
              <text x="25" y="39" fill="white" fontSize="26">
                {v}
              </text>
            </g>
          ))}
        </>
      )
    case 'judge':
      return (
        <>
          <rect x="76" y="53" width="395" height="230" rx="18" fill="#201d40" stroke="currentColor" />
          <path
            d="M114 100H310M114 135H246M114 162H214"
            stroke="#e0cdff"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="367" cy="160" r="55" stroke="#745bc9" strokeWidth="24" fill="none" />
          <circle
            cx="367"
            cy="160"
            r="55"
            stroke="currentColor"
            strokeWidth="24"
            strokeDasharray="130 400"
            fill="none"
          />
          <Panel x={407} y={78} label="Feedback" />
          <rect x="145" y="215" width="395" height="94" rx="16" fill="#131731" stroke="#ca8ae4" />
          {series(52).map((i) => {
            const h = 4 + Math.sin(i * 0.75) ** 2 * Math.cos(i * 0.18) ** 2 * 31
            return (
              <path
                key={i}
                d={'M' + (166 + i * 7) + ' ' + (262 - h) + 'v' + h * 2}
                stroke="currentColor"
                strokeWidth="4"
              />
            )
          })}
        </>
      )
    case 'fsoc':
      return (
        <>
          {series(10).map((i) => (
            <path
              key={i}
              d={'M320 170L' + (i * 135 - 290) + ' 360M0 ' + (180 + i * i * 2) + 'h640'}
              stroke="#3a759d"
              opacity=".55"
            />
          ))}
          <path d="M120 171L490 89V151Z" fill="#31dfff39" />
          <path d="M120 171L490 120" stroke="#9dffff" strokeWidth="5" />
          {[
            [120, 171],
            [490, 120],
          ].map(([x, y]) => (
            <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
              <path d="M-40 120L0 28L40 120M0 28V120" stroke="#8d99c9" strokeWidth="9" fill="none" />
              {[54, 39, 25, 8].map((r) => (
                <circle
                  key={r}
                  r={r}
                  fill={r < 15 ? 'white' : '#0d3453'}
                  stroke="currentColor"
                  strokeWidth="3"
                />
              ))}
            </g>
          ))}
          <Panel x={217} y={45} label="Alignment" />
        </>
      )
    case 'vault':
      return (
        <>
          <rect x="109" y="72" width="389" height="216" rx="22" fill="#151e3b" stroke="currentColor" strokeWidth="2" />
          <path d="M109 110H498" stroke="currentColor" opacity=".45" />
          <circle cx="132" cy="91" r="5" fill="currentColor" />
          <path d="M159 135H259L292 168V257H159Z" fill="#232f58" stroke="currentColor" strokeWidth="2" />
          <path d="M259 135V168H292M183 184H245M183 203H257M183 222H235" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M402 148L447 165V196Q447 232 402 252Q357 232 357 196V165Z" fill="#1c4161" stroke="#7ae4d5" strokeWidth="3" />
          <path d="M383 197L396 210L422 183" fill="none" stroke="#7ae4d5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )
    default:
      return (
        <>
          <circle cx="335" cy="153" r="107" fill="#ffb956" />
          <path d="M0 240L154 140L399 264L551 132L640 206V360H0" fill="#57426a" />
          <path d="M0 300L209 213H390L640 310V360H0" fill="#211e48" />
          {series(7).map((i) => (
            <g key={i} transform={'translate(315 ' + (75 + i * 24) + ')'}>
              <rect x={-31 - i * 9} width={62 + i * 18} height="24" fill="#562d34" />
              <path d={'M' + (-42 - i * 9) + ' 0h' + (84 + i * 18)} stroke="#ffa951" strokeWidth="7" />
              {[-1, 0, 1].map((x) => (
                <rect key={x} x={x * (21 + i * 5) - 5} y="8" width="10" height="14" fill="#fcc777" />
              ))}
            </g>
          ))}
          <path d="M310 70L315 39L320 70M270 360L301 232H329L360 360" fill="#ec994a" />
          <Panel x={40} y={239} label="E-Guide" />
        </>
      )
  }
}
function Panel({ x, y, label }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <rect width="154" height="44" rx="10" fill="#091327" stroke="currentColor" />
      <text x="77" y="29" textAnchor="middle" fontSize="18" fill="currentColor">
        {label}
      </text>
    </g>
  )
}
export default function ProjectArt({ type }) {
  const id = useId()
  return (
    <svg
      className="project-art"
      aria-hidden="true"
      viewBox="0 0 640 360"
      style={{ color: colors[type] }}
    >
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" stroke="currentColor" fill="none" opacity=".14" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill={'url(#' + id + ')'} />
      <ellipse
        cx="320"
        cy="182"
        rx="280"
        ry="112"
        transform="rotate(-13 320 182)"
        fill="none"
        stroke="currentColor"
        opacity=".32"
      />
      <Diagram type={type} />
    </svg>
  )
}
