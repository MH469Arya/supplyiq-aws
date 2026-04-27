import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { getSuppliers } from '../api';

function riskClass(risk) {
  if (!risk) return 'stable';
  const r = risk.toUpperCase();
  if (r === 'STABLE') return 'stable';
  if (r === 'WATCH')  return 'watch';
  return 'risk';
}

function RiskChip({ risk }) {
  const r = (risk || '').toUpperCase();
  const label = r === 'AT_RISK' ? 'AT RISK' : r;
  return <span className={`chip chip-${riskClass(risk)}`}>{label}</span>;
}

function computeMetrics(suppliers) {
  if (!suppliers.length) return [];
  const scored = suppliers.filter(s => s.score != null);
  const avg    = scored.length
    ? Math.round(scored.reduce((acc, s) => acc + s.score.compositeScore, 0) / scored.length)
    : '—';
  const atRisk = scored.filter(s => (s.score.riskLevel || '').toUpperCase() === 'AT_RISK').length;
  const stable = scored.filter(s => (s.score.riskLevel || '').toUpperCase() === 'STABLE').length;
  const watch  = scored.filter(s => (s.score.riskLevel || '').toUpperCase() === 'WATCH').length;
  return [
    { label: 'Avg Score', value: avg,    deltaClass: 'delta-up',   delta: 'Live average' },
    { label: 'At Risk',   value: atRisk, deltaClass: 'delta-down', delta: `${atRisk} supplier${atRisk !== 1 ? 's' : ''}` },
    { label: 'Stable',    value: stable, deltaClass: 'delta-up',   delta: `${stable} supplier${stable !== 1 ? 's' : ''}` },
    { label: 'Watch',     value: watch,  deltaClass: 'delta-warn',  delta: `${watch} supplier${watch !== 1 ? 's' : ''}` },
  ];
}

export default function Dashboard() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => {
    getSuppliers()
      .then(res => {
        const raw = res.data?.suppliers ?? res.data ?? [];
        setSuppliers(Array.isArray(raw) ? raw : []);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-body" style={{ color: '#9b9b93', fontSize: 13 }}>Loading…</div>;
  if (error)   return <div className="page-body" style={{ color: '#EF4444', fontSize: 13 }}>Error: {error}</div>;

  const metrics   = computeMetrics(suppliers);
  const chartData = suppliers.map(s => ({
    name:  (s.name || s.supplierId || '').split(' ')[0],
    score: s.score?.compositeScore ?? 0,
  }));

  return (
    <div className="page-body">
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {metrics.map(m => (
          <div className="metric-card" key={m.label}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            <div className={`metric-delta ${m.deltaClass}`}>{m.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="chart-card">
          <h3>Supplier Score Overview</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartData} margin={{ top: 4, right: 16, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0efe9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9b9b93' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9b9b93' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '0.5px solid #e8e7e2', fontSize: 12 }}
                cursor={{ stroke: '#e8e7e2' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#185FA5"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#185FA5', strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Supplier Scores</h3>
          {suppliers.map(s => {
            const compositeScore = s.score?.compositeScore;
            const riskLevel      = s.score?.riskLevel;
            return (
              <div className="supplier-row" key={s.supplierId}>
                <div>
                  <div className="supplier-name">{s.name ?? s.supplierId}</div>
                  <div className="supplier-cat">{s.category ?? '—'}</div>
                </div>
                <div className="supplier-score-col">
                  <span className={`score-${riskClass(riskLevel)}`} style={{ fontSize: 16 }}>
                    {compositeScore ?? '—'}
                  </span>
                  <RiskChip risk={riskLevel} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
