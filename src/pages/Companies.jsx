import { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getCompanies, updateCompany, deleteCompany } from '../services/firebaseService';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    description: '',
    multimodalServices: false,
    multitempretureService: false,
    partialLoadingAndUnloading: false,
    realtimeTracking: false,
    company_logo: '',
  });

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const companiesData = await getCompanies();
        setCompanies(companiesData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching companies:', error);
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleEditCompany = (company) => {
    setFormData(company);
    setShowEditModal(true);
  };

  const handleUpdateCompany = async () => {
    try {
      await updateCompany(formData.id, formData);
      const updatedCompanies = companies.map((company) =>
        company.id === formData.id ? formData : company
      );
      setCompanies(updatedCompanies);
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating company:', error);
    }
  };

  const handleDeleteCompany = async (companyId) => {
    try {
      await deleteCompany(companyId);
      const updatedCompanies = companies.filter((company) => company.id !== companyId);
      setCompanies(updatedCompanies);
    } catch (error) {
      console.error('Error deleting company:', error);
    }
  };

  return (
    <div>
      <Navbar title="Companies Management" />
      <Container fluid>
        <div className="card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="card-title">All Companies</h5>
          </div>

          {loading ? (
            <div className="text-center my-5">Loading companies...</div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Logo</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Multi Modal Services</th>
                  <th>Multi Tempreture Service</th>
                  <th>Partial Loading And Unloading</th>
                  <th>Realtime Tracking Service</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.length > 0 ? (
                  companies.map((company) => (
                    <tr key={company.id}>
                      <td>
                        {company.company_logo ? (
                          <img src={company.company_logo} alt="Company Logo" style={{ width: '75px', height: 'auto' }} />
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td>{company.name || company.id}</td>
                      <td>{company.description || 'N/A'}</td>
                      <td>{company.multimodalServices ? 'Yes' : 'No'}</td>
                      <td>{company.multitempretureService ? 'Yes' : 'No'}</td>
                      <td>{company.partialLoadingAndUnloading ? 'Yes' : 'No'}</td>
                      <td>{company.realtimeTracking ? 'Yes' : 'No'}</td>
                      <td>
                        <Button variant="outline-primary" size="sm" className="my-2 px-3" onClick={() => handleEditCompany(company)}>Edit</Button>
                        <Button variant="outline-danger" size="sm" onClick={() => handleDeleteCompany(company.id)}>Delete</Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center">No companies found</td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </div>

        {/* Edit Company Modal */}
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Company</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Company Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Multi Modal Services"
                  name="multimodalServices"
                  checked={formData.multimodalServices}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Multi Tempreture Service"
                  name="multitempretureService"
                  checked={formData.multitempretureService}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Partial Loading And Unloading"
                  name="partialLoadingAndUnloading"
                  checked={formData.partialLoadingAndUnloading}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Realtime Tracking Service"
                  name="realtimeTracking"
                  checked={formData.realtimeTracking}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Company Logo URL</Form.Label>
                <Form.Control
                  type="text"
                  name="company_logo"
                  value={formData.company_logo}
                  onChange={handleInputChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleUpdateCompany}>
              Update Company
            </Button>
          </Modal.Footer>
        </Modal>

        <Footer />
      </Container>
    </div>
  );
};

export default Companies;