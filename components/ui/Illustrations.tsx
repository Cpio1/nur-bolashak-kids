/**
 * Иллюстрации-заглушки на месте фотографий, пока реальные фото не добавлены.
 * Это явно рисованные сцены (не «фото»), без внешних файлов — ошибок загрузки нет.
 */

export function KindergartenScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 340" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ks-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFD8FF" />
          <stop offset="1" stopColor="#EAF3FF" />
        </linearGradient>
      </defs>
      <rect width="400" height="340" fill="url(#ks-sky)" />
      {/* clouds */}
      <g fill="#fff" className="animate-drift">
        <path d="M58 70h56c8 0 14-6 14-13s-6-13-14-13h-2c-2-9-10-15-19-15-8 0-15 5-18 12-2-1-4-1-6-1-8 0-15 6-15 14 0 9 0 16 4 16Z" />
        <path d="M262 52h44c6 0 11-5 11-10s-5-10-11-10h-1c-2-7-8-12-15-12-6 0-12 4-14 10h-4c-7 0-12 5-12 11s1 11 2 11Z" opacity=".9" />
      </g>
      {/* rainbow */}
      <g fill="none" strokeWidth="9" strokeLinecap="round" opacity=".85">
        <path d="M268 150a70 70 0 0 1 140 0" stroke="#FF9254" />
        <path d="M282 150a56 56 0 0 1 112 0" stroke="#FFD43B" />
        <path d="M296 150a42 42 0 0 1 84 0" stroke="#65C9A4" />
      </g>
      {/* hills */}
      <path d="M0 250c60-40 140-48 210-20s130 20 190-6v116H0Z" fill="#9BE0C3" />
      <path d="M0 280c80-26 150-22 220 0s120 18 180 0v60H0Z" fill="#65C9A4" />
      {/* tree */}
      <rect x="318" y="196" width="10" height="60" rx="5" fill="#A0643A" />
      <circle cx="323" cy="186" r="30" fill="#4FB98F" />
      <circle cx="306" cy="198" r="18" fill="#65C9A4" />
      <circle cx="312" cy="176" r="4" fill="#FF9254" />
      <circle cx="334" cy="196" r="4" fill="#FF9254" />
      {/* building */}
      <rect x="96" y="150" width="190" height="112" rx="14" fill="#FFF8E1" />
      <path d="M84 158 191 92l107 66c4 3 2 8-3 8H87c-5 0-7-5-3-8Z" fill="#FF9254" />
      <path d="M120 145 191 101l71 44" fill="none" stroke="#FFB385" strokeWidth="5" strokeLinecap="round" />
      <circle cx="191" cy="132" r="15" fill="#FFD43B" stroke="#fff" strokeWidth="4" />
      <path d="M185 132c1.5 4 10.5 4 12 0" stroke="#23334D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* windows */}
      {[118, 236].map((x) => (
        <g key={x}>
          <rect x={x} y="176" width="34" height="34" rx="9" fill="#4386EF" />
          <path d={`M${x + 17} 176v34M${x} 193h34`} stroke="#fff" strokeWidth="3.5" />
          <rect x={x - 3} y="210" width="40" height="6" rx="3" fill="#65C9A4" />
        </g>
      ))}
      {/* door */}
      <path d="M172 262v-44a19 19 0 0 1 38 0v44Z" fill="#4386EF" />
      <circle cx="201" cy="242" r="3" fill="#FFD43B" />
      {/* flag */}
      <path d="M191 92V66" stroke="#23334D" strokeWidth="3" strokeLinecap="round" />
      <path d="M192 66h22l-6 7 6 7h-22Z" fill="#FFD43B" />
      {/* path & flowers */}
      <path d="M176 262c-6 30-30 52-46 78h96c-6-26-14-48-14-78Z" fill="#FFF1C2" />
      {[60, 92, 262, 372].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 300v-14`} stroke="#1F8A63" strokeWidth="3" strokeLinecap="round" />
          <circle cx={x} cy="283" r="6" fill={i % 2 ? "#FFD43B" : "#FF9254"} />
          <circle cx={x} cy="283" r="2.4" fill="#fff" />
        </g>
      ))}
      {/* balloons */}
      <g className="animate-float">
        <path d="M58 168c4 10-4 18 2 30" stroke="#23334D" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
        <ellipse cx="58" cy="150" rx="13" ry="16" fill="#4386EF" />
        <path d="M72 172c-2 12 6 18 0 28" stroke="#23334D" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
        <ellipse cx="74" cy="156" rx="12" ry="15" fill="#FFD43B" />
      </g>
    </svg>
  );
}

export function PlayroomScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="320" fill="#FFF6DA" />
      <rect y="232" width="400" height="88" fill="#FFE3B0" />
      {/* window */}
      <rect x="40" y="40" width="120" height="104" rx="18" fill="#BFD8FF" stroke="#fff" strokeWidth="8" />
      <path d="M100 40v104M40 92h120" stroke="#fff" strokeWidth="6" />
      <circle cx="132" cy="70" r="13" fill="#FFD43B" />
      <path d="M52 128c18-18 40-20 56-8s30 8 44-4v20H52Z" fill="#65C9A4" />
      {/* garland */}
      <path d="M190 34c40 26 120 26 186 0" stroke="#23334D" strokeOpacity=".3" strokeWidth="2" fill="none" />
      {[
        [206, 44, "#FF9254"],
        [238, 54, "#FFD43B"],
        [270, 58, "#65C9A4"],
        [302, 56, "#4386EF"],
        [334, 50, "#FF9254"],
      ].map(([x, y, c]) => (
        <path key={String(x)} d={`M${Number(x) - 9} ${y}h18l-9 16Z`} fill={String(c)} />
      ))}
      {/* shelf */}
      <rect x="224" y="112" width="140" height="10" rx="5" fill="#C98A53" />
      <rect x="236" y="88" width="16" height="24" rx="3" fill="#4386EF" />
      <rect x="254" y="82" width="14" height="30" rx="3" fill="#FF9254" />
      <rect x="270" y="92" width="12" height="20" rx="3" fill="#65C9A4" />
      <circle cx="320" cy="98" r="14" fill="#FFD43B" />
      <circle cx="314" cy="95" r="2" fill="#23334D" />
      <circle cx="326" cy="95" r="2" fill="#23334D" />
      <circle cx="309" cy="86" r="5" fill="#FFD43B" />
      <circle cx="331" cy="86" r="5" fill="#FFD43B" />
      <path d="M346 112l8-20 8 20Z" fill="#FF9254" />
      {/* easel */}
      <path d="M230 236l22-80M290 236l-22-80M260 156v80" stroke="#C98A53" strokeWidth="6" strokeLinecap="round" />
      <rect x="226" y="150" width="68" height="56" rx="8" fill="#fff" />
      <path d="M238 192c10-16 18-16 26-6s16 4 20-10" stroke="#4386EF" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="276" cy="166" r="7" fill="#FFD43B" />
      {/* rug */}
      <ellipse cx="160" cy="276" rx="130" ry="26" fill="#4386EF" opacity=".25" />
      <ellipse cx="160" cy="276" rx="100" ry="18" fill="#4386EF" opacity=".3" />
      {/* blocks */}
      <rect x="92" y="234" width="34" height="34" rx="6" fill="#FF9254" />
      <rect x="128" y="234" width="34" height="34" rx="6" fill="#4386EF" />
      <rect x="110" y="200" width="34" height="34" rx="6" fill="#FFD43B" />
      <path d="M118 256l8-12 8 12Z" fill="#fff" opacity=".8" />
      <circle cx="145" cy="251" r="7" fill="#fff" opacity=".8" />
      <path d="M127 210v14M120 217h14" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".85" />
      {/* ball */}
      <circle cx="216" cy="262" r="20" fill="#65C9A4" />
      <path d="M196 262h40M216 242c8 8 8 32 0 40" stroke="#fff" strokeWidth="4" fill="none" />
      {/* teddy */}
      <g transform="translate(320 220)">
        <circle cx="0" cy="28" r="24" fill="#C98A53" />
        <circle cx="0" cy="-4" r="18" fill="#C98A53" />
        <circle cx="-14" cy="-18" r="7" fill="#C98A53" />
        <circle cx="14" cy="-18" r="7" fill="#C98A53" />
        <ellipse cx="0" cy="2" rx="8" ry="6" fill="#E9C29A" />
        <circle cx="-6" cy="-7" r="2.4" fill="#23334D" />
        <circle cx="6" cy="-7" r="2.4" fill="#23334D" />
        <circle cx="0" cy="0" r="2.4" fill="#23334D" />
        <ellipse cx="0" cy="30" rx="12" ry="14" fill="#E9C29A" />
      </g>
    </svg>
  );
}
