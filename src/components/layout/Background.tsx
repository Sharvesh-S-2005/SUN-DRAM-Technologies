/**
 * Persistent, route-independent background. Renders once in the root layout so it doesn't flash between page
 * navigations: the base colour, the cyan glows, a violet glow, and a line drawing of a factory along the foot of
 * the window (an original drawing, not a photograph: halls, chimneys, tanks, a gantry crane, a conveyor and a silo).
 */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.24),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(139,92,246,0.20),transparent_38%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(34,211,238,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_88%,rgba(139,92,246,0.14),transparent_42%)]" />
      <FactoryLine />
    </div>
  );
}

function FactoryLine() {
  const teeth = [0, 1, 2, 3, 4];
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-[46vh] w-full [mask-image:linear-gradient(to_top,black_55%,transparent)]"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id="factory-line" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--factory-a)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--factory-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--factory-a)" }} />
        </linearGradient>
      </defs>
      <g stroke="url(#factory-line)" style={{ fill: "var(--factory-fill)" }}>
        {/* the ground */}
        <path d="M0 400H1440" fill="none" />

        {/* a warehouse with a row of windows and a loading door */}
        <path d="M40 400V300H260V400" />
        <path d="M40 318H260" fill="none" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={`w${i}`} x={58 + i * 32} y="332" width="18" height="14" rx="2" />
        ))}
        <path d="M196 400V362H244V400M196 374H244M196 386H244" fill="none" />

        {/* the main hall under a saw-tooth roof */}
        <path d="M280 400V284H620V400" />
        {teeth.map((i) => (
          <path key={`t${i}`} d={`M${280 + i * 68} 284V244L${348 + i * 68} 284`} />
        ))}
        {teeth.map((i) => (
          <path key={`g${i}`} d={`M${290 + i * 68} 278V258L${326 + i * 68} 278`} fill="none" />
        ))}
        <path d="M280 320H620" fill="none" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={`h${i}`} x={298 + i * 39} y="338" width="22" height="30" rx="2" />
        ))}

        {/* two chimneys */}
        <path d="M652 400L657 196H677L682 400" />
        <path d="M656 250H678M654 320H680" fill="none" />
        <path d="M704 400L708 236H722L726 400" />
        <path d="M706 300H724" fill="none" />
        <path d="M667 188C660 174 684 166 676 150C670 138 690 132 686 118" fill="none" strokeDasharray="3 7" />
        <path d="M715 228C709 216 729 210 722 196" fill="none" strokeDasharray="3 7" />

        {/* a pipe rack from the hall to the tanks */}
        <path d="M620 332H760M620 342H760" fill="none" />
        <path d="M636 342V400M744 342V400" fill="none" />

        {/* two storage tanks with a walkway between them */}
        <path d="M760 400V312Q800 288 840 312V400" />
        <path d="M760 312H840M760 344H840M760 372H840" fill="none" />
        <path d="M852 400V312Q892 288 932 312V400" />
        <path d="M852 312H932M852 344H932M852 372H932" fill="none" />
        <path d="M840 322H852M824 400V306M828 400V306M824 320H828M824 340H828M824 360H828M824 380H828" fill="none" />

        {/* a gantry crane lifting a crate */}
        <path d="M984 400V236M996 400V236M1164 400V236M1176 400V236" fill="none" />
        <path d="M972 222H1188V236H972Z" />
        <path d="M984 262L996 282L984 302L996 322L984 342L996 362L984 382M1164 262L1176 282L1164 302L1176 322L1164 342L1176 362L1164 382" fill="none" />
        <rect x="1056" y="210" width="34" height="14" rx="2" />
        <path d="M1073 236V306M1066 306H1080" fill="none" />
        <rect x="1050" y="312" width="46" height="34" rx="2" />
        <path d="M1050 329H1096M1073 312V346" fill="none" />

        {/* a conveyor climbing to a silo */}
        <path d="M1204 398L1334 300M1210 404L1340 306" fill="none" />
        <path d="M1244 400V372M1284 400V342M1318 400V318" fill="none" />
        <circle cx="1207" cy="401" r="5" />
        <circle cx="1337" cy="303" r="5" />
        <path d="M1340 400V268L1376 240L1412 268V400" />
        <path d="M1340 268H1412M1340 310H1412M1340 352H1412" fill="none" />
      </g>
    </svg>
  );
}
