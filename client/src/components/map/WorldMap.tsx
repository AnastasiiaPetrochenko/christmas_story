import { useEffect, useMemo, useRef } from 'react';
import { GeoJSON, MapContainer, Marker, Polyline, useMap } from 'react-leaflet';
import L, { type GeoJSON as LGeoJSON, type Layer, type PathOptions } from 'leaflet';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { useQuery } from '@tanstack/react-query';
import type { Continent, CountryCard } from '@/types/api';
import { Spinner } from '@/components/ui/States';
import { t } from '@/i18n';
import { countryName } from '@/lib/format';

type CountryFeature = Feature<Geometry, { iso2: string; name: string }>;

const GOLD = '#e5c482';
const PINE = '#5fae8a';

const markerIcon = L.divIcon({
  className: 'map-marker',
  html: '<span class="pulse"></span><span class="dot"></span>',
  iconSize: [10, 10],
  iconAnchor: [5, 5],
});

/** Fits the inhabited world (Antarctica excluded) on first render. */
const WORLD_BOUNDS: L.LatLngBoundsExpression = [
  [-56, -168],
  [80, 180],
];

/** Faint latitude/longitude lines, drawn locally — no third-party tiles required. */
const GRATICULE: [number, number][][] = [
  ...Array.from({ length: 13 }, (_, i) => -180 + i * 30).map((lng) =>
    Array.from({ length: 35 }, (_, j) => [-85 + j * 5, lng] as [number, number]),
  ),
  ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 73 }, (_, j) => [lat, -180 + j * 5] as [number, number])),
];

