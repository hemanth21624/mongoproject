import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Wrench, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react';

const Home = ({ userName }) => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in container">
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '200%', height: '200%', background: 'radial-gradient(ellipse at center, rgba(0, 240, 255, 0.1) 0%, transparent 60%)', pointerEvents: 'none', zIndex: 0 }}></div>
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>
            Welcome back, {userName}!
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            Your premium vehicle service management system. Track expenses, schedule maintenance, and prolong your fleet's lifespan effortlessly.
          </p>
          <button className="btn btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '1.2rem' }} onClick={() => navigate('/dashboard')}>
            Access Dashboard <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
          </button>
        </div>
      </div>

      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-pure)' }}>Getting Started</h2>
      
      <div className="grid-3">
        {/* Step 1 */}
        <div className="card glass-panel hover-lift">
          <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(0, 240, 255, 0.1)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Car size={28} />
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: 'var(--text-pure)' }}>1. Register Vehicles</h3>
          <p style={{ color: 'var(--text-muted)' }}>Navigate to the Vehicles tab and click 'Add Vehicle'. Log your car or bike's registration details to initialize tracking.</p>
        </div>

        {/* Step 2 */}
        <div className="card glass-panel hover-lift">
          <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(255, 0, 127, 0.1)', color: 'var(--accent-magenta)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Wrench size={28} />
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: 'var(--text-pure)' }}>2. Log Services</h3>
          <p style={{ color: 'var(--text-muted)' }}>Whenever you complete maintenance, enter the service details, cost, and center into the Service History module.</p>
        </div>

        {/* Step 3 */}
        <div className="card glass-panel hover-lift">
          <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(112, 0, 255, 0.1)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <BarChart3 size={28} />
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: 'var(--text-pure)' }}>3. Monitor Expenses</h3>
          <p style={{ color: 'var(--text-muted)' }}>Use the advanced analytic Dashboard to visually inspect historical expenditure data and pinpoint high-cost patterns.</p>
        </div>
      </div>

    </div>
  );
};

export default Home;
