import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Car, Wrench, Settings, ChevronLeft, ChevronRight, LogOut, Home } from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed, setIsAuthenticated, isMobileOpen, setIsMobileOpen, userRole }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('autoTrackUser');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <>
    {/* Mobile Overlay Backdrop */}
    {isMobileOpen && (
      <div 
        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 90, backdropFilter: 'blur(5px)' }} 
        onClick={() => setIsMobileOpen(false)}
      />
    )}

    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-logo" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: isCollapsed && !isMobileOpen ? 'center' : 'flex-start' }}>
        <div className="sidebar-logo-icon" style={{ flexShrink: 0 }}><Car size={24} color="var(--bg-card)" /></div>
        {(!isCollapsed || isMobileOpen) && <span className="text-gradient" style={{ fontWeight: 800, fontSize: '1.25rem' }}>Mangalore Service</span>}
        
        {/* Toggle Button */}
        <button 
          className="btn-icon" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{ position: 'absolute', right: isCollapsed ? '-20px' : '-20px', background: 'var(--bg-card)', border: '1px solid var(--border-neon)', zIndex: 10, padding: '4px', borderRadius: '50%' }}
        >
          {isCollapsed ? <ChevronRight size={16} color="var(--accent-cyan)" /> : <ChevronLeft size={16} color="var(--accent-cyan)" />}
        </button>
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
        <NavLink to="/home" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Home size={20} style={{ flexShrink: 0 }} />
          {!isCollapsed && <span>Home</span>}
        </NavLink>
        {userRole === 'admin' && (
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} style={{ flexShrink: 0 }} />
            {!isCollapsed && <span>Dashboard</span>}
          </NavLink>
        )}
        <NavLink to="/vehicles" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Car size={20} style={{ flexShrink: 0 }} />
          {!isCollapsed && <span>Vehicles</span>}
        </NavLink>
        <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Wrench size={20} style={{ flexShrink: 0 }} />
          {!isCollapsed && <span>Services</span>}
        </NavLink>
      </nav>
      
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink to="/settings" className="nav-link" onClick={() => setIsMobileOpen(false)}>
          <Settings size={20} style={{ flexShrink: 0 }} />
          {(!isCollapsed || isMobileOpen) && <span>Settings</span>}
        </NavLink>
        <div className="nav-link" onClick={handleLogout} style={{ cursor: 'pointer', color: 'var(--danger)' }}>
          <LogOut size={20} style={{ flexShrink: 0 }} />
          {(!isCollapsed || isMobileOpen) && <span>Logout</span>}
        </div>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
