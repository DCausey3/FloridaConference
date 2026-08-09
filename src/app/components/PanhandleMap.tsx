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
    '12065': { name: 'Jefferson',  seat: 'Monticello',       inConference: true  },
    '12079': { name: 'Madison',    seat: 'Madison',          inConference: true  },
    '12005': { name: 'Bay',        seat: 'Panama City',      inConference: true  },
    '12037': { name: 'Franklin',   seat: 'Apalachicola',     inConference: true  },
    '12013': { name: 'Calhoun',    seat: 'Blountstown',      inConference: true  },
    '12045': { name: 'Gulf',       seat: 'Port St. Joe',     inConference: true  },
    '12129': { name: 'Wakulla',    seat: 'Crawfordville',    inConference: true  },
    '12077': { name: 'Liberty',    seat: 'Bristol',          inConference: true  },
    '12123': { name: 'Taylor',     seat: 'Perry',            inConference: true  },
};

const PANHANDLE_FIPS   = new Set(Object.keys(COUNTY_BASE));
const CONFERENCE_FIPS  = new Set(
    Object.entries(COUNTY_BASE)
        .filter(([, base]) => base.inConference)
        .map(([fips]) => fips)
);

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
    'Chattahoochee': '12039',
    'Tallahassee': '12073',
    'Monticello': '12065', 'Wacissa': '12065',
    'Madison': '12079', 'Greenville': '12079', 'Lamont': '12079',
    'Panama City': '12005', 'Springfield': '12005', 'Lynn Haven': '12005',
    'Apalachicola': '12037', 'Carrabelle': '12037',
    'Blountstown': '12013',
    'Port St. Joe': '12045', 'Wewahitchka': '12045',
    'Crawfordville': '12129', 'Mt. Pleasant': '12129',
    'Bristol': '12077',
    'Perry': '12123',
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

const CONF_COUNTIES    = Object.entries(META).filter(([, m]) => m.inConference);
const TOTAL_CHURCHES   = churches.length;
const TOTAL_DISTRICTS  = new Set(churches.map(c => c.district)).size;

// ─── Component ────────────────────────────────────────────────────────────────
export default function PanhandleMap() {
    const svgRef  = useRef<SVGSVGElement>(null);
    const [hovered,  setHovered]  = useState<string | null>(null);
    const [selected, setSelected] = useState<string | null>(null);
    const [ready,    setReady]    = useState(false);

    const activeFips = hovered ?? selected;
    const activeMeta = activeFips ? META[activeFips] : null;

    // ── Draw map ──────────────────────────────────────────────────────────────
    useEffect(() => {
        const svg = d3.select(svgRef.current);
        const W = 760, H = 260;
        svg.attr('viewBox', `0 0 ${W} ${H}`);

        d3.json<any>('https://cdn.jsdelivr.net/npm/us-atlas@3/counties-10m.json')
            .then((us) => {
                const allFeatures = (topojson.feature(us, us.objects.counties) as any).features as any[];
                const panhandle   = allFeatures.filter((f: any) =>
                    PANHANDLE_FIPS.has(f.id.toString().padStart(5, '0'))
                );
                const projection  = d3.geoMercator().fitExtent(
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
                        const fips = (d as any).id.toString().padStart(5, '0');
                        d3.select(this)
                            .attr('fill', CONFERENCE_FIPS.has(fips)
                                ? (fips === selected ? C.active : C.inactive)
                                : C.adjacent
                            )
                            .attr('stroke-width', fips === selected ? 1.8 : 0.8)
                            .attr('stroke-opacity', fips === selected ? 0.8 : 0.35)
                            .style('filter', fips === selected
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

    // Sync selected highlight when state changes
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

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-8" style={{ paddingBottom: '8px' }}>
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