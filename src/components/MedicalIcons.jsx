import React from 'react';

export function BrainLogoMark({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M23.2 9.5C18.4 9.5 14.5 12.6 13.7 16.9C10.3 17.7 8 20.7 8 24.3C8 27.3 9.7 29.8 12.1 31.1C11.9 31.9 11.8 32.7 11.8 33.6C11.8 37.5 15 40.6 18.9 40.6C21 40.6 22.8 39.7 24 38.3V9.6C23.7 9.5 23.5 9.5 23.2 9.5Z"
        stroke="#DF125E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.8 9.5C29.6 9.5 33.5 12.6 34.3 16.9C37.7 17.7 40 20.7 40 24.3C40 27.3 38.3 29.8 35.9 31.1C36.1 31.9 36.2 32.7 36.2 33.6C36.2 37.5 33 40.6 29.1 40.6C27 40.6 25.2 39.7 24 38.3V9.6C24.3 9.5 24.5 9.5 24.8 9.5Z"
        stroke="#DF125E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 16.8C18.8 16.8 20.2 18.3 20.2 20.3C20.2 22.1 18.8 23.4 17 23.4M14.5 27.1C16.9 27.1 18.7 28.7 18.7 31.1M31.5 16.8C29.2 16.8 27.8 18.3 27.8 20.3C27.8 22.1 29.2 23.4 31 23.4M33.5 27.1C31.1 27.1 29.3 28.7 29.3 31.1"
        stroke="#DF125E"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ExpertiseIcon({ id, className = 'w-11 h-11' }) {
  if (id === 'brain') {
    return <BrainLogoMark className={className} />;
  }

  if (id === 'spine') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        {[
          { y: 8.5, x: 18 },
          { y: 14.5, x: 17 },
          { y: 20.5, x: 16.5 },
          { y: 26.5, x: 17.5 },
          { y: 32.5, x: 19 },
        ].map((v, i) => (
          <g key={i}>
            <rect x={v.x} y={v.y} width="12" height="4.2" rx="1.6" fill="#DF125E" />
            <path
              d={`M${v.x} ${v.y + 2}L${v.x - 4} ${v.y + 0.8}M${v.x + 12} ${v.y + 2}L${v.x + 16} ${v.y + 3}`}
              stroke="#DF125E"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </g>
        ))}
        <path
          d="M24 38.5L22.5 41.5M24 38.5L25.5 41.5"
          stroke="#DF125E"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'nerve') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="4.5" fill="#DF125E" />
        <path
          d="M24 19.5V8M24 40V28.5M19.5 24H8M40 24H28.5M20.8 20.8L12.8 12.8M35.2 35.2L27.2 27.2M27.2 20.8L35.2 12.8M12.8 35.2L20.8 27.2"
          stroke="#DF125E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {[
          [24, 7.5],
          [24, 40.5],
          [7.5, 24],
          [40.5, 24],
          [12.2, 12.2],
          [35.8, 35.8],
          [35.8, 12.2],
          [12.2, 35.8],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.2" fill="#DF125E" />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M37.5 10.5L21 27L17.8 30.2L11.5 36.5C14.8 36.5 18.8 34.6 22 31.4L24.8 28.6L39.8 13.6C40.5 12.9 40.5 11.7 39.8 11C39 10.2 38.2 9.8 37.5 10.5Z"
        stroke="#DF125E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M23.5 24.5L26.5 27.5" stroke="#DF125E" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function BrainDeskIllustration() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#DCE5F1] via-[#EBF0F7] to-[#D4DEEC] shadow-sm">
      {/* Soft clinical office bokeh backdrop */}
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Anatomical brain model on clinical consultation desk"
      >
        {/* Background office window light & monitor silhouette */}
        <rect width="400" height="300" fill="url(#deskBackdrop)" />
        <rect x="28" y="30" width="165" height="115" rx="8" fill="#1E293B" fillOpacity="0.16" />
        <rect x="102" y="145" width="18" height="38" fill="#1E293B" fillOpacity="0.14" />
        <rect x="255" y="18" width="120" height="155" rx="6" fill="#FFFFFF" fillOpacity="0.48" />

        {/* Desk surface */}
        <path d="M0 195H400V300H0V195Z" fill="url(#deskSurface)" />
        <line x1="0" y1="195" x2="400" y2="195" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />

        {/* Clinical chart / papers on desk */}
        <path d="M240 225L365 215L385 268L252 280L240 225Z" fill="#FFFFFF" fillOpacity="0.88" />
        <path d="M265 236H342M268 248H332M271 260H318" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

        {/* Pen cup silhouette on left */}
        <rect x="22" y="175" width="38" height="58" rx="6" fill="#475569" fillOpacity="0.5" />
        <line x1="34" y1="145" x2="38" y2="176" stroke="#1E293B" strokeOpacity="0.45" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="46" y1="150" x2="44" y2="176" stroke="#DF125E" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />

        {/* Anatomical Brain Model Stand */}
        <ellipse cx="182" cy="264" rx="46" ry="11" fill="#1E293B" fillOpacity="0.18" />
        <ellipse cx="182" cy="260" rx="42" ry="9" fill="#1E293B" />
        <rect x="177" y="196" width="10" height="62" rx="3" fill="#334155" />

        {/* 3D Shaded Anatomical Brain */}
        <g filter="url(#brainShadow)">
          {/* Cerebellum / brainstem */}
          <path
            d="M192 178C207 178 218 189 216 202C214 213 201 217 188 214C181 212 178 205 180 194L192 178Z"
            fill="#F3A6B8"
            stroke="#D97A93"
            strokeWidth="1.5"
          />
          {/* Left/main cerebral hemisphere */}
          <path
            d="M122 154C116 122 138 94 176 92C212 90 242 114 244 146C245 170 228 190 202 192C184 193 172 184 156 184C135 184 126 172 122 154Z"
            fill="url(#brainCoral)"
            stroke="#DC7C96"
            strokeWidth="1.6"
          />
          {/* Sulci & gyri anatomical folds */}
          <path
            d="M144 124C155 114 172 116 179 128C185 139 175 151 163 149M188 112C202 110 218 122 218 137C218 150 204 158 194 153M138 152C146 164 164 168 178 161M198 166C211 167 226 159 231 146M161 103C167 110 176 112 185 107"
            stroke="#D06784"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Soft highlight on top cortex */}
          <ellipse cx="168" cy="112" rx="26" ry="11" fill="#FFFFFF" fillOpacity="0.28" />
        </g>

        <defs>
          <linearGradient id="deskBackdrop" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#CBD8E8" />
            <stop offset="0.55" stopColor="#E6EDF6" />
            <stop offset="1" stopColor="#D7E2F0" />
          </linearGradient>
          <linearGradient id="deskSurface" x1="200" y1="195" x2="200" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EEF2F7" />
            <stop offset="1" stopColor="#DCE4EE" />
          </linearGradient>
          <radialGradient id="brainCoral" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(172 132) rotate(32) scale(72 56)">
            <stop stopColor="#FFD2DC" />
            <stop offset="0.55" stopColor="#F5A8BC" />
            <stop offset="1" stopColor="#E3829C" />
          </radialGradient>
          <filter id="brainShadow" x="110" y="84" width="146" height="145" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#0F1E46" floodOpacity="0.14" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
