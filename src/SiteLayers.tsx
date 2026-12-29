// The three planes share one projection, with vertical guides through their corners.
export function SiteLayers() {
  return <div className="site-layers" aria-hidden="true">
    <svg viewBox="0 0 520 360" fill="none" stroke="currentColor" strokeLinejoin="round">
      <defs>
        <rect id="plane" x="-126" y="-86" width="252" height="172" rx="8"/>
      </defs>
      <g strokeOpacity=".24" strokeDasharray="4 5">
        <path d="M78 40v228M442 92v228M294 166v182M226 12v168"/>
        <path d="M32 65l456 228M32 133l420 210M32 327L488 99M32 259L488 31"/>
      </g>
      <g transform="matrix(.86 .43 -.86 .43 260 243)" strokeWidth="1.6">
        <use href="#plane" transform="translate(9 9)" fill="currentColor"/>
        <use href="#plane" fill="var(--color-rule)"/>
        <path d="M-112 86H118Q126 86 126 78V-70" stroke="white" strokeOpacity=".55"/>
        <path d="M-82 91h28m7 0h8" stroke="var(--color-coral)" strokeWidth="3"/>
      </g>
      <g transform="matrix(.86 .43 -.86 .43 260 177)" strokeWidth="1.6">
        <use href="#plane" transform="translate(6 6)" fill="var(--color-hover)"/>
        <use href="#plane" fill="var(--color-coral)"/>
        <path d="M-105 49H22m10 0h20m-157 11h34m10 0h74m10 0h62M86-65v96m12-96v67"
          strokeWidth="3" strokeOpacity=".65"/>
      </g>
      <g transform="matrix(.86 .43 -.86 .43 260 111)" strokeWidth="1.6">
        <use href="#plane" transform="translate(4 4)" fill="var(--color-line)"/>
        <use href="#plane" fill="white"/>
        <path d="M-126-60h252"/>
        <g fill="currentColor" stroke="none">
          <circle cx="-110" cy="-73" r="3.5" fill="var(--color-coral)"/>
          <circle cx="-98" cy="-73" r="3.5"/>
          <circle cx="-86" cy="-73" r="3.5"/>
        </g>
        <path d="M60-73h50" strokeWidth="3"/>
        <path d="M-26-10L-52 13l26 23M26-10L52 13 26 36" strokeWidth="11" strokeLinejoin="miter"/>
        <path d="M11-23l-22 72" stroke="var(--color-coral)" strokeWidth="11"/>
      </g>
      <path d="M78 94v138M442 128v139M294 206v124" strokeDasharray="3 5" strokeOpacity=".6"/>
    </svg>
  </div>
}
