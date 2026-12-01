import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Globe, { type GlobeMethods } from 'react-globe.gl';
import { MeshPhongMaterial } from 'three';
import type { Feature, Geometry } from 'geojson';
import { useWorldGeometry } from '@/components/map/WorldMap';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';
import type { Continent, CountryCard } from '@/types/api';

type CountryFeature = Feature<Geometry, { iso2: string; name: string }>;

export interface ChristmasGlobeProps {
  countries: CountryCard[];
  selected?: CountryCard | null;
  onSelect?: (country: CountryCard) => void;
  continent?: Continent | null;
  /** Compact, non-interactive globe that simply faces one country (country page). */
  focus?: { latitude: number; longitude: number; iso2: string } | null;
  autoRotate?: boolean;
  /** Animated "Santa's route" arcs between profiled countries, east → west. */
  arcs?: boolean;
  allowZoom?: boolean;
  className?: string;
}

const GOLD = '#e5c482';
const PINE = '#5fae8a';
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Measures the container so the WebGL canvas always fits it exactly. */
function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width), height: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

/**
 * A night-time 3D Earth: countries drawn as glowing hex dots (gold = full
 * profile, green = community stories), pulsing beacons over profiled countries
 * and Santa's route as animated arcs. Fully data-driven from the API.
 */
