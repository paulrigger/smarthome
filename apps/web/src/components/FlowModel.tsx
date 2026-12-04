import { DEFAULT_THRESHOLDS, HOUSE_HULL, MODEL_NODES, MODEL_VIEW, deviceState, flowDuration, modelAnchor, modelLinks, problemFor, type DeviceState, type EnergySummary, type LiveSnapshot, type ModelNodeKey, type Thresholds } from '@smarthome/shared';
import { useProblems } from '../data';
import { ProblemMark } from './ProblemMark';
import { energyShort as energy, join, num, pct, power, type Fmt } from '../format';
import { Kpi } from '../pages/Kpi';
import { useRef, type ComponentType, type SVGProps } from 'react';
import { nodeValues, press, Value, type NodeId } from './EnergyFlow';
import { Battery, Car, HeatPump, Home, Panel, Pylon, Sun } from './Icons';
import modelRaw from '../assets/haus-sw.svg?raw';
import modelCarRaw from '../assets/haus-sw-auto.svg?raw';

interface Props {
  live: LiveSnapshot | null;
  summary: EnergySummary | null;
  isLive: boolean;
  th?: Thresholds;
  selected: NodeId | null;
  onSelect: (id: NodeId) => void;
  /** Haus antippen → Explosionszeichnung (Bildschirm-Rechteck des Modells) */
  onHouse?: (from: { rect: DOMRect; vb: { w: number; h: number } }) => void;
  /** Knoten fliegen aus dem Bild (Explosion läuft) */
  exit?: boolean;
}

/*
 * Hausmodell (Mockup E, docs/mockups/gen_e.py): Linienmodell haus-sw.svg in der Mitte (Kopie aus docs/model),
 * Knoten außen im Uhrzeigersinn: WP, Speicher, Solarthermie, PV Dach, PV Carport, Akku, Netz, Auto, Haushalt;
 * Bézierkurven Knoten → Ankerpunkt (Kontrollpunkte per Suche kreuzungsfrei gelegt), Ketten WP → Speicher ← Solarthermie.
 * Akku nur am Haus (Laden/Entladen auf einer Linie); Auto-Linie nur bei angestecktem Auto.
 * Geometrie rein in packages/shared/src/flow.ts (MODEL_NODES, modelLinks).
 */
const inner = (raw: string) => raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>[\s\S]*?<\/title>/, '');
const MODEL_INNER = inner(modelRaw);
/** Variante mit dem MG im Carport (vorwärts eingeparkt, nur das Heck sichtbar) – gleiche Ansicht/viewBox wie haus-sw.svg. */
const MODEL_INNER_CAR = inner(modelCarRaw);
const GEO = modelLinks();

/** Detail-Popup wie in den anderen Darstellungen; Speicher → Wärmepumpe (WW/Puffer-Temperaturen). */
const NODE_ID: Record<ModelNodeKey, NodeId> = {
  pvCarport: 'pvCarport', battery: 'battery', pvRoof: 'pvRoof', grid: 'grid', house: 'house', wallbox: 'car', heatpump: 'heatpump', tank: 'heatpump', solar: 'solarThermal',
};
const COLOR: Record<ModelNodeKey, string> = {
  pvCarport: 'var(--c-sun)', battery: 'var(--c-battery)', pvRoof: 'var(--c-sun)', grid: 'var(--c-grid)', house: 'var(--text)',
  wallbox: 'var(--c-car)', heatpump: 'var(--c-heat)', tank: 'var(--c-warmth)', solar: 'var(--c-warmth)',
};
/** Schlüssel für Schwellen aus/Standby/an (standby.ts); Haushalt/Speicher ohne eigene Schwelle. */
const DEV: Partial<Record<ModelNodeKey, string>> = {
  pvCarport: 'pvCarport', battery: 'battery', pvRoof: 'pvRoof', grid: 'grid', wallbox: 'wallbox', heatpump: 'heatpump', solar: 'solarThermal',
};
const HEAT: Partial<Record<ModelNodeKey, boolean>> = { tank: true, solar: true };

