import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from "recharts";

const METRICS = [
  { key: "sw_direct_view",    name: "Direct View",    color: "#facc15" },
  { key: "sw_indirect_view",  name: "Indirect View",  color: "#34d399" },
  { key: "sw_hand_writing",   name: "Hand Writing",   color: "#60a5fa" },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-[#142338]/95 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 text-sm shadow-xl shadow-black/40">
      <p className="text-white/60 mb-2.5 font-semibold text-[11px] uppercase tracking-wider border-b border-white/10 pb-2">{label}</p>
      <div className="space-y-1.5">
        {payload.map(p => (
          <div key={p.dataKey} className="flex items-center justify-between gap-6">
            <span className="flex items-center gap-2 text-white/80 font-medium">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
              {p.name}
            </span>
            <span className="font-bold text-white" style={{ color: p.color }}>{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SwProgressChart({ reports, title }) {
  // Absent days carry no speed-writing scores — charting them as 0 would
  // wrongly drag the lines down, so only present sessions are plotted.
  const sorted = reports
    .filter(r => r.attendance !== "absent")
    .sort((a, b) => (a.report_date > b.report_date ? 1 : -1));

  const data = sorted.map(r => ({
    date: r.report_date,
    sw_direct_view:   Number(r.sw_direct_view)   || 0,
    sw_indirect_view: Number(r.sw_indirect_view) || 0,
    sw_hand_writing:  Number(r.sw_hand_writing ?? r.sw_right_hand_writing) || 0,
  }));

  if (data.length === 0) {
    return (
      <div className="px-6 py-16 text-center">
        <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
          <svg className="w-5 h-5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <p className="text-white/40 text-sm font-medium">No progress data available yet.</p>
        <p className="text-white/20 text-xs mt-1">Attend classes to see your speed writing scores here.</p>
      </div>
    );
  }

  return (
    <div className="px-5 py-6">
      <h3 className="font-bold text-white mb-6 tracking-wide flex items-center gap-2.5 text-base">
        <div className="h-6 w-6 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        {title || "Progress Chart"}
      </h3>
      <div className="pr-4">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#facc15" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorIndirect" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorHand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 600 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 2 }}
              tickMargin={12}
              tickFormatter={d => {
                try { return new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" }); }
                catch { return d; }
              }}
            />
            <YAxis
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 600 }}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              domain={[0, "auto"]}
              tickMargin={12}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 20, fontWeight: 600 }}
              iconType="circle"
              iconSize={6}
              formatter={(value) => <span style={{ color: "rgba(255,255,255,0.6)", paddingLeft: "4px", marginRight: "16px" }}>{value}</span>}
            />
            {METRICS.map(m => (
              <Line
                key={m.key}
                type="monotone"
                dataKey={m.key}
                name={m.name}
                stroke={m.color}
                strokeWidth={3}
                dot={{ r: 4, fill: "#0f1c2e", stroke: m.color, strokeWidth: 2 }}
                activeDot={{ r: 6, fill: m.color, stroke: "#0f1c2e", strokeWidth: 2 }}
                animationDuration={1500}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