export default function ChristmasGlobe({
  countries,
  selected,
  onSelect,
  continent,
  focus,
  autoRotate = true,
  arcs = true,
  allowZoom = false,
  className = '',
}: ChristmasGlobeProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [wrapRef, size] = useSize<HTMLDivElement>();
  const { data: geo } = useWorldGeometry();
  // Effects that drive the camera must wait until three.js has actually mounted.
  const [ready, setReady] = useState(false);
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  const byIso = useMemo(() => new Map(countries.map((c) => [c.iso2, c])), [countries]);
  const profiles = useMemo(() => countries.filter((c) => c.hasProfile), [countries]);

  const material = useMemo(
    () => new MeshPhongMaterial({ color: '#0a1430', emissive: '#060d22', emissiveIntensity: 0.6, shininess: 6, transparent: true, opacity: 0.96 }),
    [],
  );

  // Santa's route: profiled countries from east to west (the way midnight travels).
  const route = useMemo(() => {
    if (!arcs) return [];
    const ordered = [...profiles].sort((a, b) => b.longitude - a.longitude);
    return ordered.slice(0, -1).map((c, i) => ({
      startLat: c.latitude,
      startLng: c.longitude,
      endLat: ordered[i + 1].latitude,
      endLng: ordered[i + 1].longitude,
      gap: i * 0.4, // staggered start so the route lights up in sequence
    }));
  }, [profiles, arcs]);

  // Camera & controls.
  useEffect(() => {
    const g = globeRef.current;
    if (!g) return;
    const controls = g.controls();
    controls.autoRotate = autoRotate && !reducedMotion && !focus;
    controls.autoRotateSpeed = 0.45;
    controls.enableZoom = allowZoom;
    controls.enableDamping = true;
    if (focus) {
      // Lock the view but keep controls enabled — globe.gl drives the camera through them.
      controls.enableRotate = false;
      controls.enablePan = false;
      controls.enableZoom = false;
    }
  }, [autoRotate, allowZoom, focus, reducedMotion, ready]);

  // Initial view: Europe-ish (most profiles), slightly tilted.
  useEffect(() => {
    const g = globeRef.current;
    if (!g || !ready) return;
    if (focus) g.pointOfView({ lat: focus.latitude - 8, lng: focus.longitude, altitude: 1.9 }, 1600);
    else g.pointOfView({ lat: 28, lng: 18, altitude: 2.2 }, 0);
  }, [focus, ready]);

  // Fly to the selected country.
  useEffect(() => {
    const g = globeRef.current;
    if (!g || !ready || !selected) return;
    g.controls().autoRotate = false;
    g.pointOfView({ lat: selected.latitude, lng: selected.longitude, altitude: 1.35 }, 1400);
  }, [selected, ready]);

  // Accessors are memoised: globe.gl rebuilds hex geometry whenever they change,
  // so they depend only on data/selection — never on mouse hover.
  const colorFor = useCallback((f: CountryFeature) => {
    const iso2 = f.properties.iso2;
    const c = byIso.get(iso2);
    const dim = continent && c && c.continent !== continent;
    if (focus) return iso2 === focus.iso2 ? GOLD : 'rgba(140,160,220,0.28)';
    if (selected?.iso2 === iso2) return '#fff4d6';
    if (!c || dim) return dim ? 'rgba(120,140,200,0.12)' : 'rgba(140,160,220,0.32)';
    if (c.hasProfile) return GOLD;
    if (c.counts.posts > 0) return PINE;
    return 'rgba(140,160,220,0.32)';
  }, [byIso, continent, focus, selected]);

  const altitudeFor = useCallback(
    (f: CountryFeature) => (f.properties.iso2 === (selected?.iso2 ?? focus?.iso2) ? 0.022 : 0.006),
    [selected, focus],
  );

  // Pause rendering while the globe is off-screen (saves battery and GPU).
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      const g = globeRef.current;
      if (!g) return;
      if (entry.isIntersecting) g.resumeAnimation();
      else g.pauseAnimation();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [wrapRef, ready]);

  const label = useCallback((f: CountryFeature) => {
    const c = byIso.get(f.properties.iso2);
    const name = escapeHtml(c ? countryName(c) : f.properties.name);
    if (!c) return `<div class="globe-tip"><b>${name}</b></div>`;
    const meta = c.hasProfile
      ? [t('counts.traditions', { count: c.counts.traditions }), t('counts.dishes', { count: c.counts.dishes }), t('counts.stories', { count: c.counts.posts })].join(' · ')
      : c.counts.posts > 0
        ? t('counts.communityStories', { count: c.counts.posts })
        : t('map.noStoriesYet');
    return `<div class="globe-tip"><b>${name}</b><span>${escapeHtml(meta)}</span></div>`;
  }, [byIso]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      {size.width > 0 && geo && (
        <Globe
          ref={globeRef}
          onGlobeReady={() => setReady(true)}
          width={size.width}
          height={size.height}
          backgroundColor="rgba(0,0,0,0)"
          rendererConfig={{ antialias: true, alpha: true }}
          globeMaterial={material}
          showAtmosphere
          atmosphereColor="#9fb7ff"
          atmosphereAltitude={0.2}
          hexPolygonsData={geo.features}
          hexPolygonResolution={3}
          hexPolygonMargin={0.32}
          hexPolygonUseDots
          hexPolygonAltitude={altitudeFor as (f: object) => number}
          hexPolygonColor={colorFor as (f: object) => string}
          hexPolygonLabel={focus ? undefined : (label as (f: object) => string)}
          onHexPolygonClick={(f) => {
            const c = byIso.get((f as CountryFeature).properties.iso2);
            if (c && onSelect) onSelect(c);
          }}
          hexPolygonsTransitionDuration={300}
          ringsData={focus ? [focus] : profiles.filter((c) => !continent || c.continent === continent)}
          ringLat={(d) => (d as CountryCard).latitude}
          ringLng={(d) => (d as CountryCard).longitude}
          ringColor={() => (tt: number) => `rgba(248,236,208,${Math.max(0, 1 - tt)})`}
          ringMaxRadius={focus ? 6 : 3.2}
          ringPropagationSpeed={reducedMotion ? 0 : 1.6}
          ringRepeatPeriod={1700}
          arcsData={focus ? [] : route}
          arcColor={() => ['rgba(229,196,130,0.05)', 'rgba(248,236,208,0.95)', 'rgba(200,65,79,0.6)']}
          arcAltitudeAutoScale={0.42}
          arcStroke={0.55}
          arcDashLength={0.35}
          arcDashGap={1.4}
          arcDashInitialGap={(d) => (d as { gap: number }).gap}
          arcDashAnimateTime={reducedMotion ? 0 : 3800}
        />
      )}
    </div>
  );
}

