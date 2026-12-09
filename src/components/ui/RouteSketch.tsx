import { DELIVERY_ROUNDS } from "@/content/plans";

const DASHES = ["", "6 4", "2 4"];

/** The rounds drawn as straight lines between coordinates. A schematic, not a road map. */
export function RouteSketch() {
  const { depot, stops, rounds } = DELIVERY_ROUNDS;
  const lats = [depot.lat, ...stops.map((stop) => stop.lat)];
  const lons = [depot.lon, ...stops.map((stop) => stop.lon)];
  const [minLat, maxLat, minLon, maxLon] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  const x = (lon: number) => 30 + ((lon - minLon) / (maxLon - minLon)) * 340;
  const y = (lat: number) => 250 - ((lat - minLat) / (maxLat - minLat)) * 220;

  return (
    <figure>
      <svg viewBox="0 0 400 280" className="w-full" role="img" aria-label="Schematic of three delivery rounds from one depot, drawn as straight lines">
        {rounds.map((round, index) => {
          const path = stops.filter((stop) => stop.van === round.van).sort((a, b) => a.n - b.n);
          const points = [depot, ...path, depot].map((point) => `${x(point.lon)},${y(point.lat)}`).join(" ");
          return <polyline key={round.van} points={points} fill="none" stroke="var(--color-cyan-400, #22d3ee)" strokeOpacity={0.75 - index * 0.2} strokeWidth="1.5" strokeDasharray={DASHES[index]} />;
        })}
        {stops.map((stop) => (
          <g key={stop.stop}>
            <circle cx={x(stop.lon)} cy={y(stop.lat)} r="9" fill="#000" stroke="#a5f3fc" strokeWidth="1" />
            <text x={x(stop.lon)} y={y(stop.lat) + 3.5} textAnchor="middle" fontSize="9" fill="#e4e4e7">
              {stop.van.replace("Van ", "")}.{stop.n}
            </text>
          </g>
        ))}
        <rect x={x(depot.lon) - 7} y={y(depot.lat) - 7} width="14" height="14" fill="#fff" />
        <text x={x(depot.lon) + 12} y={y(depot.lat) + 4} fontSize="10" fill="#fff">
          Depot
        </text>
      </svg>
      <figcaption className="mt-2 text-sm leading-6 text-zinc-400">
        Schematic only. Each label is van and stop number (2.3 is the third stop of Van 2). Lines are straight, not roads.
      </figcaption>
    </figure>
  );
}
