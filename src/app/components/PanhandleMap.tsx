'use client';

import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import Link from 'next/link';

// ─── Color palette ────────────────────────────────────────────────────────────
const C = {
    bg:       '#0B214A',
    inactive: '#1E3A5F',
    active:   '#FFFFFF',
    adjacent: '#2C4A6E',
    border:   '#FFFFFF',
    cream:    '#FFFFFF',
    dark:     '#0B214A',
    wave:     '#082055',
};

const GEORGIA   = '"Georgia", "Times New Roman", serif';
const CALIBRI   = '"Calibri", "Trebuchet MS", "Arial", sans-serif';

// ─── Florida Panhandle county FIPS codes (state 12) ──────────────────────────
// These are the 10 conference counties + Jefferson as adjacent context
const PANHANDLE_FIPS = new Set([
    '12033', // Escambia
    '12113', // Santa Rosa
    '12091', // Okaloosa
    '12131', // Walton
    '12059', // Holmes
    '12133', // Washington
    '12063', // Jackson
    '12039', // Gadsden
    '12073', // Leon
    '12065', // Jefferson  (adjacent / context)
    '12079', // Madison
]);

// Counties that are part of the conference (not just context)
const CONFERENCE_FIPS = new Set([
    '12033', '12113', '12091', '12131',
    '12059', '12133', '12063', '12039',
    '12073', '12079',
]);

// ─── County metadata ──────────────────────────────────────────────────────────
interface CountyMeta {
    name: string;
    seat: string;
    district: string;
    churches: number;
    inConference: boolean;
}

const META: Record<string, CountyMeta> = {
    '12033': { name: 'Escambia',    seat: 'Pensacola',        district: 'Pensacola P.E. District',     churches: 8, inConference: true  },
    '12113': { name: 'Santa Rosa',  seat: 'Milton',            district: 'Pensacola P.E. District',     churches: 4, inConference: true  },
    '12091': { name: 'Okaloosa',    seat: 'Crestview',         district: 'West Florida P.E. District',  churches: 3, inConference: true  },
    '12131': { name: 'Walton',      seat: 'DeFuniak Springs',  district: 'West Florida P.E. District',  churches: 2, inConference: true  },
    '12059': { name: 'Holmes',      seat: 'Bonifay',           district: 'West Florida P.E. District',  churches: 2, inConference: true  },
    '12133': { name: 'Washington',  seat: 'Chipley',           district: 'West Florida P.E. District',  churches: 3, inConference: true  },
    '12063': { name: 'Jackson',     seat: 'Marianna',          district: 'Marianna P.E. District',      churches: 5, inConference: true  },
    '12039': { name: 'Gadsden',     seat: 'Quincy',            district: 'Tallahassee P.E. District',   churches: 4, inConference: true  },
    '12073': { name: 'Leon',        seat: 'Tallahassee',       district: 'Tallahassee P.E. District',   churches: 7, inConference: true  },
    '12065': { name: 'Jefferson',   seat: 'Monticello',        district: '',                            churches: 0, inConference: false },
    '12079': { name: 'Madison',     seat: 'Madison',           district: 'Tallahassee P.E. District',   churches: 3, inConference: true  },
};

const CONF_COUNTIES = Object.entries(META).filter(([, m]) => m.inConference);
const TOTAL_CHURCHES = CONF_COUNTIES.reduce((s, [, m]) => s + m.churches, 0);

