import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { Wrench, Plus, Filter, Search, X, Check, Trash2, CheckSquare, Edit } from 'lucide-react';

const Services = ({ userName, userRole }) => {
  const [services, setServices] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters state
  const [costFilter, setCostFilter] = useState('');
  const [upcomingFilter, setUpcomingFilter] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);

  // Predefined common services
  const predefinedServices = ["oil change", "general service", "brake check", "wheel alignment", "washing", "battery"];

  // 20 Mangalore Branches
  const mangaloreBranches = [
    "pumpwell main branch", "surathkal station", "kankanady auto hub", "kadri motors", "bejai service center",
    "kottara chowki branch", "urwa store garage", "pandeshwar hub", "attavar service point", "hampankatta main center",
    "baikampady industrial service", "derebail auto clinic", "bendoorwell pitstop", "kavoor service hub",
    "deralakatte auto center", "ullal service junction", "milagres service point", "vamanjoor station",
    "yeyyadi auto tech", "kulur bridge point"
  ];

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    vid: '',
    sdt: '',
    stype: '',
    center: mangaloreBranches[0],
    cost: '',
    status: 'completed',
    paymentmode: 'cash',
    paymentid: ''
  });

  useEffect(() => {
    fetchServices();
  }, [costFilter, upcomingFilter]);

  // We need vehicles list to populate the dropdown in the Add Service Modal
  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vehicles');
      setVehicles(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchServices = async () => {
    setLoading(true);
    try {
      let queryStr = '?sort=-sdt';
      
      if (costFilter === '>5000') queryStr += '&costGt=5000';
      if (costFilter === '2000-7000') queryStr += '&costGt=2000&costLt=7000';
      if (upcomingFilter) queryStr += '&upcoming=true';
      
      const res = await axios.get(`http://localhost:5000/api/services${queryStr}`);
      const allServices = res.data.data;
      if (userRole === 'admin') {
        setServices(allServices);
      } else {
        setServices(allServices.filter(s => s.vid?.ownerid?.name === userName || s.vid?.ownerid === userName));
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const openModal = () => {
    // Reset form
    setEditingService(null);
    setSelectedServices([]);
    setFormData({
      vid: vehicles.length > 0 ? vehicles[0]._id : '',
      sdt: new Date().toISOString().slice(0,10),
      stype: '',
      center: mangaloreBranches[0],
      cost: '',
      status: 'completed',
      paymentmode: 'cash',
      paymentid: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (service) => {
    setEditingService(service);
    setSelectedServices([]);
    setFormData({
      vid: service.vid?._id || service.vid,
      sdt: service.sdt || '',
      stype: service.stype || '',
      center: service.center || '',
      cost: service.cost || '',
      status: service.status || 'pending',
      paymentmode: service.paymentmode || 'cash',
      paymentid: service.paymentid || ''
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingService(null);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleComplete = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/services/${id}`, { status: 'completed' });
      fetchServices();
    } catch(err) {
      console.error(err);
      alert('Error updating service status.');
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Delete this service record? This action cannot be undone.')) {
      try {
        await axios.delete(`http://localhost:5000/api/services/${id}`);
        fetchServices();
      } catch(err) {
        console.error(err);
        alert('Error deleting service.');
      }
    }
  };

  const handleCompleteAll = async () => {
    if(window.confirm('Mark ALL pending services as completed?')) {
      try {
        await axios.put(`http://localhost:5000/api/services/status/complete-all`);
        fetchServices();
      } catch(err) {
        console.error(err);
        alert('Error updating all services.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalServiceType = selectedServices.length > 0 ? selectedServices.join(', ') : formData.stype;
    
    if (!formData.vid || !finalServiceType || !formData.cost || !formData.center) {
      alert("Please fill in all required fields and select at least one service type.");
      return;
    }

    try {
      const payload = {
        vid: Number(formData.vid),
        sdt: formData.sdt,
        stype: finalServiceType,
        cost: Number(formData.cost),
        center: formData.center,
        status: formData.status,
        paymentmode: formData.paymentmode,
        paymentid: formData.paymentid
      };

      if (editingService) {
        await axios.put(`http://localhost:5000/api/services/${editingService._id}`, payload);
      } else {
        await axios.post('http://localhost:5000/api/services', payload);
      }
      closeModal();
      fetchServices();
    } catch (err) {
      alert("Error adding service record.");
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in relative container">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Service History</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '1.1rem' }}>Track maintenance records and finalize pending services.</p>
        </div>
        <div className="flex-row gap-3">
          <button className="btn btn-secondary" onClick={handleCompleteAll}>
            <CheckSquare size={18} /> Mark All Completed
          </button>
          <button className="btn btn-primary" onClick={openModal}>
            <Plus size={18} /> Add Service Record
          </button>
        </div>
      </div>

      {/* Filter Options */}
      <div className="glass-panel" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
        <div className="flex-row gap-4" style={{ flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 250px' }}>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={16} /> Filter by Cost
            </label>
            <select 
              className="form-select" 
              value={costFilter}
              onChange={(e) => setCostFilter(e.target.value)}
            >
              <option value="">All Services</option>
              <option value=">5000">Expensive (Greater than ₹5000)</option>
              <option value="2000-7000">Moderate (Between ₹2000 - ₹7000)</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
              <input 
                type="checkbox" 
                checked={upcomingFilter}
                onChange={(e) => setUpcomingFilter(e.target.checked)}
                style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--accent-cyan)' }}
              />
              <span style={{ fontWeight: 600, color: 'var(--text-pure)' }}>Upcoming Only (7 Days)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Services Table */}
      {loading ? (
        <div>Loading services...</div>
      ) : (
        <div className="glass-panel table-container">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Service Date</th>
                <th>Vehicle</th>
                <th>Service Type</th>
                <th>Service Center</th>
                <th>Cost</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map(s => (
                <tr key={s._id} className="hover-lift" style={{ transition: 'all 0.3s ease' }}>
                  <td data-label="Service Date">{format(new Date(s.sdt || '2024-01-01'), 'MMM dd, yyyy')}</td>
                  <td data-label="Vehicle" style={{textTransform: 'capitalize'}}>
                    <div style={{ fontWeight: 700, color: 'var(--text-pure)' }}>{s.vehiclename || s.vid?.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{s.vehicleregno || s.vid?.regno}</div>
                  </td>
                  <td data-label="Service Type">
                    <div className="flex-row gap-2">
                       <div style={{ padding: '0.4rem', background: 'rgba(255,0,127,0.1)', borderRadius: '8px', color: 'var(--accent-magenta)' }}>
                         <Wrench size={16} />
                       </div>
                       <span style={{ fontWeight: 500, textTransform: 'capitalize' }}>{s.stype}</span>
                    </div>
                  </td>
                  <td data-label="Service Center" style={{textTransform: 'capitalize'}}>{s.center}</td>
                  <td data-label="Cost" style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-pure)' }}>
                    ₹{s.cost} 
                    <span style={{ fontSize:'0.75rem', marginLeft:'6px', color:'var(--text-muted)', textTransform:'uppercase' }}>({s.paymentmode})</span>
                  </td>
                  <td data-label="Status">
                     <span className={`badge ${s.status === 'completed' ? 'badge-success' : s.status === 'pending' ? 'badge-warning' : 'badge-danger'}`} style={{textTransform: 'capitalize'}}>
                      {s.status}
                    </span>
                  </td>
                  <td data-label="Actions">
                    <div className="flex-row gap-2" style={{ width: '100%', justifyContent: 'flex-end' }}>
                      {s.status === 'pending' && (
                        <button className="btn-icon success" title="Mark Completed" onClick={() => handleComplete(s._id)} style={{ color: 'var(--success)', border: '1px solid var(--success)' }}>
                          <Check size={16} />
                        </button>
                      )}
                      <button className="btn-icon edit" title="Edit Record" onClick={() => openEditModal(s)}>
                        <Edit size={16} />
                      </button>
                      <button className="btn-icon danger" title="Delete Record" onClick={() => handleDelete(s._id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {services.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center" style={{ padding: '2rem' }}>No service records match your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* React Modal (Industry Standard) */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2 className="modal-title">{editingService ? 'Edit Service Record' : 'Log New Service'}</h2>
              <button className="btn-close" onClick={closeModal}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group mb-3">
                  <label className="form-label">Select Vehicle</label>
                  <select 
                    name="vid" 
                    className="form-select" 
                    value={formData.vid}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="" disabled>-- Choose Vehicle --</option>
                    {vehicles.map(v => (
                      <option key={v._id} value={v._id} style={{textTransform: 'capitalize'}}>{v.name} ({v.regno})</option>
                    ))}
                  </select>
                </div>

                <div className="form-group mb-3">
                  <label className="form-label">Service Date</label>
                  <input 
                    type="date" 
                    name="sdt"
                    className="form-input" 
                    value={formData.sdt}
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group mb-3">
                  <label className="form-label">Service Type(s)</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    {predefinedServices.map(srv => {
                      const isSelected = selectedServices.includes(srv);
                      return (
                        <div 
                          key={srv}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedServices(selectedServices.filter(s => s !== srv));
                            } else {
                              setSelectedServices([...selectedServices, srv]);
                            }
                          }}
                          style={{
                            padding: '0.4rem 0.8rem',
                            borderRadius: '20px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            background: isSelected ? 'rgba(0, 240, 255, 0.2)' : 'rgba(255,255,255,0.05)',
                            color: isSelected ? 'var(--accent-cyan)' : 'var(--text-muted)',
                            border: `1px solid ${isSelected ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                            transition: 'all 0.2s'
                          }}
                        >
                    <span style={{textTransform: 'capitalize'}}>{srv}</span>
                        </div>
                      );
                    })}
                  </div>
                  <input 
                    type="text" 
                    name="stype"
                    className="form-input" 
                    placeholder="...or type custom service" 
                    value={formData.stype}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="form-group mb-3">
                  <label className="form-label">Cost (₹)</label>
                  <input 
                    type="number" 
                    name="cost"
                    className="form-input" 
                    placeholder="2500" 
                    min="0"
                    value={formData.cost}
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group mb-4">
                  <label className="form-label">Service Center Branch</label>
                  <select 
                    name="center" 
                    className="form-select" 
                    value={formData.center}
                    onChange={handleFormChange}
                    required
                  >
                    {mangaloreBranches.map(b => (
                      <option key={b} value={b} style={{textTransform: 'capitalize'}}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group mb-4">
                  <label className="form-label">Payment Mode</label>
                  <select 
                    name="paymentmode" 
                    className="form-select" 
                    value={formData.paymentmode}
                    onChange={handleFormChange}
                  >
                    <option value="cash">Cash</option>
                    <option value="upi">UPI</option>
                    <option value="card">Card</option>
                  </select>
                </div>
              </div>

              {formData.paymentmode !== 'cash' && (
                <div className="form-group mb-4">
                  <label className="form-label">Transaction / Payment ID</label>
                  <input 
                    type="text" 
                    name="paymentid"
                    className="form-input" 
                    placeholder="e.g. TXN123456789" 
                    value={formData.paymentid}
                    onChange={handleFormChange}
                  />
                </div>
              )}

              <div className="grid-2">
                <div className="form-group mb-4">
                  <label className="form-label">Status</label>
                  <select 
                    name="status" 
                    className="form-select" 
                    value={formData.status}
                    onChange={handleFormChange}
                  >
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="flex-row gap-3" style={{ justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingService ? 'Save Changes' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
