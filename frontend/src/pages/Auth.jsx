import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Lock, Mail, User, ShieldCheck, Activity, LineChart } from 'lucide-react';

const Auth = ({ setIsAuthenticated, setUserName, setUserRole }) => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  // Form State
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      if (!email || !password) return alert("Please enter email and password");
      
      const savedEmail = localStorage.getItem('autoTrackEmail');
      const savedPassword = localStorage.getItem('autoTrackPassword');
      const savedUser = localStorage.getItem('autoTrackUser');
      
      if (savedEmail && savedPassword) {
        if (email !== savedEmail || password !== savedPassword) {
          return alert("Incorrect email or password! Please try again.");
        }
      } else {
        // Fallback if no user is registered locally
        if (email !== 'admin@autotrack.com' && password !== 'admin123') {
           return alert("System has no registered user yet. Please sign up or use 'admin@autotrack.com' with 'admin123'.");
        }
      }
      
      const assumedName = savedUser || "Admin";
      const assumedRole = email === 'admin@autotrack.com' ? 'admin' : 'user';
      
      localStorage.setItem('autoTrackUser', assumedName);
      localStorage.setItem('autoTrackRole', assumedRole);
      
      setUserName(assumedName);
      setUserRole(assumedRole);
      setIsAuthenticated(true);
      navigate('/home');
      
    } else {
      if (!username || !email || !password || !confirmPassword) return alert("Please fill all fields");
      if (password !== confirmPassword) return alert("Passwords do not match!");
      
      // Save Registration
      localStorage.setItem('autoTrackUser', username);
      localStorage.setItem('autoTrackEmail', email);
      localStorage.setItem('autoTrackPassword', password);
      localStorage.setItem('autoTrackRole', 'user');

      alert("Account successfully created! Please log in with your new credentials.");
      
      // Switch to strictly force login
      setIsLogin(true);
      setPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: 'var(--bg-darker)' }}>
      
      {/* Left Form Column */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', zIndex: 10 }}>
        <div className="auth-card glass-panel animate-fade-in" style={{ padding: '3.5rem', width: '100%', maxWidth: '480px', background: 'rgba(10, 10, 15, 0.8)' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', background: 'var(--gradient-primary)', padding: '1rem', borderRadius: '16px', marginBottom: '1.5rem', boxShadow: 'var(--shadow-neon)' }}>
              <Car size={36} color="#fff" />
            </div>
            <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.5px' }}>Mangalore Vehicle Service Centres</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
              {isLogin ? 'Sign in to manage your branch network' : 'Sign up for a free premium account.'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group mb-4">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16}/> Username</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. tonystark23" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{ padding: '1.2rem', fontSize: '1.05rem' }}
                />
              </div>
            )}

            <div className="form-group mb-4">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={16}/> Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                placeholder={isLogin ? "admin@autotrack.com" : "you@example.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: '1.2rem', fontSize: '1.05rem' }}
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Lock size={16}/> Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ padding: '1.2rem', fontSize: '1.05rem' }}
              />
            </div>

            {!isLogin && (
              <div className="form-group mb-4">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={16}/> Confirm Password</label>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{ padding: '1.2rem', fontSize: '1.05rem' }}
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.15rem', marginTop: '1.5rem', borderRadius: '8px' }}>
              {isLogin ? 'Secure Login' : 'Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '2.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button 
              style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' }}
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>
      </div>

      {/* Right Decorative Column */}
      <div style={{ flex: 1, display: 'none', '@media(minWidth: 900px)': { display: 'flex' }, background: 'rgba(0,0,0,0.4)', borderLeft: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Animated Orbs */}
        <div style={{ position: 'absolute', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(112, 0, 255, 0.15) 0%, transparent 70%)', top: '-10%', right: '-10%', borderRadius: '50%', animation: 'fadeIn 4s ease-in-out infinite alternate' }} />
        <div style={{ position: 'absolute', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 70%)', bottom: '-5%', left: '10%', borderRadius: '50%', animation: 'slideUpFade 5s ease-in-out infinite alternate' }} />

        {/* Feature Highlights Grid */}
        <div style={{ position: 'relative', zIndex: 2, padding: '4rem', maxWidth: '600px' }}>
           <h2 className="text-gradient" style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '2rem', lineHeight: 1.1 }}>Industry-grade fleet intelligence.</h2>
           
           <div className="grid-2" style={{ gap: '1.5rem' }}>
             <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(20,20,25,0.7)' }}>
                <ShieldCheck size={32} color="var(--accent-cyan)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>Enterprise Security</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Military-grade encryption for your operational data.</p>
             </div>
             
             <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(20,20,25,0.7)' }}>
                <LineChart size={32} color="var(--accent-magenta)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>Predictive Costs</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Advanced MongoDB Aggregation tracks budget drift.</p>
             </div>

             <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(20,20,25,0.7)', gridColumn: 'span 2' }}>
                <Activity size={32} color="var(--accent-purple)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>Real-time Syncing</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Every service logged updates analytics and charts across the entire platform instantaneously without relying on manual refreshes.</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
