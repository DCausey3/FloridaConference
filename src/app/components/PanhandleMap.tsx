'use client';

import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import Link from 'next/link';
import { churches } from '@/data/churches';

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

const GEORGIA = '"Georgia", "Times New Roman", serif';
const CALIBRI = '"Calibri", "Trebuchet MS", "Arial", sans-serif';

// ─── County metadata ──────────────────────────────────────────────────────────
interface CountyMeta {
    name: string;
    seat: string;
    district: string;
    churches: number;
    inConference: boolean;
}

const COUNTY_BASE: Record<string, { name: string; seat: string; inConference: boolean }> = {
    '12033': { name: 'Escambia',   seat: 'Pensacola',       inConference: true  },
    '12113': { name: 'Santa Rosa', seat: 'Milton',           inConference: true  },
    '12091': { name: 'Okaloosa',   seat: 'Crestview',        inConference: true  },
    '12131': { name: 'Walton',     seat: 'DeFuniak Springs', inConference: true  },
    '12059': { name: 'Holmes',     seat: 'Bonifay',          inConference: true  },
    '12133': { name: 'Washington', seat: 'Chipley',          inConference: true  },
    '12063': { name: 'Jackson',    seat: 'Marianna',         inConference: true  },
    '12039': { name: 'Gadsden',    seat: 'Quincy',           inConference: true  },
    '12073': { name: 'Leon',       seat: 'Tallahassee',      inConference: true  },
    '12065': { name: 'Jefferson',  seat: 'Monticello',       inConference: false },
    '12079': { name: 'Madison',    seat: 'Madison',          inConference: true  },
};

// Derived FIPS sets — single source of truth from COUNTY_BASE
const PANHANDLE_FIPS = new Set(Object.keys(COUNTY_BASE));
const CONFERENCE_FIPS = new Set(
    Object.entries(COUNTY_BASE)
        .filter(([, base]) => base.inConference)
        .map(([fips]) => fips)
);

// City → FIPS lookup
const CITY_TO_FIPS: Record<string, string | null> = {
    'Pensacola': '12033', 'Warrington': '12033', 'Cantonment': '12033',
    'Milton': '12113',
    'Crestview': '12091', 'Ft. Walton Beach': '12091',
    'Defuniak Springs': '12131', 'DeFuniak Springs': '12131',
    'Freeport': '12131', 'Paxton': '12131', 'Ponce de Leon': '12131',
    'Bonifay': '12059',
    'Chipley': '12133', 'Vernon': '12133', 'Caryville': '12133', 'Cottondale': '12133',
    'Marianna': '12063', 'Malone': '12063', 'Bascom': '12063',
    'Campbellton': '12063', 'Grand Ridge': '12063', 'Greenwood': '12063',
    'Sneads': '12063',
    'Quincy': '12039', 'Gretna': '12039', 'Greensboro': '12039', 'Havana': '12039',
    'Tallahassee': '12073', 'Crawfordville': '12073',
    'Monticello': '12065', 'Wacissa': '12065',
    'Madison': '12079', 'Greenville': '12079', 'Lamont': '12079',
    'Apalachicola': null, 'Carrabelle': null, 'Port St. Joe': null,
    'Blountstown': null, 'Wewahitchka': null, 'Bristol': null,
    'Mt. Pleasant': null, 'Chattahoochee': null,
    'Perry': null,
    'Springfield': null, 'Lynn Haven': null, 'Panama City': null,
};

const META: Record<string, CountyMeta> = Object.fromEntries(
    Object.entries(COUNTY_BASE).map(([fips, base]) => {
        const countyChurches = churches.filter((c) => CITY_TO_FIPS[c.city] === fips);
        const districtCounts = countyChurches.reduce<Record<string, number>>((acc, c) => {
            acc[c.district] = (acc[c.district] ?? 0) + 1;
            return acc;
        }, {});
        const primaryDistrict = Object.entries(districtCounts)
            .sort((a, b) => b[1] - a[1])[0]?.[0] ?? '';
        return [fips, { ...base, district: primaryDistrict, churches: countyChurches.length }];
    })
);

