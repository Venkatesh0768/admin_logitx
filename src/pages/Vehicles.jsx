import { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getVehicles, getCompanies, addVehicle, updateVehicle, deleteVehicle } from '../services/firebaseService';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    companyId: '',
    vehicleType: '',
    vehicleSubtype: '',
    registrationNumber: '',
    capacity: '',
    available_wheels: '',
    price_per_kg: '',
    price_per_tonne: '',
  });
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vehiclesData, companiesData] = await Promise.all([
          getVehicles(),
          getCompanies()
        ]);
        setVehicles(vehiclesData);
        setCompanies(companiesData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddVehicle = async () => {
    if (!formData.companyId || !formData.vehicleType || !formData.vehicleSubtype || !formData.registrationNumber || !formData.capacity || !formData.available_wheels || !formData.price_per_kg || !formData.price_per_tonne) {
      alert('All fields are required');
      return;
    }

    try {
      await addVehicle(formData);
      const updatedVehicles = await getVehicles();
      setVehicles(updatedVehicles);
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding vehicle:', error);
    }
  };

  const handleEditVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
    setFormData({
      companyId: vehicle.companyId,
      vehicleType: vehicle.vehicleType,
      vehicleSubtype: vehicle.vehicleSubtype,
      registrationNumber: vehicle.registrationNumber,
      capacity: vehicle.capacity,
      available_wheels: vehicle.available_wheels,
      price_per_kg: vehicle.price_per_kg,
      price_per_tonne: vehicle.price_per_tonne,
    });
    setShowEditModal(true);
  };

  const handleUpdateVehicle = async () => {
    if (!formData.companyId || !formData.vehicleType || !formData.vehicleSubtype || !formData.registrationNumber || !formData.capacity || !formData.available_wheels || !formData.price_per_kg || !formData.price_per_tonne) {
      alert('All fields are required');
      return;
    }

    try {
      await updateVehicle(selectedVehicle.id, formData);
      const updatedVehicles = await getVehicles();
      setVehicles(updatedVehicles);
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating vehicle:', error);
    }
  };

  const handleDeleteVehicle = async (vehicleId) => {
    try {
      await deleteVehicle(vehicleId);
      const updatedVehicles = await getVehicles();
      setVehicles(updatedVehicles);
    } catch (error) {
      console.error('Error deleting vehicle:', error);
    }
  };

  return (
    <div>
      <Navbar title="Vehicles Management" />
      <Container fluid>
        <div className="card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="card-title">All Vehicles</h5>
            <Button variant="primary" onClick={() => setShowAddModal(true)}>Add New Vehicle</Button>
          </div>

          {loading ? (
            <div className="text-center my-5">Loading vehicles...</div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Vehicle Type</th>
                  <th>Subtype</th>
                  <th>Capacity</th>
                  <th>Available Wheels</th>
                  <th>Price per Kg</th>
                  <th>Price per Tonne</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.length > 0 ? (
                  vehicles.map((vehicle) => (
                    <tr key={vehicle.id}>
                      <td>{vehicle.company_name || 'N/A'}</td>
                      <td>{vehicle.vehicle_type || 'N/A'}</td>
                      <td>{vehicle.subtype || 'N/A'}</td>
                      <td>{vehicle.capacity || 'N/A'}</td>
                      <td>{vehicle.available_wheels || 'N/A'}</td>
                      <td>{vehicle.price_per_kg || 'N/A'}</td>
                      <td>{vehicle.price_per_tonne || 'N/A'}</td>
                      <td>
                        <Button variant="outline-primary" size="sm" className="my-2 px-3" onClick={() => handleEditVehicle(vehicle)}>Edit</Button>
                        <Button variant="outline-danger" size="sm" onClick={() => handleDeleteVehicle(vehicle.id)}>Delete</Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="text-center">No vehicles found</td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </div>

        {/* Add Vehicle Modal */}
        <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Add New Vehicle</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Company</Form.Label>
                <Form.Select
                  name="companyId"
                  value={formData.companyId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Company</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name || company.id}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Type</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                  placeholder="e.g., Truck, Trailer"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Subtype</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleSubtype"
                  value={formData.vehicleSubtype}
                  onChange={handleInputChange}
                  placeholder="e.g., Flatbed, Container"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Registration Number</Form.Label>
                <Form.Control
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Capacity</Form.Label>
                <Form.Control
                  type="text"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  placeholder="e.g., 10 tons"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Available Wheels</Form.Label>
                <Form.Control
                  type="text"
                  name="available_wheels"
                  value={formData.available_wheels}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Price per Kg</Form.Label>
                <Form.Control
                  type="text"
                  name="price_per_kg"
                  value={formData.price_per_kg}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Price per Tonne</Form.Label>
                <Form.Control
                  type="text"
                  name="price_per_tonne"
                  value={formData.price_per_tonne}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddVehicle}>
              Add Vehicle
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Edit Vehicle Modal */}
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Vehicle</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Company</Form.Label>
                <Form.Select
                  name="companyId"
                  value={formData.companyId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Company</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name || company.id}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Type</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                  placeholder="e.g., Truck, Trailer"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Subtype</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleSubtype"
                  value={formData.vehicleSubtype}
                  onChange={handleInputChange}
                  placeholder="e.g., Flatbed, Container"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Registration Number</Form.Label>
                <Form.Control
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Capacity</Form.Label>
                <Form.Control
                  type="text"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  placeholder="e.g., 10 tons"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Available Wheels</Form.Label>
                <Form.Control
                  type="text"
                  name="available_wheels"
                  value={formData.available_wheels}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Price per Kg</Form.Label>
                <Form.Control
                  type="text"
                  name="price_per_kg"
                  value={formData.price_per_kg}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Price per Tonne</Form.Label>
                <Form.Control
                  type="text"
                  name="price_per_tonne"
                  value={formData.price_per_tonne}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleUpdateVehicle}>
              Update Vehicle
            </Button>
          </Modal.Footer>
        </Modal>

        <Footer />
      </Container>
    </div>
  );
};

export default Vehicles;