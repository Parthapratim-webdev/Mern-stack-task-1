import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Menu,
  Search,
  CheckCircle2,
  AlertCircle,
  UserCheck,
} from 'lucide-react';

const Navbar = ({
  title,
  subtitle,
  onOpenSidebar,
  recentStudents = [],
  apiConnected,
}) => {
  const [quickSearch, setQuickSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickSearch.trim();
    if (trimmed) {
      navigate(`/students?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/students');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="navbar-title-group">
          <h1 className="navbar-title">{title}</h1>
          {subtitle && <p className="navbar-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="navbar-right">
        <form className="navbar-search-form" onSubmit={handleQuickSearch}>
          <Search size={15} className="navbar-search-icon" />
          <input
            type="text"
            className="navbar-search-input"
            placeholder="Quick search student..."
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            aria-label="Quick search students"
          />
        </form>

        <div className="dropdown-wrapper" ref={notifRef}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="notification-badge" />
          </button>

          {notifOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <span>Activity & Status</span>
                <span style={{ fontSize: '11.5px', color: 'var(--color-primary)' }}>
                  Live
                </span>
              </div>

              <div className="notification-item">
                {apiConnected ? (
                  <CheckCircle2 size={16} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertCircle size={16} color="var(--color-danger)" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600 }}>
                    {apiConnected ? 'Database Synchronized' : 'Backend Connection Offline'}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
                    {apiConnected
                      ? 'Connected to student_management database.'
                      : 'Start Express API on port 5000 to sync.'}
                  </div>
                </div>
              </div>

              {recentStudents.slice(0, 3).map((student) => (
                <div
                  key={student._id}
                  className="notification-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setNotifOpen(false);
                    navigate(`/students/${student._id}`);
                  }}
                >
                  <UserCheck size={16} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '12.5px', fontWeight: 600 }}>
                      {student.name}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
                      {student.studentId} • {student.department}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dropdown-wrapper" ref={profileRef}>
          <button
            type="button"
            className="user-profile-pill"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
          >
            <div className="user-avatar">AD</div>
            <div className="user-meta">
              <span className="user-name">Academic Admin</span>
              <span className="user-role">Registrar Portal</span>
            </div>
          </button>

          {profileOpen && (
            <div className="dropdown-menu" style={{ width: 230 }}>
              <div className="dropdown-header">
                <span>Administrator</span>
              </div>
              <div style={{ padding: '6px 8px', fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
                <div>Role: Academic Registrar</div>
                <div style={{ marginTop: 4, color: 'var(--color-text-muted)' }}>
                  Portal: MERN Task 1
                </div>
              </div>
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--color-border)' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/settings');
                  }}
                >
                  System Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
