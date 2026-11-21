import { useId } from "react";
import type { SceneTheme } from "./catalog";

/** Local vector artwork: no external image requests, motion, or decorative flashing. */
export function Scene({ theme, className = "" }: { theme: SceneTheme; className?: string }) {
  const id = useId().replace(/:/g, "");
  const lab = ["logic", "design", "strategy", "words", "science", "adventure"].includes(theme);
  return (
    <svg className={className} viewBox="0 0 480 260" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor={lab ? "#173c62" : "#5e9d9c"} />
          <stop offset="1" stopColor={lab ? "#91c3bb" : "#f3dca5"} />
        </linearGradient>
        <linearGradient id={`${id}-water`} x2="0" y2="1">
          <stop stopColor="#82d1cc" />
          <stop offset="1" stopColor="#245b70" />
        </linearGradient>
      </defs>
      <rect width="480" height="260" fill={`url(#${id}-sky)`} />
      <circle cx="365" cy="55" r="32" fill="#f5dfa6" />
      <path d="M0 175 112 64 192 151 278 48 410 172 480 105V260H0Z" fill="#506f83" />
      <path d="m240 94 38-46 49 58-39-21-10-16-18 24Z" fill="#e6eee6" />
      <path d="M0 189Q110 137 226 194T480 175V260H0Z" fill="#2c6362" />
      <path d="M0 225Q130 182 273 220T480 208V260H0Z" fill="#174b4c" />
      <path
        d="M290 178Q200 200 272 218T236 260H390Q406 234 321 217T331 178"
        fill={`url(#${id}-water)`}
      />
      {[25, 62, 422, 463].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 82 : 110})`}>
          <path d="M0 0-28 69H-16L-37 98H37L16 69H28Z" fill={i % 2 ? "#113b40" : "#2b5350"} />
          <path d="M0 95v30" stroke="#b4a381" strokeWidth="6" />
        </g>
      ))}
      {theme === "leaves" && (
        <g>
          {[0, 1, 2, 3].map((n) => (
            <g
              key={n}
              transform={`translate(${95 + (n % 2) * 158} ${28 + Math.floor(n / 2) * 112}) rotate(${n % 2 ? 5 : -4} 65 48)`}
            >
              <rect
                width="127"
                height="94"
                rx="13"
                fill="#fff3d9"
                stroke="#c5ab6b"
                strokeWidth="4"
              />
              {n === 1 || n === 2 ? (
                <>
                  <path
                    d="M62 26C32 6 18 65 59 62M65 26C95 6 108 65 68 62"
                    fill="#d6ab55"
                    stroke="#644e2c"
                    strokeWidth="3"
                  />
                  <path d="M64 25v43" stroke="#183b4d" strokeWidth="5" />
                </>
              ) : (
                <>
                  <path d="M35 69Q20 26 87 19Q106 66 35 69" fill="#63955a" />
                  <path
                    d="m35 69 43-40m-29 25-2-15m15 4 14 3"
                    fill="none"
                    stroke="#e1e6ad"
                    strokeWidth="3"
                  />
                </>
              )}
            </g>
          ))}
        </g>
      )}
      {theme === "stones" && (
        <g stroke="#a89578" strokeWidth="3">
          {[0, 1, 2, 3].map((n) => (
            <ellipse
              key={n}
              cx="240"
              cy={221 - n * 44}
              rx={102 - n * 23}
              ry={27 - n * 3}
              fill={["#8f8575", "#a69c85", "#847f76", "#c5ab79"][n]}
            />
          ))}
        </g>
      )}
      {(theme === "color" || theme === "design") && (
        <g transform="translate(137 20) rotate(-5 100 100)">
          <rect width="200" height="222" rx="9" fill="#fff8e8" stroke="#d2b574" strokeWidth="5" />
          <path d="M100 194V68" stroke="#3b6b58" strokeWidth="6" />
          {[0, 1, 2].map((n) => (
            <g key={n} transform={`translate(100 ${170 - n * 42})`}>
              <path
                d="M0 0Q-90 0-65-48Q0-50 0 0"
                fill={n === 0 ? "#b1ce88" : n === 1 ? "#67b9ad" : "#fff8e8"}
                stroke="#3b6b58"
                strokeWidth="3"
              />
              <path
                d="M0 0Q90 0 65-48Q0-50 0 0"
                fill={n === 2 ? "#e6c579" : "#fff8e8"}
                stroke="#3b6b58"
                strokeWidth="3"
              />
            </g>
          ))}
        </g>
      )}
      {(theme === "story" || theme === "adventure") && (
        <g>
          <path d="M155 260Q170 211 219 203L199 167 244 185 267 231 310 260" fill="#d4bc88" />
          <circle cx="152" cy="158" r="19" fill="#d8b789" />
          <path d="M126 213v-31q24-26 49 0v43" fill="#d9a957" stroke="#173b50" strokeWidth="6" />
          <rect x="116" y="176" width="28" height="44" rx="10" fill="#376b70" />
          <path d="m137 220-5 30m32-30 8 30" stroke="#213f51" strokeWidth="12" />
          <path d="M304 214h46l-4 24h-35z" fill="#b99467" />
          <circle cx="350" cy="207" r="17" fill="#b99467" />
          <path d="m341 193 8-12 9 18" fill="#6a6954" />
        </g>
      )}
      {theme === "puzzle" && (
        <g fill="#eedcb0" stroke="#183f54" strokeWidth="3">
          <path d="M98 40h125v53q27-20 27 8t-27 11v54h-49q17 27-10 27t-12-27H98Z" opacity=".7" />
          <path
            d="M252 124h51q-13-28 13-28t12 28h53v102H252v-39q-26 13-26-12t26-12Z"
            opacity=".7"
          />
        </g>
      )}
      {theme === "bloom" && (
        <g transform="translate(240 218)" stroke="#e3cc95" strokeWidth="2">
          {[-65, -35, 0, 35, 65].map((r, n) => (
            <path
              key={r}
              d="M0 0Q-63-61 0-138Q63-61 0 0"
              transform={`rotate(${r})`}
              fill={["#83b6a6", "#bacba7", "#f1d8a3", "#d6c3af", "#7aa6ac"][n]}
            />
          ))}
          <ellipse cy="10" rx="85" ry="7" fill="#9fc3b7" opacity=".5" />
        </g>
      )}
      {theme === "logic" && (
        <g stroke="#d6c284" strokeWidth="5">
          <path d="M155 236V114Q240-8 325 114V236Z" fill="#284c56" />
          <path d="M183 236V123Q240 41 297 123V236" fill="#e5c67d" />
          <path d="M240 114v122" />
          <path d="m113 160 20 20-20 20-20-20Z" fill="#77c4b9" />
          <circle cx="368" cy="178" r="20" fill="#77c4b9" />
        </g>
      )}
      {theme === "strategy" && (
        <g stroke="#dec384" strokeWidth="3">
          {[0, 1, 2, 3, 4].map((n) => (
            <path
              key={n}
              d="m0-39 35 20v38L0 39-35 19v-38Z"
              transform={`translate(${103 + n * 69} ${n % 2 ? 164 : 202})`}
              fill={n % 2 ? "#71a879" : "#deb973"}
            />
          ))}
          <path d="M219 173v-64h15V91h14v18h15v64Z" fill="#f0e3bc" />
          <path d="m219 109 22-25 22 25" fill="#b57968" />
        </g>
      )}
      {theme === "words" && (
        <g>
          {"GROW".split("").map((v, n) => (
            <g
              key={n}
              transform={`translate(${70 + n * 88} ${112 + (n % 2) * 12}) rotate(${n % 2 ? 4 : -4})`}
            >
              <rect width="75" height="84" rx="9" fill="#f5e5bd" stroke="#b99a61" strokeWidth="4" />
              <text
                x="37"
                y="58"
                textAnchor="middle"
                fontSize="46"
                fontFamily="serif"
                fill="#153c50"
              >
                {v}
              </text>
            </g>
          ))}
        </g>
      )}
      {theme === "science" && (
        <g stroke="#c5e4d6" strokeWidth="4">
          <path d="M110 84v58l-38 70q-8 19 17 19h68q24 0 15-19l-38-70V84" fill="#6fbab3" />
          <path d="M100 84h44M85 195h74" />
          <path d="M252 216v-68q-60-52-62-6 5 26 62 28 58-15 52-49-47-6-52 47" fill="#83ad6b" />
          <path d="M211 192h82l-9 51h-64Z" fill="#d6ba86" />
          <path d="M347 99v110q0 33 30 0V99" fill="#afc6cb" />
          <path d="M341 99h43" />
        </g>
      )}
    </svg>
  );
}
