import React, { useState } from 'react';
import { User, Bell, Palette, Shield, Save } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const userName = localStorage.getItem('autoTrackUser') || 'Admin Owner';

  return (
    <div className="animate-fade-in container">
      <div className="page-header">
        <h1 className="page-title text-gradient">Settings</h1>
      </div>

      <div className="grid-3" style={{ gridTemplateColumns: '250px 1fr' }}>
        
        {/* Settings Navigation */}
        <div className="glass-panel" style={{ padding: '1rem', height: 'fit-content' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button 
              className={`btn-icon ${activeTab === 'profile' ? 'active-tab' : ''}`} 
              onClick={() => setActiveTab('profile')}
              style={{ width: '100%', justifyContent: 'flex-start', padding: '1rem', background: activeTab === 'profile' ? 'rgba(0, 240, 255, 0.1)' : 'transparent', color: activeTab === 'profile' ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
            >
              <User size={18} /> My Profile
            </button>
            <button 
              className={`btn-icon ${activeTab === 'notifications' ? 'active-tab' : ''}`} 
              onClick={() => setActiveTab('notifications')}
              style={{ width: '100%', justifyContent: 'flex-start', padding: '1rem', background: activeTab === 'notifications' ? 'rgba(0, 240, 255, 0.1)' : 'transparent', color: activeTab === 'notifications' ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
            >
              <Bell size={18} /> Notifications
            </button>
            <button 
              className={`btn-icon ${activeTab === 'appearance' ? 'active-tab' : ''}`} 
              onClick={() => setActiveTab('appearance')}
              style={{ width: '100%', justifyContent: 'flex-start', padding: '1rem', background: activeTab === 'appearance' ? 'rgba(0, 240, 255, 0.1)' : 'transparent', color: activeTab === 'appearance' ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
            >
              <Palette size={18} /> Appearance
            </button>
            <button 
              className={`btn-icon ${activeTab === 'security' ? 'active-tab' : ''}`} 
              onClick={() => setActiveTab('security')}
              style={{ width: '100%', justifyContent: 'flex-start', padding: '1rem', background: activeTab === 'security' ? 'rgba(0, 240, 255, 0.1)' : 'transparent', color: activeTab === 'security' ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
            >
              <Shield size={18} /> Security
            </button>
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="glass-panel" style={{ padding: '2.5rem' }}>
          
          {activeTab === 'profile' && (
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-pure)' }}>Public Profile</h2>
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, color: 'white' }}>
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <button className="btn btn-secondary" style={{ marginBottom: '1rem' }}>Upload Avatar</button>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Recommended size is 256x256px.</p>
                </div>
              </div>
              
              <div className="grid-2">
                <div className="form-group mb-4">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" defaultValue={userName} />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-input" defaultValue="user@autotrack.com" />
                </div>
              </div>

              <div className="form-group mb-4">
                <label className="form-label">Bio Details</label>
                <textarea className="form-input" rows="4" defaultValue="Managing 4 vehicles in the southern region." style={{ resize: 'none' }}></textarea>
              </div>

              <button className="btn btn-primary"><Save size={18} /> Update Profile</button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-pure)' }}>Notification Preferences</h2>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ fontWeight: 600 }}>Service Reminders</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Get notified 7 days before an upcoming scheduled service.</p>
                </div>
                <input type="checkbox" style={{ width: '1.5rem', height: '1.5rem', accentColor: 'var(--accent-cyan)' }} defaultChecked />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ fontWeight: 600 }}>Expense Threshold Alerts</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Alert me if monthly fleet costs jump roughly by 25%.</p>
                </div>
                <input type="checkbox" style={{ width: '1.5rem', height: '1.5rem', accentColor: 'var(--accent-cyan)' }} defaultChecked />
              </div>

              <button className="btn btn-primary" style={{ marginTop: '1rem' }}><Save size={18} /> Save Preferences</button>
            </div>
          )}

          {activeTab === 'appearance' && (
             <div className="animate-fade-in">
                <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-pure)' }}>Theme Customization</h2>
                <div className="grid-2">
                  <div className="glass-panel" style={{ padding: '1.5rem', border: '2px solid var(--accent-cyan)', textAlign: 'center', cursor: 'pointer' }}>
                    Dark Neon (Active)
                  </div>
                  <div className="glass-panel" style={{ padding: '1.5rem', opacity: 0.5, textAlign: 'center', cursor: 'not-allowed' }}>
                    Light Corporate (Coming Soon)
                  </div>
                </div>
             </div>
          )}
          
          {activeTab === 'security' && (
             <div className="animate-fade-in">
                <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-pure)' }}>Security Settings</h2>
                
                <div className="form-group mb-4">
                  <label className="form-label">Current Password</label>
                  <input type="password" className="form-input" placeholder="••••••••" />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-input" placeholder="••••••••" />
                </div>

                <div 
                  className="glass-panel" 
                  style={{ padding: '1.5rem', background: 'rgba(255,0,0,0.05)', border: '1px solid rgba(255,0,0,0.3)', marginTop: '2rem' }}
                >
                  <h4 style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>Danger Zone</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Permanently delete your account and all associated vehicles and data.</p>
                  <button className="btn btn-danger">Delete Account</button>
                </div>
             </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default Settings;
