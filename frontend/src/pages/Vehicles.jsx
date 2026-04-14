import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { Car, Plus, Trash2, Edit, X } from 'lucide-react';

const Vehicles = ({ userName, userRole }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    regno: '',
    type: 'car',
    servicesneeded: ''
  });

  const [selectedServices, setSelectedServices] = useState([]);
  const predefinedServices = ["oil change", "general service", "washing", "brakes", "tires", "battery"];

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vehicles');
      const allVehicles = res.data.data;
      if (userRole === 'admin') {
        setVehicles(allVehicles);
      } else {
        setVehicles(allVehicles.filter(v => v.ownerid?.name === userName || v.ownerid === userName));
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await axios.delete(`http://localhost:5000/api/vehicles/${id}`);
        fetchVehicles();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const openAddModal = () => {
    setEditingVehicle(null);
    setSelectedServices([]);
    setFormData({ name: '', regno: '', type: 'car', servicesneeded: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      name: vehicle.name,
      regno: vehicle.regno,
      type: vehicle.type,
      servicesneeded: vehicle.servicesneeded || ''
    });
    setSelectedServices([]);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingVehicle(null);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.regno) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const finalServicesNeeded = selectedServices.length > 0 ? selectedServices.join(', ') : formData.servicesneeded;
      
      if (editingVehicle) {
        // Edit Mode
        await axios.put(`http://localhost:5000/api/vehicles/${editingVehicle._id}`, {
          name: formData.name,
          regno: formData.regno,
          type: formData.type,
          servicesneeded: finalServicesNeeded
        });
      } else {
        // Add Mode
        await axios.post('http://localhost:5000/api/vehicles', {
          name: formData.name,
          regno: formData.regno,
          type: formData.type,
          servicesneeded: finalServicesNeeded,
          buydt: new Date().toISOString().slice(0, 10),
          ownername: userName
        });
      }
      closeModal();
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.error || "Error saving vehicle. Please check inputs.");
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in relative container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">My Vehicles</h1>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={18} /> Add Vehicle
        </button>
      </div>

      {/* Main Table */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="glass-panel table-container">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Vehicle Name</th>
                <th>Reg Number</th>
                <th>Type</th>
                <th>Services Needed</th>
                <th>Purchase Date</th>
                <th>Owner</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map(v => (
                <tr key={v._id} className="hover-lift" style={{ transition: 'all 0.3s ease' }}>
                  <td data-label="Vehicle Name">
                    <div className="flex-row gap-2">
                       <Car size={16} color="var(--accent-cyan)" />
                       <span style={{ fontWeight: 600 }}>{v.name}</span>
                    </div>
                  </td>
                  <td data-label="Reg Number"><span className="badge badge-primary" style={{textTransform: 'uppercase'}}>{v.regno}</span></td>
                  <td data-label="Type" style={{textTransform: 'capitalize'}}>{v.type}</td>
                  <td data-label="Services Needed" style={{textTransform: 'capitalize'}}>
                    {v.servicesneeded ? (
                      <span className="badge badge-warning" style={{ fontWeight: 500 }}>{v.servicesneeded}</span>
                    ) : (
                      <span className="text-muted" style={{ fontSize: '0.85rem' }}>None</span>
                    )}
                  </td>
                  <td data-label="Purchase Date">{format(new Date(v.buydt || '2024-01-01'), 'MMM dd, yyyy')}</td>
                  <td data-label="Owner">{v.ownerid?.name || 'Admin'}</td>
                  <td data-label="Actions">
                    <div className="flex-row gap-2" style={{ width: '100%', justifyContent: 'flex-end' }}>
                      <button className="btn-icon edit" onClick={() => openEditModal(v)}><Edit size={16} /></button>
                      <button className="btn-icon danger" onClick={() => handleDelete(v._id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {vehicles.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center" style={{ padding: '2rem' }}>No vehicles found. Click 'Add Vehicle' to get started!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* React Modal (Industry Standard) */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
              <button className="btn-close" onClick={closeModal}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label className="form-label">Vehicle Name</label>
                <input 
                  type="text" 
                  name="name"
                  className="form-input" 
                  placeholder="e.g. Range Rover Evoque" 
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Registration Number</label>
                <input 
                  type="text" 
                  name="regno"
                  className="form-input" 
                  placeholder="e.g. MH 12 AB 1234" 
                  value={formData.regno}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group mb-4">
                <label className="form-label">Vehicle Type</label>
                <select 
                  name="type" 
                  className="form-select" 
                  value={formData.type}
                  onChange={handleFormChange}
                >
                  <option value="car">Car</option>
                  <option value="bike">Bike</option>
                  <option value="scooter">Scooter</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group mb-4">
                  <label className="form-label text-gradient">Services Needed (Initial)</label>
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
                            background: isSelected ? 'rgba(255, 0, 127, 0.2)' : 'rgba(255,255,255,0.05)',
                            color: isSelected ? 'var(--accent-magenta)' : 'var(--text-muted)',
                            border: `1px solid ${isSelected ? 'var(--accent-magenta)' : 'var(--border-subtle)'}`,
                            transition: 'all 0.2s'
                          }}
                        >
                          {srv}
                        </div>
                      );
                    })}
                  </div>
                  <input 
                    type="text" 
                    name="servicesneeded"
                    className="form-input" 
                    placeholder="...or describe custom needs" 
                    value={formData.servicesneeded}
                    onChange={handleFormChange}
                  />
              </div>

              <div className="flex-row gap-3" style={{ justifyContent: 'flex-end', marginTop: '2rem' }}>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingVehicle ? 'Save Changes' : 'Create Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vehicles;