const CONF_COUNTIES = Object.entries(META).filter(([, m]) => m.inConference);
const TOTAL_CHURCHES = churches.length;
const TOTAL_DISTRICTS = new Set(churches.map(c => c.district)).size;

// ─── Component ────────────────────────────────────────────────────────────────
export default function PanhandleMap() {
    const svgRef    = useRef<SVGSVGElement>(null);
    const panelRef  = useRef<HTMLDivElement>(null);
    const [hovered,  setHovered]  = useState<string | null>(null);
    const [selected, setSelected] = useState<string | null>(null);
    const [ready,    setReady]    = useState(false);

    const activeFips = hovered ?? selected;
    const activeMeta = activeFips ? META[activeFips] : null;

    // Churches that belong to the selected county
    const selectedChurches = selected
        ? churches.filter((c) => CITY_TO_FIPS[c.city] === selected)
        : [];
    const selectedMeta = selected ? META[selected] : null;

    // Scroll panel into view when a county is selected
    useEffect(() => {
        if (selected && panelRef.current) {
            setTimeout(() => {
                panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 50);
        }
    }, [selected]);

    // ── Draw map ──────────────────────────────────────────────────────────────
    useEffect(() => {
        const svg = d3.select(svgRef.current);
        const W = 760, H = 260;
        svg.attr('viewBox', `0 0 ${W} ${H}`);

        d3.json<any>('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json')
            .then((us) => {
                const allFeatures = (topojson.feature(us, us.objects.counties) as any).features as any[];
                const panhandle = allFeatures.filter((f: any) =>
                    PANHANDLE_FIPS.has(f.id.toString().padStart(5, '0'))
                );
                const projection = d3.geoMercator().fitExtent(
                    [[16, 16], [W - 16, H - 16]],
                    { type: 'FeatureCollection', features: panhandle } as any
                );
                const path = d3.geoPath().projection(projection);

                svg.selectAll('*').remove();

                svg.append('rect')
                    .attr('x', 0).attr('y', 0)
                    .attr('width', W).attr('height', H)
                    .attr('fill', C.wave)
                    .attr('opacity', 0.3)
                    .attr('rx', 8);

                const g = svg.append('g').attr('class', 'counties');

                g.selectAll('path')
                    .data(panhandle)
                    .enter()
                    .append('path')
                    .attr('d', path as any)
                    .attr('id', (d: any) => `county-${d.id.toString().padStart(5, '0')}`)
                    .attr('fill', (d: any) => {
                        const fips = d.id.toString().padStart(5, '0');
                        return CONFERENCE_FIPS.has(fips) ? C.inactive : C.adjacent;
                    })
                    .attr('stroke', C.border)
                    .attr('stroke-width', 0.8)
                    .attr('stroke-opacity', 0.35)
                    .style('cursor', (d: any) =>
                        CONFERENCE_FIPS.has(d.id.toString().padStart(5, '0')) ? 'pointer' : 'default'
                    )
                    .style('transition', 'fill 0.18s ease')
                    .on('mouseenter', function (_event: any, d: any) {
                        const fips = d.id.toString().padStart(5, '0');
                        if (!CONFERENCE_FIPS.has(fips)) return;
                        setHovered(fips);
                        d3.select(this)
                            .attr('fill', C.active)
                            .attr('stroke-width', 1.8)
                            .attr('stroke-opacity', 0.8)
                            .style('filter', 'drop-shadow(0 0 6px rgba(255,255,255,0.55))');
                    })
                    .on('mouseleave', function (_event: any, d: any) {
                        setHovered(null);
                        d3.select(this)
                            .attr('fill', (dd: any) => {
                                const f = dd.id.toString().padStart(5, '0');
                                if (!CONFERENCE_FIPS.has(f)) return C.adjacent;
                                return f === selected ? C.active : C.inactive;
                            })
                            .attr('stroke-width', (dd: any) =>
                                dd.id.toString().padStart(5, '0') === selected ? 1.8 : 0.8
                            )
                            .attr('stroke-opacity', (dd: any) =>
                                dd.id.toString().padStart(5, '0') === selected ? 0.8 : 0.35
                            )
                            .style('filter', (dd: any) =>
                                dd.id.toString().padStart(5, '0') === selected
                                    ? 'drop-shadow(0 0 6px rgba(255,255,255,0.55))'
                                    : 'none'
                            );
                    })
                    .on('click', function (_event: any, d: any) {
                        const fips = d.id.toString().padStart(5, '0');
                        if (!CONFERENCE_FIPS.has(fips)) return;
                        setSelected((prev) => {
                            const next = prev === fips ? null : fips;
                            g.selectAll('path')
                                .attr('fill', (dd: any) => {
                                    const f = dd.id.toString().padStart(5, '0');
                                    if (!CONFERENCE_FIPS.has(f)) return C.adjacent;
                                    return f === next ? C.active : C.inactive;
                                })
                                .attr('stroke-width', (dd: any) =>
                                    dd.id.toString().padStart(5, '0') === next ? 1.8 : 0.8
                                )
                                .attr('stroke-opacity', (dd: any) =>
                                    dd.id.toString().padStart(5, '0') === next ? 0.8 : 0.35
                                )
                                .style('filter', (dd: any) =>
                                    dd.id.toString().padStart(5, '0') === next
                                        ? 'drop-shadow(0 0 6px rgba(255,255,255,0.55))'
                                        : 'none'
                                );
                            return next;
                        });
                    });

                // County name labels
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
                    .attr('opacity', (d: any) =>
                        CONFERENCE_FIPS.has(d.id.toString().padStart(5, '0')) ? 0.9 : 0.4
                    )
                    .style('pointer-events', 'none')
                    .style('user-select', 'none')
                    .text((d: any) => META[d.id.toString().padStart(5, '0')]?.name ?? '');

                svg.append('text')
                    .attr('x', W / 2).attr('y', H - 10)
                    .attr('text-anchor', 'middle')
                    .attr('fill', C.cream)
                    .attr('font-size', '8px')
                    .attr('font-family', CALIBRI)
                    .attr('opacity', 0.35)
                    .attr('font-style', 'italic')
                    .text('Gulf of Mexico');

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

    // Sync selected highlight when state changes via county grid
    useEffect(() => {
        const svg = d3.select(svgRef.current);
        svg.selectAll<SVGPathElement, any>('.counties path')
            .attr('fill', (d: any) => {
                const fips = d.id.toString().padStart(5, '0');
                if (!CONFERENCE_FIPS.has(fips)) return C.adjacent;
                return fips === selected ? C.active : C.inactive;
            })
            .attr('stroke-width', (d: any) =>
                d.id.toString().padStart(5, '0') === selected ? 1.8 : 0.8
            )
            .attr('stroke-opacity', (d: any) =>
                d.id.toString().padStart(5, '0') === selected ? 0.8 : 0.35
            )
            .style('filter', (d: any) =>
                d.id.toString().padStart(5, '0') === selected
                    ? 'drop-shadow(0 0 6px rgba(255,255,255,0.55))'
                    : 'none'
            );
    }, [selected]);

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <section style={{ backgroundColor: C.bg }} className="relative">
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
                        Serving AME congregations across {CONF_COUNTIES.length} counties in the Florida Panhandle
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
                                        {!selected && (
                                            <span style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '11px', opacity: 0.5, fontStyle: 'italic' }}>
                                                — click to see churches
                                            </span>
                                        )}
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

                {/* ── County Church Panel ───────────────────────────────────────────── */}
                <div
                    ref={panelRef}
                    style={{
                        maxHeight: selected ? '600px' : '0px',
                        overflow: 'hidden',
                        transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        marginTop: selected ? '16px' : '0',
                    }}
                >
                    {selectedMeta && (
                        <div style={{
                            backgroundColor: 'rgba(14, 42, 85, 0.85)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '14px',
                            padding: '24px',
                            backdropFilter: 'blur(8px)',
                        }}>
                            {/* Panel header */}
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
                                <div>
                                    <h3 style={{ color: C.cream, fontFamily: GEORGIA, fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>
                                        {selectedMeta.name} County Churches
                                    </h3>
                                    <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '12px', opacity: 0.55 }}>
                                        {selectedMeta.district} · {selectedChurches.length} {selectedChurches.length === 1 ? 'congregation' : 'congregations'}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                                    <Link
                                        href={`/churches?district=${encodeURIComponent(selectedMeta.district)}`}
                                        style={{
                                            backgroundColor: C.active,
                                            color: C.dark,
                                            padding: '8px 18px',
                                            borderRadius: '9999px',
                                            fontFamily: CALIBRI,
                                            fontWeight: '600',
                                            fontSize: '12px',
                                            textDecoration: 'none',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '5px',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        View Full Directory →
                                    </Link>
                                    <button
                                        onClick={() => setSelected(null)}
                                        aria-label="Close panel"
                                        style={{
                                            background: 'rgba(255,255,255,0.1)',
                                            border: '1px solid rgba(255,255,255,0.2)',
                                            borderRadius: '9999px',
                                            color: C.cream,
                                            fontFamily: CALIBRI,
                                            fontSize: '12px',
                                            padding: '8px 14px',
                                            cursor: 'pointer',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        ✕ Close
                                    </button>
                                </div>
                            </div>

                            {/* Church list */}
                            {selectedChurches.length > 0 ? (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                                    gap: '10px',
                                }}>
                                    {selectedChurches.map((church) => (
                                        <Link
                                            key={church.id}
                                            href={`/churches/${church.slug}`}
                                            style={{
                                                display: 'block',
                                                backgroundColor: 'rgba(255,255,255,0.06)',
                                                border: '1px solid rgba(255,255,255,0.12)',
                                                borderRadius: '10px',
                                                padding: '12px 14px',
                                                textDecoration: 'none',
                                                transition: 'background 0.15s ease, border-color 0.15s ease',
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)';
                                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
                                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                                            }}
                                        >
                                            <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '13px', fontWeight: '600', marginBottom: '3px', lineHeight: '1.3' }}>
                                                {church.name}
                                            </p>
                                            <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '11px', opacity: 0.5, marginBottom: church.phone ? '4px' : '0' }}>
                                                {church.city}, FL
                                            </p>
                                            {church.phone && (
                                                <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '11px', opacity: 0.45 }}>
                                                    {church.phone}
                                                </p>
                                            )}
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ color: C.cream, fontFamily: CALIBRI, fontSize: '13px', opacity: 0.5, textAlign: 'center', padding: '16px 0' }}>
                                    No church records found for this county.
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Legend */}
                <div className="flex justify-center flex-wrap gap-5 mt-6">
                    {[
                        { color: C.inactive, label: 'Conference Territory' },
                        { color: C.active,   label: 'Selected County'      },
                        { color: C.adjacent, label: 'Adjacent County'      },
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
                                    {meta.churches} {meta.churches === 1 ? 'church' : 'churches'}
                                </p>
                            </button>
                        );
                    })}
                </div>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-8 mt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '24px' }}>
                    {[
                        { value: `${CONF_COUNTIES.length}`, label: 'Counties Served' },
                        { value: `${TOTAL_CHURCHES}`,       label: 'AME Churches'    },
                        { value: `${TOTAL_DISTRICTS}`,      label: 'P.E. Districts'  },
                        { value: '500+',                    label: 'Lay Members'     },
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