// ─── Component ────────────────────────────────────────────────────────────────
export default function PanhandleMap() {
    const svgRef = useRef<SVGSVGElement>(null);
    const [hovered,  setHovered]  = useState<string | null>(null);
    const [selected, setSelected] = useState<string | null>(null);
    const [ready,    setReady]    = useState(false);

    const activeFips  = hovered ?? selected;
    const activeMeta  = activeFips ? META[activeFips] : null;

    // ── Draw map ────────────────────────────────────────────────────────────────
    useEffect(() => {
        const svg = d3.select(svgRef.current);
        const W = 760, H = 260;

        svg.attr('viewBox', `0 0 ${W} ${H}`);

        d3.json<any>('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json')
            .then((us) => {
                // All US counties as GeoJSON features
                const allFeatures = (topojson.feature(us, us.objects.counties) as any).features as any[];

                // Filter to panhandle only
                const panhandle = allFeatures.filter((f: any) =>
                    PANHANDLE_FIPS.has(f.id.toString().padStart(5, '0'))
                );

                // Projection fitted tightly to panhandle counties
                const projection = d3.geoMercator().fitExtent(
                    [[16, 16], [W - 16, H - 16]],
                    { type: 'FeatureCollection', features: panhandle } as any
                );
                const path = d3.geoPath().projection(projection);

                // Clear previous render (hot reload safety)
                svg.selectAll('*').remove();

                // ── Background rect ──────────────────────────────────────────────────
                svg.append('rect')
                    .attr('x', 0).attr('y', 0)
                    .attr('width', W).attr('height', H)
                    .attr('fill', C.wave)
                    .attr('opacity', 0.3)
                    .attr('rx', 8);

                // ── County paths ─────────────────────────────────────────────────────
                const g = svg.append('g').attr('class', 'counties');

                g.selectAll('path')
                    .data(panhandle)
                    .enter()
                    .append('path')
                    .attr('d', path as any)
                    .attr('id', (d: any) => `county-${d.id.toString().padStart(5, '0')}`)
                    .attr('fill', (d: any) => {
                        const fips = d.id.toString().padStart(5, '0');
                        if (!CONFERENCE_FIPS.has(fips)) return C.adjacent;
                        return C.inactive;
                    })
                    .attr('stroke', C.border)
                    .attr('stroke-width', 0.8)
                    .attr('stroke-opacity', 0.35)
                    .style('cursor', (d: any) => {
                        const fips = d.id.toString().padStart(5, '0');
                        return CONFERENCE_FIPS.has(fips) ? 'pointer' : 'default';
                    })
                    .style('transition', 'fill 0.18s ease')
                    .on('mouseenter', function (event: any, d: any) {
                        const fips = d.id.toString().padStart(5, '0');
                        if (!CONFERENCE_FIPS.has(fips)) return;
                        setHovered(fips);
                        d3.select(this)
                            .attr('fill', C.active)
                            .attr('stroke-width', 1.8)
                            .attr('stroke-opacity', 0.8)
                            .style('filter', 'drop-shadow(0 0 6px rgba(255,255,255,0.55))');
                    })
                    .on('mouseleave', function (event: any, d: any) {
                        const fips = d.id.toString().padStart(5, '0');
                        setHovered(null);
                        // Only reset if not selected
                        d3.select(this)
                            .attr('fill', (dd: any) => {
                                const f = dd.id.toString().padStart(5, '0');
                                if (!CONFERENCE_FIPS.has(f)) return C.adjacent;
                                if (f === selected) return C.active;
                                return C.inactive;
                            })
                            .attr('stroke-width', (dd: any) => (dd.id.toString().padStart(5, '0') === selected ? 1.8 : 0.8))
                            .attr('stroke-opacity', (dd: any) => (dd.id.toString().padStart(5, '0') === selected ? 0.8 : 0.35))
                            .style('filter', (dd: any) => (dd.id.toString().padStart(5, '0') === selected ? 'drop-shadow(0 0 6px rgba(255,255,255,0.55))' : 'none'));
                    })
                    .on('click', function (event: any, d: any) {
                        const fips = d.id.toString().padStart(5, '0');
                        if (!CONFERENCE_FIPS.has(fips)) return;
                        setSelected((prev) => {
                            const next = prev === fips ? null : fips;
                            // Update all county fills immediately
                            g.selectAll('path').attr('fill', (dd: any) => {
                                const f = dd.id.toString().padStart(5, '0');
                                if (!CONFERENCE_FIPS.has(f)) return C.adjacent;
                                if (f === next) return C.active;
                                return C.inactive;
                            })
                                .attr('stroke-width', (dd: any) => (dd.id.toString().padStart(5, '0') === next ? 1.8 : 0.8))
                                .attr('stroke-opacity', (dd: any) => (dd.id.toString().padStart(5, '0') === next ? 0.8 : 0.35))
                                .style('filter', (dd: any) => (dd.id.toString().padStart(5, '0') === next ? 'drop-shadow(0 0 6px rgba(255,255,255,0.55))' : 'none'));
                            return next;
                        });
                    });

                // ── County name labels ───────────────────────────────────────────────
                g.selectAll('text')
                    .data(panhandle)
                    .enter()
                    .append('text')
                    .attr('transform', (d: any) => {
                        const c = path.centroid(d);
                        return `translate(${c[0]},${c[1]})`;
                    })
                    .attr('text-anchor', 'middle')
                    .attr('dominant-baseline', 'middle')
                    .attr('fill', C.cream)
                    .attr('font-size', '8px')
                    .attr('font-family', CALIBRI)
                    .attr('opacity', (d: any) => {
                        const fips = d.id.toString().padStart(5, '0');
                        return CONFERENCE_FIPS.has(fips) ? 0.9 : 0.4;
                    })
                    .style('pointer-events', 'none')
                    .style('user-select', 'none')
                    .text((d: any) => {
                        const fips = d.id.toString().padStart(5, '0');
                        return META[fips]?.name ?? '';
                    });

                // ── Gulf of Mexico label ─────────────────────────────────────────────
                svg.append('text')
                    .attr('x', W / 2).attr('y', H - 10)
                    .attr('text-anchor', 'middle')
                    .attr('fill', C.cream)
                    .attr('font-size', '8px')
                    .attr('font-family', CALIBRI)
                    .attr('opacity', 0.35)
                    .attr('font-style', 'italic')
                    .text('Gulf of Mexico');

                // ── AL / GA border label ─────────────────────────────────────────────
                svg.append('text')
                    .attr('x', W / 2).attr('y', 10)
                    .attr('text-anchor', 'middle')
                    .attr('fill', C.cream)
                    .attr('font-size', '6.5px')
                    .attr('font-family', CALIBRI)
                    .attr('opacity', 0.28)
                    .attr('letter-spacing', '1.8')
                    .text('← ALABAMA  ·  GEORGIA →');

                setReady(true);
            })
            .catch((err) => console.error('Failed to load US Atlas TopoJSON:', err));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Sync selected highlight when state changes externally (county grid) ─────
    useEffect(() => {
        const svg = d3.select(svgRef.current);
        svg.selectAll<SVGPathElement, any>('.counties path')
            .attr('fill', (d: any) => {
                const fips = d.id.toString().padStart(5, '0');
                if (!CONFERENCE_FIPS.has(fips)) return C.adjacent;
                if (fips === selected) return C.active;
                return C.inactive;
            })
            .attr('stroke-width', (d: any) => (d.id.toString().padStart(5, '0') === selected ? 1.8 : 0.8))
            .attr('stroke-opacity', (d: any) => (d.id.toString().padStart(5, '0') === selected ? 0.8 : 0.35))
            .style('filter', (d: any) =>
                d.id.toString().padStart(5, '0') === selected
                    ? 'drop-shadow(0 0 6px rgba(255,255,255,0.55))'
                    : 'none'
            );
    }, [selected]);

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <section style={{ backgroundColor: C.bg }} className="relative">
            {/* Gold top border */}
            <div style={{ height: '4px', backgroundColor: C.active }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">

                {/* Header */}
                <div className="text-center mb-10">
                    <p style={{ color: C.active, fontFamily: CALIBRI, fontSize: '13px', letterSpacing: '3.5px', textTransform: 'uppercase', marginBottom: '10px' }}>
                        11th Episcopal District
                    </p>
                    <h2 style={{ color: C.cream, fontFamily: GEORGIA, fontWeight: 'bold', fontSize: 'clamp(22px, 3.2vw, 30px)', marginBottom: '10px' }}>
                        Florida Conference Coverage
                    </h2>
                    <p style={{ color: C.cream, opacity: 0.7, fontFamily: CALIBRI, fontSize: '15px' }}>
                        Serving AME congregations across 10 counties in the Florida Panhandle
                    </p>
                </div>

                {/* Map */}
                <div className="mx-auto" style={{ maxWidth: '760px' }}>
                    {!ready && (
                        <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.4 }}>
                            <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '13px' }}>Loading map…</p>
                        </div>
                    )}
                    <svg
                        ref={svgRef}
                        style={{ width: '100%', display: ready ? 'block' : 'none', overflow: 'visible' }}
                        aria-label="Interactive map of Florida Conference counties in the Florida Panhandle"
                    />

                    {/* Info bar */}
                    <div style={{
                        backgroundColor: 'rgba(30,58,95,0.35)',
                        border: '1px solid rgba(255,255,255,0.25)',
                        borderRadius: '10px',
                        padding: '13px 20px',
                        marginTop: '10px',
                        minHeight: '52px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '14px',
                        flexWrap: 'wrap',
                    }}>
                        {activeMeta ? (
                            <>
                <span style={{ color: C.active, fontFamily: GEORGIA, fontSize: '15px', fontWeight: 'bold' }}>
                  {activeMeta.name} County
                </span>
                                <span style={{ color: C.cream, opacity: 0.35, fontSize: '12px' }}>|</span>
                                <span style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '13px', opacity: 0.82 }}>
                  {activeMeta.district || 'Adjacent County'}
                </span>
                                {activeMeta.inConference && (
                                    <>
                                        <span style={{ color: C.cream, opacity: 0.35, fontSize: '12px' }}>|</span>
                                        <span style={{ color: C.active, fontFamily: CALIBRI, fontSize: '13px' }}>
                      {activeMeta.churches} AME {activeMeta.churches === 1 ? 'church' : 'churches'}
                    </span>
                                        <span style={{ color: C.cream, opacity: 0.35, fontSize: '12px' }}>|</span>
                                        <span style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '12px', opacity: 0.65 }}>
                      County seat: {activeMeta.seat}
                    </span>
                                    </>
                                )}
                            </>
                        ) : (
                            <p style={{ color: C.cream, opacity: 0.4, fontFamily: CALIBRI, fontSize: '13px' }}>
                                Hover or tap a county to view details
                            </p>
                        )}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex justify-center flex-wrap gap-5 mt-6">
                    {[
                        { color: C.inactive, label: 'Conference Territory' },
                        { color: C.active,   label: 'Selected County'      },
                        { color: C.adjacent, label: 'Adjacent County'       },
                    ].map((item) => (
                        <div key={item.label} className="flex items-center gap-2">
                            <div style={{ width: '13px', height: '13px', borderRadius: '3px', backgroundColor: item.color, border: '1px solid rgba(250,246,240,0.25)' }} />
                            <span style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '12px', opacity: 0.82 }}>{item.label}</span>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div style={{ height: '1px', backgroundColor: C.active, opacity: 0.35, margin: '28px 0' }} />

                {/* County grid */}
                <h3 className="text-center mb-5" style={{ color: C.cream, fontFamily: GEORGIA, fontSize: '16px', fontWeight: 'bold', letterSpacing: '0.4px' }}>
                    Counties We Serve
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {CONF_COUNTIES.map(([fips, meta]) => {
                        const lit = selected === fips || hovered === fips;
                        return (
                            <button
                                key={fips}
                                onClick={() => setSelected((prev) => (prev === fips ? null : fips))}
                                onMouseEnter={() => setHovered(fips)}
                                onMouseLeave={() => setHovered(null)}
                                style={{
                                    backgroundColor: lit ? C.active : 'rgba(30,58,95,0.35)',
                                    border: `1px solid ${lit ? C.active : 'rgba(255,255,255,0.25)'}`,
                                    borderRadius: '10px',
                                    padding: '12px 10px',
                                    cursor: 'pointer',
                                    transition: 'all 0.18s ease',
                                    textAlign: 'center',
                                    outline: 'none',
                                }}
                            >
                                <p style={{ color: lit ? C.dark : C.cream, fontFamily: CALIBRI, fontSize: '13px', fontWeight: '600', marginBottom: '3px' }}>
                                    {meta.name}
                                </p>
                                <p style={{ color: lit ? C.dark : 'rgba(255,255,255,0.7)', fontFamily: CALIBRI, fontSize: '11px' }}>
                                    {meta.churches} churches
                                </p>
                            </button>
                        );
                    })}
                </div>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-8 mt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '24px' }}>
                    {[
                        { value: `${CONF_COUNTIES.length}`, label: 'Counties Served' },
                        { value: `${TOTAL_CHURCHES}+`,      label: 'AME Churches'    },
                        { value: '3',                        label: 'P.E. Districts'  },
                        { value: '500+',                     label: 'Lay Members'     },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p style={{ color: C.active, fontFamily: GEORGIA, fontSize: '26px', fontWeight: 'bold', lineHeight: '1' }}>
                                {stat.value}
                            </p>
                            <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '12px', opacity: 0.7, marginTop: '4px', letterSpacing: '0.5px' }}>
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <Link
                        href="/churches"
                        style={{ backgroundColor: C.active, color: C.dark, padding: '12px 32px', borderRadius: '9999px', fontFamily: CALIBRI, fontWeight: '600', fontSize: '14px', textDecoration: 'none', display: 'inline-block' }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    >
                        View Our Churches
                    </Link>
                    <Link
                        href="/churches"
                        style={{ backgroundColor: 'transparent', color: C.cream, border: '1.5px solid rgba(250,246,240,0.4)', padding: '12px 32px', borderRadius: '9999px', fontFamily: CALIBRI, fontWeight: '600', fontSize: '14px', textDecoration: 'none', display: 'inline-block' }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.active; e.currentTarget.style.color = C.active; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(250,246,240,0.4)'; e.currentTarget.style.color = C.cream; }}
                    >
                        Find a Local AME Church
                    </Link>
                </div>

            </div>
        </section>
    );
}