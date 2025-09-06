import { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getDrivers, updateDriver, deleteDriver, addDriver } from '../services/firebaseService';

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    mobileNumber: '',
    vehicleNumber: '',
  });

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const driversData = await getDrivers();
        setDrivers(driversData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching drivers:', error);
        setLoading(false);
      }
    };

    fetchDrivers();
  }, []);

  const handleAddClick = () => {
    setFormData({
      firstName: '',
      lastName: '',
      mobileNumber: '',
      vehicleNumber: '',
    });
    setShowAddModal(true);
  };

  const handleEditClick = (driver) => {
    setSelectedDriver(driver);
    setFormData({
      firstName: driver.firstName || '',
      lastName: driver.lastName || '',
      mobileNumber: driver.mobileNumber.replace('+91', '') || '',
      vehicleNumber: driver.vehicleNumber || '',
    });
    setShowEditModal(true);
  };

  const handleDeleteClick = (driver) => {
    setSelectedDriver(driver);
    setShowDeleteModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddDriver = async () => {
    if (!formData.firstName || !formData.lastName || !formData.mobileNumber || !formData.vehicleNumber) {
      alert('All fields are required');
      return;
    }

    try {
      const newDriver = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        mobileNumber: `+91${formData.mobileNumber}`,
        vehicleNumber: formData.vehicleNumber,
      };
      const result = await addDriver(newDriver);
      if (result) {
        setShowAddModal(false);
        fetchDrivers();
      } else {
        alert('Driver with this mobile number already exists');
      }
    } catch (error) {
      console.error('Error adding driver:', error);
    }
  };

  const handleUpdateDriver = async () => {
    if (!formData.firstName || !formData.lastName || !formData.mobileNumber || !formData.vehicleNumber) {
      alert('All fields are required');
      return;
    }

    try {
      const updatedDriver = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        mobileNumber: `+91${formData.mobileNumber}`,
        vehicleNumber: formData.vehicleNumber,
      };
      await updateDriver(selectedDriver.id, updatedDriver);
      setShowEditModal(false);
      fetchDrivers();
    } catch (error) {
      console.error('Error updating driver:', error);
    }
  };

  const handleDeleteDriver = async () => {
    try {
      await deleteDriver(selectedDriver.id);
      setShowDeleteModal(false);
      fetchDrivers();
    } catch (error) {
      console.error('Error deleting driver:', error);
    }
  };

  return (
    <div>
      <Navbar title="Drivers Management" />
      <Container fluid>
        <div className="card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="card-title">All Drivers</h5>
            <Button variant="primary" onClick={handleAddClick}>Add New Driver</Button>
          </div>

          {loading ? (
            <div className="text-center my-5">Loading drivers...</div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Mobile Number</th>
                  <th>Vehicle Number</th>
                  <th>City</th>
                  <th>State</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {drivers.length > 0 ? (
                  drivers.map((driver) => (
                    <tr key={driver.id}>
                      <td>{driver.firstName || 'N/A'}</td>
                      <td>{driver.lastName || 'N/A'}</td>
                      <td>{driver.mobileNumber || driver.id}</td>
                      <td>{driver.vehicleNumber || 'N/A'}</td>
                      <td>{driver.city || 'N/A'}</td>
                      <td>{driver.state || 'N/A'}</td>
                      <td>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                          onClick={() => handleEditClick(driver)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteClick(driver)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">No drivers found</td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </div>

        {/* Add Driver Modal */}
        <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Add Driver</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>
                <Row>
                  <Col xs={3}>
                    <Form.Control
                      type="text"
                      value="+91"
                      readOnly
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      type="text"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                </Row>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Number</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>City</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleNumber"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>State</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleNumber"
                  value={formData.state}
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
            <Button variant="primary" onClick={handleAddDriver}>
              Add Driver
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Edit Driver Modal */}
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Driver</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>
                <Row>
                  <Col xs={3}>
                    <Form.Control
                      type="text"
                      value="+91"
                      disabled
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      type="text"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      required
                      disabled
                    />
                  </Col>
                </Row>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Number</Form.Label>
                <Form.Control
                  type="text"
                  name="vehicleNumber"
                  value={formData.vehicleNumber}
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
            <Button variant="primary" onClick={handleUpdateDriver}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Delete Driver Modal */}
        <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Delete Driver</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this driver? This action cannot be undone.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteDriver}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>

        <Footer />
      </Container>
    </div>
  );
};

export default Drivers;