/**
 * Persistent, route-independent background. Renders once in the root layout so it doesn't flash between page
 * navigations: the base colour, the cyan and violet glows, and a working factory along the foot of the window.
 *
 * The factory is an original illustration drawn here, not a photograph or a film: solid buildings in three depths,
 * lit windows, smoke rising from the chimneys, a crane trolley travelling its beam, a robot arm, turning gears, and
 * crates riding a conveyor across the foreground. The movement is CSS (globals.css, "factory in motion") and stops
 * for visitors who ask their device for reduced motion.
 */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.24),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(139,92,246,0.20),transparent_38%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(34,211,238,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_88%,rgba(139,92,246,0.14),transparent_42%)]" />
      <Factory />
    </div>
  );
}

const GROUND = 430;

function Gear({ x, y, r, reverse = false }: { x: number; y: number; r: number; reverse?: boolean }) {
  return (
    <g className={reverse ? "fx-gear fx-gear-back" : "fx-gear"}>
      <circle cx={x} cy={y} r={r} fill="none" strokeWidth={r * 0.42} strokeDasharray={`${r * 0.36} ${r * 0.3}`} style={{ stroke: "var(--fac-edge)" }} />
      <circle cx={x} cy={y} r={r * 0.62} style={{ fill: "var(--fac-near)", stroke: "var(--fac-edge)" }} />
      <circle cx={x} cy={y} r={r * 0.2} style={{ fill: "var(--fac-glow)" }} />
    </g>
  );
}

function Factory() {
  const lit = (i: number) => ({ fill: i % 4 === 2 ? "var(--fac-glow-warm)" : i % 3 === 0 ? "var(--fac-glow-violet)" : "var(--fac-glow)" });
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-[50vh] w-full [mask-image:linear-gradient(to_top,black_62%,transparent)]"
      viewBox="0 0 1440 460"
      preserveAspectRatio="xMidYMax slice"
    >
      {/* far away: a faint skyline of other works */}
      <path
        style={{ fill: "var(--fac-far)" }}
        d="M0 430V330H60V300H110V340H170V250H186V340H240V310H330V280H350V230H362V280H420V330H520V290H600V320H690V260H704V320H790V300H880V335H960V270H1040V310H1120V240H1134V310H1210V285H1300V325H1380V295H1440V430Z"
      />

      {/* the works themselves */}
      <g style={{ fill: "var(--fac-mid)", stroke: "var(--fac-edge)" }} strokeWidth="1.2" strokeLinejoin="round">
        <path d="M20 430V322H250V430Z" />
        <path d="M270 430V262L344 300V262L418 300V262L492 300V262L566 300V262L640 300V430Z" />
        <path d="M660 430L666 196H688L694 430Z" />
        <path d="M712 430L716 240H732L736 430Z" />
        <path d="M770 430V326Q810 300 850 326V430Z" />
        <path d="M862 430V326Q902 300 942 326V430Z" />
        <path d="M640 346H770V358H640Z" />
        <path d="M1340 430V290L1376 262L1412 290V430Z" />
        <path d="M1196 430L1336 318L1344 328L1212 430Z" />
      </g>

      {/* lit windows */}
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={`a${i}`} className={i % 3 === 1 ? "fx-flicker" : undefined} x={40 + i * 34} y="346" width="20" height="14" rx="2" style={lit(i)} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <rect key={`b${i}`} className={i % 4 === 3 ? "fx-flicker" : undefined} x={290 + i * 38} y="330" width="22" height="30" rx="2" style={lit(i + 1)} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={`c${i}`} d={`M${278 + i * 74} 292V272L${318 + i * 74} 292Z`} style={{ fill: "var(--fac-glow)" }} opacity="0.55" />
        ))}
        <path d="M770 350H850M770 380H850M862 350H942M862 380H942M1340 310H1412M1340 352H1412M1340 394H1412M664 270H690M662 340H692M714 310H734" fill="none" style={{ stroke: "var(--fac-edge)" }} />
        <circle className="fx-blink" cx="677" cy="190" r="4" style={{ fill: "var(--fac-beacon)" }} />
        <circle className="fx-blink fx-late" cx="724" cy="234" r="3.5" style={{ fill: "var(--fac-beacon)" }} />
        <circle className="fx-blink" cx="1376" cy="256" r="3.5" style={{ fill: "var(--fac-beacon)" }} />
      </g>

      {/* smoke from the chimneys */}
      <g style={{ fill: "var(--fac-smoke)" }}>
        {[0, 1, 2, 3].map((i) => (
          <circle key={`s${i}`} className="fx-smoke" cx="677" cy="184" r="13" style={{ animationDelay: `${-i * 2.2}s` }} />
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={`r${i}`} className="fx-smoke" cx="724" cy="228" r="10" style={{ animationDelay: `${-1 - i * 2.9}s` }} />
        ))}
      </g>

      {/* the gantry crane: the trolley travels the beam with its load */}
      <g style={{ fill: "var(--fac-near)", stroke: "var(--fac-edge)" }} strokeWidth="1.2">
        <rect x="986" y="246" width="14" height="184" />
        <rect x="1172" y="246" width="14" height="184" />
        <rect x="972" y="230" width="228" height="18" rx="2" />
        <g className="fx-trolley">
          <rect x="1040" y="218" width="40" height="14" rx="3" />
          <path d="M1060 248V318" fill="none" />
          <rect x="1036" y="318" width="48" height="36" rx="3" style={{ fill: "var(--fac-crate)" }} />
          <path d="M1036 336H1084M1060 318V354" fill="none" />
        </g>
      </g>

      {/* a robot arm at the end of the line */}
      <g style={{ fill: "var(--fac-near)", stroke: "var(--fac-edge)" }} strokeWidth="1.2" strokeLinejoin="round">
        <rect x="1246" y="398" width="44" height="20" rx="3" />
        <g className="fx-arm">
          <path d="M1262 400L1256 340H1272L1276 400Z" />
          <g className="fx-forearm">
            <path d="M1258 346L1206 322L1210 310L1266 332Z" />
            <path d="M1206 324L1196 338M1210 312L1194 314" fill="none" />
          </g>
          <circle cx="1264" cy="340" r="9" style={{ fill: "var(--fac-glow-violet)" }} />
        </g>
      </g>

      {/* the conveyor in the foreground, with crates riding it */}
      <g className="fx-belt">
        {[-1, 0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={`k${i}`} style={{ fill: i % 3 === 0 ? "var(--fac-crate-violet)" : "var(--fac-crate)", stroke: "var(--fac-edge)" }} strokeWidth="1.1">
            <rect x={30 + i * 180} y="396" width="34" height="24" rx="3" />
            <path d={`M${30 + i * 180} 408H${64 + i * 180}`} fill="none" />
          </g>
        ))}
      </g>
      <rect x="0" y="420" width="1440" height="12" style={{ fill: "var(--fac-near)", stroke: "var(--fac-edge)" }} strokeWidth="1.2" />
      <g className="fx-rollers" style={{ fill: "var(--fac-glow)" }}>
        {Array.from({ length: 41 }, (_, i) => (
          <circle key={`o${i}`} cx={i * 36} cy="426" r="2.6" />
        ))}
      </g>
      <rect x="0" y="432" width="1440" height="28" style={{ fill: "var(--fac-ground)" }} />
      <Gear x={612} y={404} r={18} />
      <Gear x={586} y={388} r={11} reverse />
      <path d={`M0 ${GROUND + 2}H1440`} fill="none" style={{ stroke: "var(--fac-edge)" }} />
    </svg>
  );
}
