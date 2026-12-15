import { useEffect, useState } from 'react';
import { ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { analytics } from '../../utils/api';

// Validated pair (dataviz validator: all checks pass on white).
const VIEWS = '#3b6db3';
const VISITORS = '#c4682e';
const INK = '#1f1b16';
const MUTED = '#6b6358';
const GRID = '#ece7df';

type Row = { name: string; count: number };
type Data = {
  days: number;
  totals: { views: number; visitors: number };
  series: { date: string; views: number; visitors: number }[];
  topPages: Row[];
  referrers: Row[];
  devices: Row[];
};

const fmt = (n: number) => n.toLocaleString('en-IN');
const shortDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const pageName = (p: string) => (p === '/' ? 'Home' : p === '/books' ? 'Books' : p === '/about' ? 'About' : p);

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <p className="text-xs uppercase tracking-wider" style={{ color: MUTED }}>{label}</p>
      <p className="mt-1 text-3xl font-semibold" style={{ color: INK }}>{value}</p>
      {note && <p className="mt-1 text-xs" style={{ color: MUTED }}>{note}</p>}
    </div>
  );
}

function BarList({ title, rows, empty, label = (s: string) => s }: { title: string; rows: Row[]; empty: string; label?: (s: string) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <div className="rounded-lg border bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold" style={{ color: INK }}>{title}</h3>
      {rows.length === 0 ? <p className="text-sm" style={{ color: MUTED }}>{empty}</p> : (
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.name} title={`${label(r.name)}: ${fmt(r.count)}`}>
              <div className="flex justify-between gap-3 text-sm" style={{ color: INK }}>
                <span className="truncate">{label(r.name)}</span>
                <span className="tabular-nums" style={{ color: MUTED }}>{fmt(r.count)}</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full" style={{ background: GRID }}>
                <div className="h-1.5 rounded-full" style={{ width: `${(r.count / max) * 100}%`, background: VIEWS }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border bg-white px-3 py-2 text-sm shadow-sm">
      <p className="mb-1 font-semibold" style={{ color: INK }}>{shortDate(label)}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="flex items-center gap-2" style={{ color: INK }}>
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: p.color }} />
          {p.dataKey === 'views' ? 'Page views' : 'Visitors'}: <b>{fmt(p.value)}</b>
        </p>
      ))}
    </div>
  );
}

export function VisitorAnalytics() {
  const [days, setDays] = useState<7 | 30 | 90>(30);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    analytics.get(days).then((d) => { if (active) setData(d); }).catch((e) => { if (active) setError(e.message || 'Could not load analytics'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [days]);

  const totals = data?.totals || { views: 0, visitors: 0 };
  const deviceTotal = (data?.devices || []).reduce((a, d) => a + d.count, 0);
  const mobileShare = deviceTotal ? Math.round(((data?.devices.find((d) => d.name === 'Mobile')?.count || 0) / deviceTotal) * 100) : 0;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold" style={{ color: INK }}>Analytics</h1>
          <p className="text-sm" style={{ color: MUTED }}>Visitors to the public website. Cookie-free; no personal data stored.</p>
        </div>
        <div className="inline-flex rounded-md border bg-white p-1" role="group" aria-label="Date range">
          {([7, 30, 90] as const).map((d) => (
            <button key={d} onClick={() => setDays(d)} aria-pressed={days === d}
              className="rounded px-3 py-1.5 text-sm font-medium"
              style={days === d ? { background: INK, color: '#fff' } : { color: INK }}>
              {d} days
            </button>
          ))}
        </div>
      </div>

      {error && <p className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile label="Page views" value={loading ? '…' : fmt(totals.views)} note={`Last ${days} days`} />
        <Tile label="Visitors" value={loading ? '…' : fmt(totals.visitors)} note="Unique per day, summed" />
        <Tile label="Pages per visitor" value={loading || !totals.visitors ? '–' : (totals.views / totals.visitors).toFixed(1)} />
        <Tile label="On mobile" value={loading || !deviceTotal ? '–' : `${mobileShare}%`} note="Share of visitors" />
      </div>

      <div className="rounded-lg border bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold" style={{ color: INK }}>Daily traffic</h3>
          <div className="flex items-center gap-4 text-xs" style={{ color: INK }}>
            <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: VIEWS }} />Page views</span>
            <span className="flex items-center gap-1.5"><span className="inline-block h-0.5 w-3" style={{ background: VISITORS }} />Visitors</span>
            <button className="underline" onClick={() => setShowTable(!showTable)}>{showTable ? 'Show chart' : 'Show table'}</button>
          </div>
        </div>
        {showTable ? (
          <div className="max-h-72 overflow-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ color: MUTED }}><th className="py-1 text-left font-medium">Date</th><th className="py-1 text-right font-medium">Page views</th><th className="py-1 text-right font-medium">Visitors</th></tr></thead>
              <tbody>{[...(data?.series || [])].reverse().map((r) => (
                <tr key={r.date} className="border-t" style={{ color: INK }}><td className="py-1">{shortDate(r.date)}</td><td className="py-1 text-right tabular-nums">{fmt(r.views)}</td><td className="py-1 text-right tabular-nums">{fmt(r.visitors)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <ComposedChart data={data?.series || []} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                <CartesianGrid vertical={false} stroke={GRID} />
                <XAxis dataKey="date" tickFormatter={shortDate} tick={{ fontSize: 11, fill: MUTED }} axisLine={false} tickLine={false} minTickGap={24} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: MUTED }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: MUTED, strokeDasharray: '3 3' }} />
                <Area type="monotone" dataKey="views" stroke={VIEWS} strokeWidth={2} fill={VIEWS} fillOpacity={0.12} activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="visitors" stroke={VISITORS} strokeWidth={2} dot={false} activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
        {!loading && totals.views === 0 && <p className="mt-2 text-sm" style={{ color: MUTED }}>No visits recorded yet. Visits are counted from the live website (not localhost).</p>}
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <BarList title="Top pages" rows={data?.topPages || []} empty="No page views yet." label={pageName} />
        <BarList title="Where visitors come from" rows={data?.referrers || []} empty="No visitors yet." />
        <BarList title="Devices" rows={data?.devices || []} empty="No visitors yet." />
      </div>
    </section>
  );
}