type IconC = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

/** Speicher: Zylinder mit Schichtgrenze (wie in der Haus-Grafik), 24er-Raster wie Icons.tsx. */
const TankIcon: IconC = ({ size, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
    <rect x="7" y="2.5" width="10" height="19" rx="5" />
    <path d="M7 12 H17 M9.5 16 Q12 14.5 14.5 16 M9.5 7.5 Q12 6 14.5 7.5" />
  </svg>
);

/** Gleiche runden Symbole wie die Haus-Grafik (EnergyFlow). */
const ICON: Record<ModelNodeKey, IconC> = {
  pvCarport: Panel, pvRoof: Panel, solar: Sun, heatpump: HeatPump, grid: Pylon, house: Home, wallbox: Car, battery: Battery, tank: TankIcon,
};

/** Fluss einer Linie: Richtung (+1 = in Pfadrichtung, −1 = dagegen), Leistung in W, Zustand. */
interface Flow {
  dir: 1 | -1 | 0;
  w: number;
  state: DeviceState | null;
}

interface NodeView {
  label: string;
  value: string;
  value2?: string; // zweite Wertzeile (Zeitraum: Bezug/Einspeisung, Laden/Entladen)
  soc?: number | null; // Ladestand-Ring (Akku, Auto; nur live)
  state: DeviceState | null; // null = stale bzw. ohne Live
  link: Flow; // Knoten ↔ Anker; Pfad läuft Knoten → Modell
  hideLink?: boolean; // Linie ausblenden (Auto nicht angesteckt)
}

const signed = (w: number | null | undefined, neg: boolean) => (w === null || w === undefined ? '–' : `${neg ? '−' : ''}${join(power(w))}`);

/** "a → b Einheit"; bei unterschiedlichen Einheiten beide ausschreiben (754 W → 4,70 kW). */
const arrow = (a: Fmt, b: Fmt) => (a.unit === b.unit || !a.unit ? `${a.value} → ${join(b)}` : `${join(a)} → ${join(b)}`);

/** Live-Werte, Zustände und Flussrichtungen je Knoten. */
function liveView(l: LiveSnapshot | null, th: Thresholds): { nodes: Record<ModelNodeKey, NodeView>; chains: Record<string, Flow> } {
  const p = l?.power;
  const st = (k: ModelNodeKey, w: number | null | undefined) => (DEV[k] ? deviceState(DEV[k]!, w, th) : w === null || w === undefined ? null : Math.abs(w) >= 20 ? 'on' : 'off');
  const f = (dir: 1 | -1, w: number | null | undefined, s: DeviceState | null): Flow => ({ dir: s === 'on' && w ? dir : 0, w: Math.abs(w ?? 0), state: s });
  const bat = p?.battery ?? null, grid = p?.grid ?? null;
  const sBat = st('battery', bat);
  const sHp = st('heatpump', p?.heatpump);
  const sSol = st('solar', p?.solarThermal);
  const soc = l?.battery.soc;
  const carSoc = l?.car.soc;
  const nodes: Record<ModelNodeKey, NodeView> = {
    pvCarport: { label: 'PV Carport', value: join(power(p?.pvCarport)), state: st('pvCarport', p?.pvCarport), link: f(1, p?.pvCarport, st('pvCarport', p?.pvCarport)) },
    // Wert: + laden, − entladen; Linie zum Haus in beide Richtungen (Entladung = zum Haus)
    battery: { label: `Akku${soc != null ? ` · ${Math.round(soc)} %` : ''}`, value: bat === null ? '–' : `${bat < 0 ? '+' : bat > 0 ? '−' : ''}${join(power(bat))}`, state: sBat, link: f((bat ?? 0) >= 0 ? 1 : -1, bat, sBat), soc },
    pvRoof: { label: 'PV Dach', value: join(power(p?.pvRoof)), state: st('pvRoof', p?.pvRoof), link: f(1, p?.pvRoof, st('pvRoof', p?.pvRoof)) },
    grid: { label: 'Netz', value: signed(grid, (grid ?? 0) < 0), state: st('grid', grid), link: f((grid ?? 0) >= 0 ? 1 : -1, grid, st('grid', grid)) },
    house: { label: 'Haushalt', value: join(power(p?.rest)), state: st('house', p?.rest), link: f(-1, p?.rest, st('house', p?.rest)) },
    wallbox: { label: `Auto${carSoc != null ? ` · ${Math.round(carSoc)} %` : ''}`, value: st('wallbox', p?.wallbox) === 'standby' ? 'Standby' : join(power(p?.wallbox)), state: st('wallbox', p?.wallbox), link: f(-1, p?.wallbox, st('wallbox', p?.wallbox)), soc: carSoc, hideLink: l?.car.plugged === false },
    heatpump: { label: 'Wärmepumpe', value: sHp === 'off' ? 'aus' : arrow(power(p?.heatpump), power(l?.heatpump.heatOutput)), state: sHp, link: f(-1, p?.heatpump, sHp) },
    tank: { label: 'Speicher', value: `WW ${num(l?.heatpump.dhwTop, 0)} · P ${num(l?.heatpump.bufferTop, 0, '°C')}`, state: sHp === 'on' || sSol === 'on' ? 'on' : 'standby', link: { dir: 0, w: 0, state: 'standby' } },
    solar: { label: 'Solarthermie', value: `${join(power(p?.solarThermal))}${l?.solarThermal.collectorTemp != null ? ` · ${num(l.solarThermal.collectorTemp, 0, '°C')}` : ''}`, state: sSol, link: f(-1, p?.solarThermal, sSol) }, // Dach → Symbol → Speicher
  };
  const chains: Record<string, Flow> = {
    'solar>tank': f(1, p?.solarThermal, sSol),
    'heatpump>tank': f(1, l?.heatpump.heatOutput, sHp), // Warmwasser-/Heizwasseranschluss
  };
  return { nodes, chains };
}

/** Zeitraum: kWh je Knoten, keine Animation; Linien sichtbar, wenn Energie floss. */
function energyView(s: EnergySummary | null): { nodes: Record<ModelNodeKey, NodeView>; chains: Record<string, Flow> } {
  const e = s?.energy;
  const k = (v: number | undefined): Flow => ({ dir: 0, w: 0, state: v === undefined ? null : v > 0.05 ? 'on' : 'off' });
  const v = (x: number | undefined) => join(energy(x));
  const nodes: Record<ModelNodeKey, NodeView> = {
    pvCarport: { label: 'PV Carport', value: v(e?.pvCarport), state: k(e?.pvCarport).state, link: k(e?.pvCarport) },
    battery: { label: 'Akku', value: e ? `Laden ${join(energy(e.batteryCharge))}` : '–', value2: e ? `Entl. ${join(energy(e.batteryDischarge))}` : undefined, state: k(e ? e.batteryCharge + e.batteryDischarge : undefined).state, link: k(e ? e.batteryCharge + e.batteryDischarge : undefined) },
    pvRoof: { label: 'PV Dach', value: v(e?.pvRoof), state: k(e?.pvRoof).state, link: k(e?.pvRoof) },
    grid: { label: 'Netz', value: e ? `Bezug ${join(energy(e.gridImport))}` : '–', value2: e ? `Einsp. ${join(energy(e.gridExport))}` : undefined, state: k(e ? e.gridImport + e.gridExport : undefined).state, link: k(e ? e.gridImport + e.gridExport : undefined) },
    house: { label: 'Haushalt', value: v(e?.rest), state: k(e?.rest).state, link: k(e?.rest) },
    wallbox: { label: 'Auto', value: v(e?.wallbox), state: k(e?.wallbox).state, link: k(e?.wallbox), hideLink: !!e && k(e.wallbox).state === 'off' },
    heatpump: { label: 'Wärmepumpe', value: e ? arrow(energy(e.heatpump), energy(e.heatpumpHeat)) : '–', state: k(e?.heatpump).state, link: k(e?.heatpump) },
    tank: { label: 'Speicher', value: e ? `Wärme ${join(energy(e.heatpumpHeat + e.solarThermal))}` : '–', state: k(e ? e.heatpumpHeat + e.solarThermal : undefined).state, link: { dir: 0, w: 0, state: 'standby' } },
    solar: { label: 'Solarthermie', value: v(e?.solarThermal), state: k(e?.solarThermal).state, link: k(e?.solarThermal) },
  };
  const chains: Record<string, Flow> = {
    'solar>tank': k(e?.solarThermal),
    'heatpump>tank': k(e?.heatpumpHeat),
  };
  return { nodes, chains };
}

/** Haus-Grafik-Knoten (EnergyFlow.nodeValues) für die gleichen Werte; Haushalt und Speicher eigene Texte. */
const EF_ID: Partial<Record<ModelNodeKey, Parameters<typeof nodeValues>[0]>> = {
  pvRoof: 'pvRoof', pvCarport: 'pvCarport', solar: 'solarThermal', heatpump: 'heatpump', grid: 'grid', battery: 'battery', wallbox: 'car',
};

/** big (→ bigTo) groß, note klein dahinter, lines klein darunter. */
interface NodeText { big?: Fmt; bigTo?: Fmt; note?: string; lines: string[] }

function nodeTexts(k: ModelNodeKey, l: LiveSnapshot | null, s: EnergySummary | null, isLive: boolean): NodeText {
  const e = s?.energy;
  const ef = EF_ID[k];
  if (k === 'heatpump') {
    // Strom → Wärme, in Klammer der COP (live aktuell, Energie im Zeitraum)
    const cop = (c: number | null | undefined) => (c == null ? undefined : `(${num(c, 1)})`);
    const eArrow = arrow(energy(e?.heatpump), energy(e?.heatpumpHeat));
    return isLive
      ? { big: power(l?.power.heatpump), bigTo: power(l?.heatpump.heatOutput), note: cop(l?.heatpump.cop), lines: [`${eArrow}${s?.kpi.cop != null ? ` (${num(s.kpi.cop, 1)})` : ''}`] }
      : { big: energy(e?.heatpump), bigTo: energy(e?.heatpumpHeat), note: cop(s?.kpi.cop), lines: [] };
  }
  if (ef) return nodeValues(ef, l, s, isLive);
  if (k === 'house') return isLive ? { big: power(l?.power.rest == null ? null : Math.max(0, l.power.rest)), lines: [join(energy(e?.rest))] } : { big: energy(e?.rest), lines: [] };
  // Speicher: Temperaturen live im Symbol (TankTemps), im Zeitraum die zugeführte Wärme (WP + Solar)
  return isLive ? { lines: [] } : { big: energy(e ? e.heatpumpHeat + e.solarThermal : null), lines: [] };
}

/** Speicher live: Behälter im Kreis, oben Warmwasser, unten Puffer (°C ohne Einheit, Schichtgrenze in der Mitte). */
function TankTemps({ x, y, top, bottom }: { x: number; y: number; top: number | null | undefined; bottom: number | null | undefined }) {
  const t = (v: number | null | undefined) => (v === null || v === undefined ? '–' : `${Math.round(v)}°`);
  return (
    <g className="mtank">
      <rect x={x - 12} y={y - 16} width={24} height={32} rx={8} className="mtank-shell" />
      <path d={`M${x - 12} ${y} H${x + 12}`} className="mtank-shell" />
      <text x={x + 1} y={y - 4} textAnchor="middle" className="mtank-t hot">{t(top)}</text>
      <text x={x + 1} y={y + 12} textAnchor="middle" className="mtank-t">{t(bottom)}</text>
    </g>
  );
}

/** "1,35 → 5,80 kW (4,3)": Einheit links nur, wenn sie sich unterscheidet; Notiz klein. */
function BigArrow({ t, x, y, anchor }: { t: NodeText; x: number; y: number; anchor: string }) {
  const a = t.big!, b = t.bigTo!;
  return (
    <text x={x} y={y} textAnchor={anchor as 'start'} className="fv fv-big">
      {a.value}
      {a.unit && a.unit !== b.unit && <tspan className="fv-unit" dx="2">{a.unit}</tspan>}
      <tspan className="fv-unit" dx="3">→</tspan>
      <tspan dx="3">{b.value}</tspan>
      {b.unit && <tspan className="fv-unit" dx="2">{b.unit}</tspan>}
      {t.note && <tspan className="fv-unit" dx="4">{t.note}</tspan>}
    </text>
  );
}

const nodeAt = (id: ModelNodeKey) => MODEL_NODES.find((n) => n.id === id)!;

/**
 * Temperaturen im Modell (nur live): Vorlauf an der Kette WP → Speicher (nur bei laufender WP),
 * Kollektortemperatur am Solarthermie-Anker, Außentemperatur im Garten links über dem Akku. Lage relativ zu MODEL_NODES/Ankern.
 */
function HeatLabels({ live, isLive, hpOn }: { live: LiveSnapshot | null; isLive: boolean; hpOn: boolean }) {
  const hp = nodeAt('heatpump'), tank = nodeAt('tank');
  // Vorlauf über dem Scheitel der Kette WP → Speicher (WP oben links, Speicher rechts daneben)
  const vx = (hp.x + tank.x) / 2 - 4, vy = (hp.y + tank.y) / 2 - 18;
  const [sx, sy] = modelAnchor('solar');
  const h = live?.heatpump;
  return (
    <g className="mlabels">
      {isLive && hpOn && h?.flowTemp != null && (
        <>
          <text x={vx} y={vy - 14} textAnchor="middle" className="fl mtiny">VL</text>
          <text x={vx} y={vy} textAnchor="middle" className="fv fv-sm mheat">{num(h.flowTemp, 0, '°C')}</text>
        </>
      )}
      {isLive && live?.solarThermal.collectorTemp != null && (
        <text x={sx + 6} y={sy - 5} className="fv fv-sm mwarm">{num(live.solarThermal.collectorTemp, 0, '°C')}</text>
      )}
    </g>
  );
}

/** Linie + Flusspunkte. */
function Line({ d, heat, flow, isLive }: { d: string; heat: boolean; flow: Flow; isLive: boolean }) {
  const cls = flow.state === 'on' ? 'on' : flow.state === 'standby' ? 'standby' : flow.state === 'off' ? 'off' : 'stale';
  return (
    <g className={`mlink ${heat ? 'heat' : 'elec'} ${cls}`}>
      <path d={d} className="mtrack" />
      {isLive && flow.dir !== 0 && (['mdots halo', 'mdots'] as const).map((c) => (
        <path key={c} d={d} className={`${c}${flow.dir < 0 ? ' rev' : ''}`} style={{ animationDuration: `${flowDuration(flow.w)}s` }} />
      ))}
    </g>
  );
}

/** Mittelpunkt des Hauses (Ziel der Wegflug-Richtung) */
const HOUSE_C = HOUSE_HULL.reduce((a, p) => [a[0] + p[0] / HOUSE_HULL.length, a[1] + p[1] / HOUSE_HULL.length], [0, 0]);
const away = (x: number, y: number) => {
  const dx = x - HOUSE_C[0], dy = y - HOUSE_C[1];
  const d = Math.hypot(dx, dy) || 1;
  return { '--dx': `${(dx / d) * 520}px`, '--dy': `${(dy / d) * 520}px` } as React.CSSProperties;
};

export function FlowModel({ live, summary, isLive, th = DEFAULT_THRESHOLDS, selected, onSelect, onHouse, exit }: Props) {
  const problems = useProblems();
  const modelRef = useRef<SVGSVGElement>(null);
  const view = isLive ? liveView(live, th) : energyView(summary);
  const e = summary?.energy;
  const aria =
    'Hausmodell: ' + MODEL_NODES.map((n) => `${view.nodes[n.id].label} ${view.nodes[n.id].value}`).join(', ');

  return (
    <div className="alt-flow">
      <svg className={`flow model${exit ? ' exit' : ''}`} viewBox={`0 0 ${MODEL_VIEW.w} ${MODEL_VIEW.h}`} role="group" aria-label="Hausmodell mit Energieflüssen">
        <g role="img" aria-label={aria}>
          <svg
            x={MODEL_VIEW.x}
            y={MODEL_VIEW.y}
            width={MODEL_VIEW.vbW * MODEL_VIEW.scale}
            height={MODEL_VIEW.vbH * MODEL_VIEW.scale}
            viewBox={`0 0 ${MODEL_VIEW.vbW} ${MODEL_VIEW.vbH}`}
            className="model-svg"
            ref={modelRef}
            fill="none"
            stroke="currentColor"
            dangerouslySetInnerHTML={{ __html: isLive && live?.car.home === true ? MODEL_INNER_CAR : MODEL_INNER }}
          />
          <g className="mflows">
          {GEO.chains.map((c) => (
            <Line key={`${c.from}>${c.to}`} d={c.d} heat={c.heat} flow={view.chains[`${c.from}>${c.to}`]} isLive={isLive} />
          ))}
          {MODEL_NODES.map((n) => {
            const nv = view.nodes[n.id];
            const g = GEO.links[n.id];
            if (!g || nv.hideLink) return null; // Speicher: keine Linie zum Haus; Auto nicht angesteckt
            return (
              <g key={n.id}>
                <Line d={g.d} heat={!!HEAT[n.id]} flow={nv.link} isLive={isLive} />
                <circle cx={g.anchor[0]} cy={g.anchor[1]} r={2.4} className={`manchor ${HEAT[n.id] ? 'heat' : 'elec'} ${nv.link.state === 'on' ? 'on' : ''}`} />
              </g>
            );
          })}
          </g>
        </g>

        {/* Haus antippen → Explosionszeichnung (Anlagen am Ankerpunkt liegen darüber und bleiben antippbar) */}
        {onHouse && (
          <polygon
            points={HOUSE_HULL.map((p) => p.join(',')).join(' ')}
            className="mhouse"
            aria-label="Haus öffnen – Stockwerke und Räume"
            {...press(() => modelRef.current && onHouse({ rect: modelRef.current.getBoundingClientRect(), vb: { w: MODEL_VIEW.vbW, h: MODEL_VIEW.vbH } }))}
          />
        )}

        {/* Anlagen im Modell antippbar (am Ankerpunkt, 44 px) → gleiches Popup wie der Knoten */}
        {/* PV gesamt oben rechts (frei über dem Modell) und Außentemperatur am Garten – antippbar → Popup wie in der Haus-Grafik */}
        <g className={`pv-sum${selected === 'pv' ? ' sel' : ''}`} aria-label="PV gesamt – Details" {...press(() => onSelect('pv'))}>
          <rect x={282} y={24} width={76} height={70} rx={8} className="hit" />
          <text x={352} y={38} textAnchor="end" className="fl">PV gesamt</text>
          {isLive && <Value f={power(live?.power.pv)} x={352} y={60} anchor="end" big />}
          <text x={352} y={isLive ? 78 : 60} textAnchor="end" className="fv fv-sm">{join(energy(e?.pv))}</text>
        </g>
        {isLive && live?.outdoorTemp != null && (() => {
          const [bx, by] = modelAnchor('battery');
          return (
            <g className={`outdoor${selected === 'outdoor' ? ' sel' : ''}`} aria-label="Außentemperatur – Details" {...press(() => onSelect('outdoor'))}>
              <rect x={bx - 44} y={by - 72} width={86} height={40} rx={8} className="hit" />
              <text x={bx + 38} y={by - 60} textAnchor="end" className="fl mtiny">außen</text>
              <text x={bx + 38} y={by - 46} textAnchor="end" className="fv fv-sm">{num(live.outdoorTemp, 1, '°C')}</text>
            </g>
          );
        })()}

        {MODEL_NODES.map((n) => {
          const g = GEO.links[n.id];
          if (!g) return null;
          const [ax, ay] = g.anchor;
          const id = NODE_ID[n.id];
          return (
            <circle key={`hit-${n.id}`} cx={ax} cy={ay} r={22} className={`mhit${selected === id ? ' sel' : ''}`} aria-label={`${view.nodes[n.id].label} im Modell – Details`} {...press(() => onSelect(id))} />
          );
        })}

        {MODEL_NODES.map((n) => {
          const nv = view.nodes[n.id];
          const id = NODE_ID[n.id];
          const dim = nv.state === 'standby' || nv.state === 'off' ? ` ${nv.state}` : nv.state === null && isLive ? ' stale' : '';
          // Texte wie in der Haus-Grafik: Beschriftung, Leistung groß (live) bzw. kWh, darunter kleine Zeilen (Energie, Bezug/Einsp. …)
          const soc = nv.soc ?? null;
          const ring = soc !== null ? 5 : 0;
          const tv = nodeTexts(n.id, live, summary, isLive);
          if (isLive && nv.state === 'off' && n.id !== 'house') delete tv.big; // Leistung nur, wenn das Gerät läuft (Haushalt immer)
          const blockH = (tv.big ? 20 : 3) + 16 * tv.lines.length;
          const y0 =
            n.label === 'top' ? n.y - n.r - ring - 8 - blockH
            : n.label === 'right' ? n.y + 4 - blockH / 2
            : n.y + n.r + ring + 16;
          const tx = n.label === 'right' ? n.x + n.r + ring + 8 : n.align === 'start' ? n.x - n.r : n.align === 'end' ? n.x + n.r : n.x;
          let ly = y0 + (tv.big ? 20 : 3);
          const Icon = ICON[n.id];
          const circ = 2 * Math.PI * (n.r + 4.5);
          return (
            <g key={n.id} className={`node${selected === id ? ' sel' : ''}${dim}`} style={{ color: COLOR[n.id], ...away(n.x, n.y) }} aria-label={`${nv.label} – Details`} {...press(() => onSelect(id))}>
              <circle cx={n.x} cy={n.y} r={n.r + 10} className="hit" />
              <circle cx={n.x} cy={n.y} r={n.r} className="node-bg" />
              {/* Ladestand als Ring wie in der Haus-Grafik (Akku, Auto) */}
              {soc !== null && (
                <>
                  <circle cx={n.x} cy={n.y} r={n.r + 4.5} className="soc-track" />
                  <circle cx={n.x} cy={n.y} r={n.r + 4.5} className="soc" strokeDasharray={`${(circ * Math.max(0, Math.min(100, soc))) / 100} ${circ}`} transform={`rotate(-90 ${n.x} ${n.y})`} />
                </>
              )}
              {n.id === 'tank' && isLive ? (
                <TankTemps x={n.x} y={n.y} top={live?.heatpump.dhwTop} bottom={live?.heatpump.bufferTop} />
              ) : (
                <Icon x={n.x - 11} y={n.y - 11} size={22} />
              )}
              {problemFor(n.id, problems) && <ProblemMark x={n.x + n.r * 0.75} y={n.y - n.r * 0.75} level={problemFor(n.id, problems)!} />}
              <text x={tx} y={y0} textAnchor={n.align} className="fl">{nv.label}</text>
              {tv.big && (tv.bigTo ? <BigArrow t={tv} x={tx} y={ly} anchor={n.align} /> : <Value f={tv.big} x={tx} y={ly} anchor={n.align} big />)}
              {tv.lines.map((t) => (
                <text key={t} x={tx} y={(ly += 16)} textAnchor={n.align} className="fv fv-sm">{t}</text>
              ))}
            </g>
          );
        })}

        <HeatLabels live={live} isLive={isLive} hpOn={view.nodes.heatpump.state === 'on'} />
      </svg>

      <dl className="kpis kpis-3">
        <Kpi label={isLive ? 'PV heute' : 'PV'} value={energy(e?.pv)} />
        <Kpi label="Verbrauch" value={energy(e?.house)} />
        <Kpi label="Autarkie" value={{ value: pct(summary?.kpi.selfSufficiency), unit: '' }} />
      </dl>
    </div>
  );
}
