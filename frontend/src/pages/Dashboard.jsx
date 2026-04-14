import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Car, Wrench, IndianRupee, Bell, 
  TrendingUp 
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [vehicleCosts, setVehicleCosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const statsRes = await axios.get('http://localhost:5000/api/dashboard/stats');
        const costsRes = await axios.get('http://localhost:5000/api/dashboard/vehicle-costs');
        
        setStats(statsRes.data.data);
        setVehicleCosts(costsRes.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div className="animate-fade-in" style={{ padding: '2rem' }}>Loading Dashboard...</div>;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Dashboard Overview</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '1.1rem' }}>Welcome back! Here's your vehicle fleet status.</p>
        </div>
        <button className="btn btn-primary"><Bell size={18} /> Smart Reminders Active</button>
      </div>

      <div className="grid-3 dashboard-stats animate-stagger" style={{ marginBottom: '3rem' }}>
        <div className="glass-panel stat-card">
          <div className="stat-icon-wrapper" style={{ color: 'var(--accent-cyan)' }}>
            <Car />
          </div>
          <div className="stat-content">
            <h3>Total Vehicles</h3>
            <div className="value">{stats?.totalVehicles || 0}</div>
          </div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-icon-wrapper" style={{ color: 'var(--warning)' }}>
            <Wrench />
          </div>
          <div className="stat-content">
            <h3>Total Services</h3>
            <div className="value">{stats?.totalServices || 0}</div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon-wrapper" style={{ color: 'var(--success)' }}>
            <IndianRupee />
          </div>
          <div className="stat-content">
            <h3>Total Spent (₹)</h3>
            <div className="value">{stats?.totalMoneySpent?.toLocaleString() || 0}</div>
          </div>
        </div>
      </div>

      <div className="grid-2 animate-stagger" style={{ animationDelay: '0.4s' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem' }}>
            <TrendingUp size={24} color="var(--accent-cyan)" />
            Expense per Vehicle
          </h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vehicleCosts} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }} 
                />
                <Bar dataKey="totalCost" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Recent Services</h2>
          {stats?.recentServices?.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {stats.recentServices.map(service => (
                <div key={service._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', border: '1px solid var(--border-subtle)', transition: 'transform 0.3s' }} className="hover:scale-105">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '12px', color: 'var(--accent-cyan)' }}>
                      <Wrench size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-pure)', textTransform: 'capitalize' }}>{service.stype}</h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{service.vid?.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-pure)' }}>₹{service.cost}</div>
                    <span className={`badge ${service.status === 'completed' ? 'badge-success' : 'badge-warning'} mt-2`} style={{textTransform: 'capitalize'}}>
                      {service.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No recent services.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
