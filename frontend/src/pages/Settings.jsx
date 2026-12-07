import React, { useState, useEffect, useCallback } from 'react';
import { Database, Server, SlidersHorizontal, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { API_BASE_URL, studentService, parseApiError } from '../services/api';

const Settings = ({ pageSize, onPageSizeChange, onHealthChange, showToast }) => {
  const [health, setHealth] = useState(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');

  const runHealthCheck = useCallback(
    async (notify = false) => {
      setChecking(true);
      setError('');
      try {
        const data = await studentService.checkHealth();
        setHealth(data);
        onHealthChange?.(Boolean(data.success));
        if (notify) {
          showToast?.('Backend API and MongoDB connection verified.', 'success');
        }
      } catch (err) {
        const parsed = parseApiError(err);
        setError(parsed.message);
        setHealth(null);
        onHealthChange?.(false);
        if (notify) {
          showToast?.(parsed.message, 'error');
        }
      } finally {
        setChecking(false);
      }
    },
    [onHealthChange, showToast]
  );

  useEffect(() => {
    runHealthCheck(false);
  }, [runHealthCheck]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-heading">System Settings</h2>
          <p className="page-description">
            Inspect live API connectivity, MongoDB database health, and dashboard preferences.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <section className="card settings-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="stat-icon-box indigo" style={{ width: 40, height: 40 }}>
                <Server size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>API &amp; Database Connection</h3>
                <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                  Live diagnostics from /api/health
                </p>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => runHealthCheck(true)}
              disabled={checking}
            >
              <RefreshCw size={14} />
              {checking ? 'Testing...' : 'Test Connection'}
            </button>
          </div>

          {health ? (
            <div className="alert alert-success" style={{ marginBottom: 16 }}>
              <div className="alert-content">
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <strong>Connected:</strong> Express server is healthy and MongoDB state is{' '}
                  <strong>{health.database}</strong>.
                </div>
              </div>
            </div>
          ) : (
            <div className="alert alert-danger" style={{ marginBottom: 16 }}>
              <div className="alert-content">
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>{error || 'Checking connection status...'}</div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="detail-item">
              <div className="detail-label">Configured API Base URL</div>
              <div className="detail-value" style={{ fontFamily: 'monospace', fontSize: 13 }}>
                {API_BASE_URL}
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">
                <Database size={13} /> Target MongoDB Namespace
              </div>
              <div className="detail-value" style={{ fontFamily: 'monospace', fontSize: 13 }}>
                student_management.students
              </div>
            </div>
          </div>
        </section>

        <section className="card settings-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div className="stat-icon-box blue" style={{ width: 40, height: 40 }}>
              <SlidersHorizontal size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>Display Preferences</h3>
              <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                Customize how student tables paginate records
              </p>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pageSizeSelect">
              Students Per Page
            </label>
            <select
              id="pageSizeSelect"
              className="form-control"
              value={pageSize}
              onChange={(e) => {
                onPageSizeChange(Number(e.target.value));
                showToast?.(`Table page size updated to ${e.target.value} students.`, 'success');
              }}
            >
              <option value={5}>5 students per page</option>
              <option value={6}>6 students per page (Default)</option>
              <option value={8}>8 students per page</option>
              <option value={10}>10 students per page</option>
              <option value={15}>15 students per page</option>
            </select>
          </div>

          <div
            style={{
              marginTop: 20,
              padding: 14,
              borderRadius: 12,
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              fontSize: 13,
              color: 'var(--color-text-secondary)',
            }}
          >
            All student data, search queries, department filters, and dashboard KPIs are fetched directly from MongoDB via Axios REST calls—never cached in static arrays or localStorage.
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;
