import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  GraduationCap,
  X,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/students', label: 'All Students', icon: Users, end: false },
  { to: '/students/add', label: 'Add Student', icon: UserPlus, end: true },
  { to: '/settings', label: 'Settings', icon: Settings, end: true },
];

const Sidebar = ({ isOpen, onClose, apiConnected }) => {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Primary Navigation">
        <div className="sidebar-header">
          <NavLink to="/" className="brand-link" onClick={onClose}>
            <div className="brand-logo">
              <GraduationCap size={21} />
            </div>
            <div className="brand-text">
              <span className="brand-name">EduPulse</span>
              <span className="brand-subtitle">Student Management</span>
            </div>
          </NavLink>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Main Menu</div>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-status-card">
            <span className={`status-dot ${apiConnected ? 'online' : 'offline'}`} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--color-text)' }}>
                {apiConnected ? 'MongoDB Connected' : 'Server Disconnected'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {apiConnected ? 'Express REST API Active' : 'Check backend service'}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
