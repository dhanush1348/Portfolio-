// Small animated diagram for each mission file.
export default function Preview({ kind, color, reduced = false }) {
  const line = { fill: 'none', stroke: color, strokeWidth: 2 }
  const hand = [[160,170],[120,140],[96,112],[78,90],[135,100],[128,66],[124,38],[162,96],[164,58],[166,28],[188,102],[198,68],[206,44],[208,118],[228,96],[244,80]]
  const bones = [[0,1,2,3],[0,4,5,6],[0,7,8,9],[0,10,11,12],[0,13,14,15]]
  return (
    <svg viewBox="0 0 320 200" className="w-full" style={{ perspective: 600 }} aria-hidden="true">
      {kind === 'heal' && <g>
        <path d="M40 100 H130 M190 100 H280" {...line} />
        <path d="M130 100 C145 40 175 40 190 100" {...line} strokeDasharray="6 6">
          {!reduced && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />}
        </path>
        {[40, 130, 190, 280].map((x) => <rect key={x} x={x - 12} y="88" width="24" height="24" fill="#10233D" stroke={color} />)}
        <path d="M150 90 l20 20 M170 90 l-20 20" stroke="#A9B8CA" strokeWidth="3" />
        <text x="160" y="160" textAnchor="middle" fill="#A9B8CA" fontSize="13">broken locator, new path found</text>
      </g>}
      {kind === 'hand' && <g className={reduced ? '' : 'float'}>
        {bones.map((b, i) => <polyline key={i} points={b.map((n) => hand[n].join(',')).join(' ')} {...line} />)}
        {hand.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#F4F8FF" />)}
        <rect x="60" y="16" width="200" height="170" fill="none" stroke="#A9B8CA" strokeDasharray="14 10" />
      </g>}
      {kind === 'layout' && <g className={reduced ? '' : 'float'}>
        {[[30,40,150,110],[196,56,66,94],[276,84,30,66]].map(([x,y,w,h]) => <g key={x}>
          <rect x={x} y={y} width={w} height={h} {...line} />
          <rect x={x+6} y={y+8} width={w-12} height="10" fill={color} opacity=".5" />
          <rect x={x+6} y={y+28} width={(w-12)*.7} height="6" fill="#A9B8CA" opacity=".5" />
        </g>)}
      </g>}
      {kind === 'api' && <g>
        {[50, 100, 150].map((y, i) => <g key={y}>
          <path d={`M70 ${y} H250`} {...line} strokeDasharray="4 6" />
          <circle r="5" cx={reduced ? 160 : undefined} cy={y} fill="#FF9B45">
            {!reduced && <animate attributeName="cx" values="70;250;70" dur={`${2.4 + i * .6}s`} repeatCount="indefinite" />}
          </circle>
        </g>)}
        <rect x="24" y="30" width="46" height="140" fill="#10233D" stroke={color} />
        <rect x="250" y="30" width="46" height="140" fill="#10233D" stroke={color} />
      </g>}
    </svg>
  )
}