function Graticule() {
  return (
    <Polyline
      positions={GRATICULE}
      interactive={false}
      pathOptions={{ color: '#e5c482', weight: 0.5, opacity: 0.08, dashArray: '2 6' }}
    />
  );
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function useWorldGeometry() {
  return useQuery({
    queryKey: ['geo', 'countries'],
    queryFn: async () => {
      const res = await fetch('/geo/countries.geo.json');
      if (!res.ok) throw new Error('Could not load map geometry');
      return (await res.json()) as FeatureCollection<Geometry, { iso2: string; name: string }>;
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

/** Smoothly flies to the selected country. */
function FlyTo({ target, zoom }: { target: CountryCard | null | undefined; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.latitude, target.longitude], Math.max(map.getZoom(), zoom), { duration: 1.4 });
  }, [target, map, zoom]);
  return null;
}

/** Leaflet needs a size recalculation when its container is resized by layout/animation. */
function AutoResize() {
  const map = useMap();
  useEffect(() => {
    const el = map.getContainer();
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(el);
    return () => ro.disconnect();
  }, [map]);
  return null;
}

interface WorldMapProps {
  countries: CountryCard[];
  selected?: CountryCard | null;
  onSelect: (country: CountryCard | null, name?: string) => void;
  continent?: Continent | null;
  className?: string;
  flyZoom?: number;
  scrollWheelZoom?: boolean;
  showMarkers?: boolean;
  /** Extra Leaflet layers (e.g. a route polyline). */
  children?: React.ReactNode;
}

export function WorldMap({
  countries,
  selected,
  onSelect,
  continent,
  className = 'h-[560px]',
  flyZoom = 4,
  scrollWheelZoom = false,
  showMarkers = true,
  children,
}: WorldMapProps) {
  const geo = useWorldGeometry();
  const byIso = useMemo(() => new Map(countries.map((c) => [c.iso2, c])), [countries]);
  const geoRef = useRef<LGeoJSON | null>(null);

  // Latest values for Leaflet event handlers bound once per feature.
  const state = useRef({ byIso, selected, continent, onSelect });
  state.current = { byIso, selected, continent, onSelect };

  const styleFor = (feature?: CountryFeature, hover = false): PathOptions => {
    const { byIso, selected, continent } = state.current;
    const c = feature ? byIso.get(feature.properties.iso2) : undefined;
    const dimmed = continent && c && c.continent !== continent;
    const isSelected = c && selected?.id === c.id;

    if (!c || dimmed) {
      return {
        color: '#3a4d80',
        weight: 0.5,
        opacity: dimmed ? 0.25 : 0.5,
        fillColor: hover && !dimmed ? '#22325f' : '#141f42',
        fillOpacity: dimmed ? 0.55 : 0.95,
      };
    }
    if (c.hasProfile) {
      return {
        color: isSelected || hover ? '#f8ecd0' : GOLD,
        weight: isSelected ? 2 : hover ? 1.5 : 0.8,
        opacity: isSelected || hover ? 1 : 0.75,
        fillColor: isSelected ? '#d9b46a' : hover ? '#c9a45c' : '#8c7442',
        fillOpacity: 0.95,
      };
    }
    if (c.counts.posts > 0) {
      return {
        color: PINE,
        weight: hover || isSelected ? 1.4 : 0.6,
        opacity: 0.8,
        fillColor: isSelected || hover ? '#3d8a6c' : '#24584a',
        fillOpacity: 0.95,
      };
    }
    return {
      color: isSelected ? '#9aa4bf' : '#3a4d80',
      weight: isSelected ? 1.4 : 0.5,
      opacity: isSelected ? 0.9 : 0.5,
      fillColor: isSelected || hover ? '#2a3b6c' : '#18244b',
      fillOpacity: 0.95,
    };
  };

  // Re-style without remounting when data/filter/selection change.
  useEffect(() => {
    geoRef.current?.setStyle((f) => styleFor(f as CountryFeature));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [byIso, selected, continent]);

  const onEachFeature = (feature: CountryFeature, layer: Layer) => {
    const path = layer as L.Path;
    path.bindTooltip(
      () => {
        const c = state.current.byIso.get(feature.properties.iso2);
        const name = escapeHtml(c ? countryName(c) : feature.properties.name);
        if (!c) return `<strong>${name}</strong>`;
        const meta = c.hasProfile
          ? [t('counts.traditions', { count: c.counts.traditions }), t('counts.dishes', { count: c.counts.dishes }), t('counts.stories', { count: c.counts.posts })].join(' · ')
          : c.counts.posts > 0
            ? t('counts.communityStories', { count: c.counts.posts })
            : t('map.noStoriesYet');
        return `<div style="font-family:var(--font-display);font-size:17px;color:#f3e9d9">${name}</div><div style="font-size:11px;color:#9aa4bf;margin-top:2px">${meta}</div>`;
      },
      { sticky: true, className: 'country-tooltip', direction: 'top', offset: [0, -8] },
    );
    path.on({
      mouseover: () => {
        path.setStyle(styleFor(feature, true));
        path.bringToFront();
      },
      mouseout: () => path.setStyle(styleFor(feature)),
      click: () => {
        const c = state.current.byIso.get(feature.properties.iso2) ?? null;
        state.current.onSelect(c, feature.properties.name);
      },
    });
  };

  const markers = useMemo(() => countries.filter((c) => c.hasProfile && (!continent || c.continent === continent)), [countries, continent]);

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <MapContainer
        bounds={WORLD_BOUNDS}
        minZoom={1}
        maxZoom={7}
        zoomSnap={0.25}
        worldCopyJump={false}
        maxBounds={[
          [-75, -200],
          [85, 200],
        ]}
        maxBoundsViscosity={0.8}
        scrollWheelZoom={scrollWheelZoom}
        attributionControl={false}
        className="h-full w-full"
      >
        <Graticule />
        {geo.data && (
          <GeoJSON
            ref={geoRef}
            data={geo.data}
            style={(f) => styleFor(f as CountryFeature)}
            onEachFeature={(f, l) => onEachFeature(f as CountryFeature, l)}
          />
        )}
        {showMarkers &&
          markers.map((c) => (
            <Marker
              key={c.id}
              position={[c.latitude, c.longitude]}
              icon={markerIcon}
              title={countryName(c)}
              eventHandlers={{ click: () => onSelect(c) }}
            />
          ))}
        {children}
        <FlyTo target={selected} zoom={flyZoom} />
        <AutoResize />
      </MapContainer>

      {geo.isLoading && (
        <div className="absolute inset-0 z-[500] flex items-center justify-center bg-night-950/40">
          <Spinner label={t('map.loading')} />
        </div>
      )}

      {/* Soft vignette so the map melts into the page */}
      <div className="pointer-events-none absolute inset-0 z-[400] shadow-[inset_0_0_80px_30px_rgba(4,8,20,0.85)]" />
    </div>
  );
}

export function MapLegend({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted ${className}`}>
      <span className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-gold-400 shadow-[0_0_10px_2px_rgba(229,196,130,0.6)]" /> {t('map.legendProfile')}
      </span>
      <span className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-pine-400" /> {t('map.legendStories')}
      </span>
      <span className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-night-500" /> {t('map.legendEmpty')}
      </span>
    </div>
  );
}
