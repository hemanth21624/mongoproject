import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Services from './pages/Services';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Settings from './pages/Settings';

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('user');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    // Check Auth Status
    const savedUser = localStorage.getItem('autoTrackUser');
    const savedRole = localStorage.getItem('autoTrackRole');
    if (savedUser) {
      setIsAuthenticated(true);
      setUserName(savedUser);
      if (savedRole) setUserRole(savedRole);
    }

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const isPublicRoute = location.pathname === '/' || location.pathname === '/login';

  return (
    <div className="app-container">
      {/* Dynamic Cursor Aura Glow */}
      <div 
        className="cursor-aura"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`
        }}
      />
      
      {!isPublicRoute && isAuthenticated && (
        <Sidebar 
          isCollapsed={isSidebarCollapsed} 
          setIsCollapsed={setIsSidebarCollapsed} 
          setIsAuthenticated={setIsAuthenticated}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          userRole={userRole}
        />
      )}
      
      <main className={`main-content ${!isPublicRoute && isAuthenticated ? (isSidebarCollapsed ? 'expanded-main' : '') : 'full-main'}`}>
        {/* Mobile Navbar Hamburger */}
        {!isPublicRoute && isAuthenticated && (
          <button className="mobile-toggle" onClick={() => setIsMobileOpen(!isMobileOpen)}>
            ☰ Menu
          </button>
        )}
        <Routes>
          <Route path="/" element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />} />
          <Route path="/login" element={isAuthenticated ? <Navigate to="/home" /> : <Auth setIsAuthenticated={setIsAuthenticated} setUserName={setUserName} setUserRole={setUserRole} />} />
          
          {/* Protected Routes */}
          {isAuthenticated ? (
            <>
              <Route path="/home" element={<Home userName={userName} />} />
              <Route path="/dashboard" element={userRole === 'admin' ? <Dashboard /> : <Navigate to="/home" />} />
              <Route path="/vehicles" element={<Vehicles userName={userName} userRole={userRole} />} />
              <Route path="/services" element={<Services userName={userName} userRole={userRole} />} />
              <Route path="/settings" element={<Settings />} />
            </>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </main>
    </div>
  );
}

export default App;
