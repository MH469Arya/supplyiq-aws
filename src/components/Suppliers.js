import React, { useState, useEffect } from 'react';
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

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Suppliers() {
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

  return (
    <div className="page-body">
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Category</th>
                <th>Country</th>
                <th>Score</th>
                <th>Risk</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map(s => {
                const compositeScore = s.score?.compositeScore;
                const riskLevel      = s.score?.riskLevel;
                const lastUpdated    = s.score?.lastUpdated;
                return (
                  <tr key={s.supplierId}>
                    <td>
                      <div style={{ fontWeight: 600, color: '#0F0F0D', fontSize: 13 }}>{s.name ?? s.supplierId}</div>
                      <div className="supplier-id">{s.supplierId}</div>
                    </td>
                    <td style={{ color: '#6b6b65', fontSize: 13 }}>{s.category ?? '—'}</td>
                    <td style={{ color: '#6b6b65', fontSize: 13 }}>{s.country ?? '—'}</td>
                    <td>
                      <span className={`score-${riskClass(riskLevel)}`} style={{ fontSize: 15 }}>
                        {compositeScore ?? '—'}
                      </span>
                    </td>
                    <td><RiskChip risk={riskLevel} /></td>
                    <td style={{ color: '#9b9b93', fontSize: 12 }}>{formatDate(lastUpdated)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
