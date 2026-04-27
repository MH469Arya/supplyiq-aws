import React, { useState, useEffect } from 'react';
import { getSuppliers, getSupplier, getSupplierScore } from '../api';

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

function barColor(val) {
  if (val >= 80) return 'bar-green';
  if (val >= 60) return 'bar-amber';
  return 'bar-red';
}

function scoreColor(risk) {
  if (!risk) return '#10B981';
  const r = risk.toUpperCase();
  if (r === 'STABLE') return '#10B981';
  if (r === 'WATCH')  return '#F59E0B';
  return '#EF4444';
}

// Each signal: ordered list of keys to try from the signals object
const SIGNALS = [
  { keys: ['onTimeDelivery', 'on_time_delivery', 'onTime', 'on_time'], label: 'On Time Delivery' },
  { keys: ['qualityPass', 'quality_pass', 'quality'],                   label: 'Quality Pass' },
  { keys: ['invoiceAccuracy', 'invoice_accuracy', 'invoice'],           label: 'Invoice Accuracy' },
  { keys: ['responseTime', 'response_time', 'response'],                label: 'Response Time' },
  { keys: ['scoreTrend', 'score_trend', 'trend'],                       label: 'Score Trend' },
];

function resolveSignal(signals, keys) {
  if (!signals || typeof signals !== 'object') return null;
  for (const k of keys) {
    if (signals[k] != null) return signals[k];
  }
  return null;
}

export default function SignalBreakdown() {
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    getSuppliers()
      .then(async res => {
        const raw  = res.data?.suppliers ?? res.data ?? [];
        const list = Array.isArray(raw) ? raw : [];

        const enriched = await Promise.all(
          list.map(async s => {
            const id = s.supplierId;
            let name = id, signals = s.signals ?? {};
            let compositeScore = s.compositeScore, riskLevel = s.riskLevel;

            try {
              const [detailRes, scoreRes] = await Promise.all([
                getSupplier(id),
                getSupplierScore(id),
              ]);
              const d = detailRes.data ?? {};
              const sc = scoreRes.data ?? {};
              name          = d.name ?? d.supplierName ?? id;
              compositeScore = sc.compositeScore ?? sc.score ?? compositeScore;
              riskLevel      = sc.riskLevel ?? sc.risk ?? riskLevel;
              signals        = sc.signals ?? signals;
            } catch {
              // use whatever we already have
            }

            return { supplierId: id, name, compositeScore, riskLevel, signals };
          })
        );
        setItems(enriched);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-body" style={{ color: '#9b9b93', fontSize: 13 }}>Loading…</div>;
  if (error)   return <div className="page-body" style={{ color: '#EF4444', fontSize: 13 }}>Error: {error}</div>;

  return (
    <div className="page-body">
      <div className="grid-2-sup">
        {items.map(s => (
          <div className="signal-card" key={s.supplierId}>
            <div className="signal-card-header">
              <div>
                <div className="signal-card-name">{s.name}</div>
                <div style={{ marginTop: 6 }}><RiskChip risk={s.riskLevel} /></div>
              </div>
              <div className="signal-card-score" style={{ color: scoreColor(s.riskLevel) }}>
                {s.compositeScore ?? '—'}
              </div>
            </div>

            {SIGNALS.map(sig => {
              const val     = resolveSignal(s.signals, sig.keys);
              const display = val != null ? val : '—';
              const pct     = val != null ? Math.min(100, Math.max(0, val)) : 0;
              return (
                <div className="signal-row" key={sig.label}>
                  <div className="signal-row-header">
                    <span>{sig.label}</span>
                    <span>{display}</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${barColor(val ?? 0)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
