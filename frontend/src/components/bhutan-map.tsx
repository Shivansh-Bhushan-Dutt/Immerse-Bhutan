import { bhutanMarkers, bhutanOutline, bhutanRivers } from "@/data/bhutan-map";
import { regions, regionHref, type RegionSlug } from "@/data/regions";
import { Link } from "./ui";

// Original four landmarks share a sheet; Gangtey has its own matching illustration.
const artwork = "/images/regions/bhutan-landmarks.webp";
const landmarks: Record<RegionSlug, {
  tile?: [number, number]; image?: string; x: number; y: number; width: number; height: number;
  nameX: number; nameY: number; subtitle: string; end: [number, number];
}> = {
  paro: { tile: [0, 0], x: 70, y: 260, width: 190, height: 220, nameX: 162, nameY: 502, subtitle: "Tiger’s Nest Monastery", end: [182, 370] },
  punakha: { tile: [627, 0], x: 245, y: 120, width: 190, height: 160, nameX: 350, nameY: 102, subtitle: "Punakha Dzong", end: [345, 230] },
  thimphu: { tile: [0, 627], x: 300, y: 350, width: 185, height: 185, nameX: 392, nameY: 558, subtitle: "Buddha Dordenma", end: [350, 410] },
  bumthang: { tile: [627, 627], x: 610, y: 195, width: 190, height: 185, nameX: 700, nameY: 184, subtitle: "Jakar Dzong", end: [650, 295] },
  gangtey: { image: "/images/regions/gangtey-landmark.webp", x: 440, y: 135, width: 170, height: 125, nameX: 525, nameY: 88, subtitle: "Gangtey Goemba", end: [505, 225] },
};

export function BhutanMap({ active }: { active?: RegionSlug }) {
  const clipId = `bhutan-country-${active || "overview"}`;
  return (
    <svg className="bhutan-map bhutan-map-illustrated" viewBox="20 40 850 570" role="group" aria-label={`Illustrated map of Bhutan. Select ${regions.map((region) => region.name).join(", ")} to explore a region.`}>
      <defs><clipPath id={clipId}><path d={bhutanOutline} /></clipPath></defs>
      <path className="bhutan-map-outline" d={bhutanOutline} />
      <g clipPath={`url(#${clipId})`} aria-hidden="true">{bhutanRivers.map((river, index) => <path className="bhutan-map-river" key={index} d={river} />)}</g>
      <text className="bhutan-map-country" x="570" y="412" textAnchor="middle" aria-hidden="true">BHUTAN</text>
      <g className="bhutan-map-compass" aria-hidden="true">
        <text x="790" y="86" textAnchor="middle">N</text>
        <path d="M790 99v40m-6-30 6-10 6 10" />
      </g>
      {regions.map((region) => {
        const [x, y] = bhutanMarkers[region.slug];
        const item = landmarks[region.slug];
        return (
          <Link className="bhutan-map-link" href={regionHref(region)} key={region.slug} aria-label={`Explore ${region.name}`} aria-current={active === region.slug ? "page" : undefined}>
            <path className="bhutan-map-callout" d={`M${x} ${y}L${item.end[0]} ${item.end[1]}`} />
            <circle className="bhutan-map-marker" cx={x} cy={y} r="7" />
            <circle className="bhutan-map-marker-centre" cx={x} cy={y} r="2.5" />
            <rect className="bhutan-map-hitarea" x={item.x} y={Math.min(item.y, item.nameY - 25)} width={item.width} height={Math.max(item.y + item.height, item.nameY + 35) - Math.min(item.y, item.nameY - 25)} rx="6" />
            {item.tile ? <svg className="bhutan-map-landmark" x={item.x} y={item.y} width={item.width} height={item.height} viewBox={`${item.tile[0]} ${item.tile[1]} 627 627`} preserveAspectRatio="xMidYMid meet" overflow="hidden" aria-hidden="true">
              <image href={artwork} width="1254" height="1254" />
            </svg> : <image className="bhutan-map-landmark" href={item.image} x={item.x} y={item.y} width={item.width} height={item.height} preserveAspectRatio="xMidYMid meet" aria-hidden="true" />}
            <text className="bhutan-map-name" x={item.nameX} y={item.nameY} textAnchor="middle">{region.name.toUpperCase()}</text>
            <text className="bhutan-map-subtitle" x={item.nameX} y={item.nameY + 25} textAnchor="middle">{item.subtitle}</text>
          </Link>
        );
      })}
    </svg>
  );
}
