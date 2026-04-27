import React, { useState } from 'react';
import axios from 'axios';
import { suppliers } from '../data';

const EVENT_TYPES = ['DELIVERY', 'INVOICE', 'QUALITY_REPORT', 'COMMUNICATION'];

const defaultPayloads = {
  DELIVERY: {
    event: 'DELIVERY',
    status: 'on_time',
    quantity: 500,
    unit: 'units',
    timestamp: new Date().toISOString(),
  },
  INVOICE: {
    event: 'INVOICE',
    amount: 12400.00,
    currency: 'USD',
    accuracy: true,
    timestamp: new Date().toISOString(),
  },
  QUALITY_REPORT: {
    event: 'QUALITY_REPORT',
    pass_rate: 0.97,
    defects: 3,
    batch_id: 'BATCH-2026-04',
    timestamp: new Date().toISOString(),
  },
  COMMUNICATION: {
    event: 'COMMUNICATION',
    response_time_hours: 2.5,
    channel: 'email',
    resolved: true,
    timestamp: new Date().toISOString(),
  },
};

export default function SendEvent() {
  const [supplier, setSupplier] = useState(suppliers[0].id);
  const [eventType, setEventType] = useState('DELIVERY');
  const [payload, setPayload] = useState(JSON.stringify(defaultPayloads['DELIVERY'], null, 2));
  const [response, setResponse] = useState(null); // null | { ok, data }
  const [loading, setLoading] = useState(false);

  function handleEventType(type) {
    setEventType(type);
    setPayload(JSON.stringify(defaultPayloads[type], null, 2));
    setResponse(null);
  }

  async function handleSend() {
    setLoading(true);
    setResponse(null);
    try {
      let parsed;
      try { parsed = JSON.parse(payload); } catch {
        setResponse({ ok: false, data: { error: 'Invalid JSON payload' } });
        setLoading(false);
        return;
      }
      const res = await axios.post('/api/events', { supplierId: supplier, ...parsed });
      setResponse({ ok: true, data: res.data });
    } catch (err) {
      const errData = err.response?.data || { error: err.message };
      setResponse({ ok: false, data: errData });
    }
    setLoading(false);
  }

  return (
    <div className="page-body">
      <div className="send-event-grid">
        {/* Left: form */}
        <div className="card">
          <div className="form-group">
            <label className="form-label">Supplier</label>
            <select
              className="form-select"
              value={supplier}
              onChange={e => setSupplier(e.target.value)}
            >
              {suppliers.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Event Type</label>
            <div className="toggle-group">
              {EVENT_TYPES.map(t => (
                <button
                  key={t}
                  className={`toggle-btn ${eventType === t ? 'active' : ''}`}
                  onClick={() => handleEventType(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Payload</label>
            <textarea
              className="json-textarea"
              value={payload}
              onChange={e => setPayload(e.target.value)}
              spellCheck={false}
            />
          </div>

          <button className="send-btn" onClick={handleSend} disabled={loading}>
            {loading ? 'Sending…' : 'Send Event →'}
          </button>
        </div>

        {/* Right: response */}
        <div className="card">
          <div className="form-label" style={{ marginBottom: 16 }}>Response</div>
          {!response && (
            <div className="response-placeholder">
              Response will appear here after sending an event.
            </div>
          )}
          {response && response.ok && (
            <>
              <div className="response-success">✓ Event sent successfully</div>
              <pre className="response-json">{JSON.stringify(response.data, null, 2)}</pre>
            </>
          )}
          {response && !response.ok && (
            <>
              <div className="response-error">✕ {response.data?.error || 'Request failed'}</div>
              <pre className="response-json">{JSON.stringify(response.data, null, 2)}</pre>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
