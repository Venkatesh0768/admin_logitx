import { useState, useEffect } from 'react';
import { Container, Table, Button, Nav, Tab, Modal } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getUsers, getUserOrders } from '../services/firebaseService';

const Orders = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userData = await getUsers();
        setUsers(userData);
        setLoading(false);
        if (userData.length > 0) {
          setSelectedUser(userData[0]);
          fetchUserOrders(userData[0].id);
        }
      } catch (error) {
        console.error('Error fetching users:', error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const fetchUserOrders = async (userId) => {
    setOrderLoading(true);
    try {
      const userOrders = await getUserOrders(userId);
      setOrders(userOrders);
      setOrderLoading(false);
    } catch (error) {
      console.error('Error fetching user orders:', error);
      setOrderLoading(false);
    }
  };

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    fetchUserOrders(user.id);
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div>
      <Navbar title="Orders Management" />
      <Container fluid>
        <div className="card">
          <h5 className="card-title">Orders</h5>

          {loading ? (
            <div className="text-center my-5">Loading users...</div>
          ) : (
            <div className="row">
              <div className="col-md-2">
                <div className="list-group">
                  {users.map((user) => (
                    <button
                      key={user.id}
                      className={`list-group-item list-group-item-action mb-2 ${selectedUser && selectedUser.id === user.id ? 'active' : ''}`}
                      onClick={() => handleUserSelect(user)}
                    >
                      {user.name || user.id}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-md-10">
                {selectedUser ? (
                  <div>
                    <h6 className="mb-3">Orders for {selectedUser.name || selectedUser.id}</h6>

                    <Tab.Container defaultActiveKey="current">
                      <Nav variant="tabs" className="mb-3">
                        <Nav.Item>
                          <Nav.Link eventKey="current">Current Orders</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="previous">Previous Orders</Nav.Link>
                        </Nav.Item>
                      </Nav>
                      <Tab.Content>
                        <Tab.Pane eventKey="current">
                          {orderLoading ? (
                            <div className="text-center my-5">Loading orders...</div>
                          ) : (
                            <Table responsive hover>
                              <thead>
                                <tr>
                                  <th>Order ID</th>
                                  <th>Booking Date</th>
                                  <th>Company Name</th>
                                  <th>From Address</th>
                                  <th>Destination Address</th>
                                  <th>User Phone</th>
                                  <th>Total Amount</th>
                                  <th>Order Status</th>
                                  <th>Payment Mode</th>
                                  <th>Payment Status</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {orders.filter(order => order.status === 'current').length > 0 ? (
                                  orders.filter(order => order.status === 'current').map((order) => (
                                    <tr key={order.id}>
                                      <td>{order.order_id}</td>
                                      <td>{order.booking_date ? formatDate(order.booking_date) : 'N/A'}</td>
                                      <td>{order.company_name || 'N/A'}</td>
                                      <td>{order.from_address || 'N/A'}</td>
                                      <td>{order.destination_address || 'N/A'}</td>
                                      <td>{order.user_phone || 'N/A'}</td>
                                      <td>₹{order.total_amount || 'N/A'}</td>
                                      <td>{order.order_status || 'N/A'}</td>
                                      <td>{order.payment_mode || 'N/A'}</td>
                                      <td>{order.payment_status || 'N/A'}</td>
                                      <td>
                                        <Button variant="outline-primary" size="sm" onClick={() => handleViewOrder(order)}>View</Button>
                                      </td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td colSpan="11" className="text-center">No current orders found</td>
                                  </tr>
                                )}
                              </tbody>
                            </Table>
                          )}
                        </Tab.Pane>
                        <Tab.Pane eventKey="previous">
                          {orderLoading ? (
                            <div className="text-center my-5">Loading orders...</div>
                          ) : (
                            <Table responsive hover>
                              <thead>
                                <tr>
                                  <th>Order ID</th>
                                  <th>Booking Date</th>
                                  <th>Company Name</th>
                                  <th>From Address</th>
                                  <th>Destination Address</th>
                                  <th>User Phone</th>
                                  <th>Total Amount</th>
                                  <th>Order Status</th>
                                  <th>Payment Mode</th>
                                  <th>Payment Status</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {orders.filter(order => order.status === 'previous').length > 0 ? (
                                  orders.filter(order => order.status === 'previous').map((order) => (
                                    <tr key={order.id}>
                                      <td>{order.order_id}</td>
                                      <td>{order.booking_date ? formatDate(order.booking_date) : 'N/A'}</td>
                                      <td>{order.company_name || 'N/A'}</td>
                                      <td>{order.from_address || 'N/A'}</td>
                                      <td>{order.destination_address || 'N/A'}</td>
                                      <td>{order.user_phone || 'N/A'}</td>
                                      <td>₹{order.total_amount || 'N/A'}</td>
                                      <td>{order.order_status || 'N/A'}</td>
                                      <td>{order.payment_mode || 'N/A'}</td>
                                      <td>{order.payment_status || 'N/A'}</td>
                                      <td>
                                        <Button variant="outline-primary" size="sm" onClick={() => handleViewOrder(order)}>View</Button>
                                      </td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td colSpan="11" className="text-center">No previous orders found</td>
                                  </tr>
                                )}
                              </tbody>
                            </Table>
                          )}
                        </Tab.Pane>
                      </Tab.Content>
                    </Tab.Container>
                  </div>
                ) : (
                  <div className="text-center my-5">Select a user to view their orders</div>
                )}
              </div>
            </div>
          )}
        </div>
        <Footer />
      </Container>

      {/* Order Details Modal */}
      <Modal show={showOrderModal} onHide={() => setShowOrderModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Order Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            // <div style={{ maxHeight: '70vh', overflowY: 'scroll' }}>
            <div className="column align-items-stretch">
              {/* Order Info Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-primary">
                  <div className="card-header bg-primary text-white">
                    <i className="bi bi-receipt"></i> Order Info
                  </div>
                  <div className="card-body">
                    <p><strong>Order ID:</strong> <span className="badge bg-light text-dark">{selectedOrder.order_id}</span></p>
                    <p><strong>Booking Date:</strong> {selectedOrder.booking_date ? formatDate(selectedOrder.booking_date) : 'N/A'}</p>
                    <p><strong>Status:</strong> <span className={`badge ${selectedOrder.order_status === 'Completed' ? 'bg-success' : 'bg-warning text-dark'}`}>{selectedOrder.order_status || 'N/A'}</span></p>
                    <p><strong>Booking Status:</strong> {selectedOrder.booking_status || 'N/A'}</p>
                    <p><strong>Company:</strong> {selectedOrder.company_name || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Driver Info Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-info">
                  <div className="card-header bg-danger text-white">
                    <i className="bi bi-person"></i> Driver Info
                  </div>
                  <div className="card-body">
                    <p><strong>Driver Phone:</strong> {selectedOrder.driver_id || 'N/A'}</p>
                    {/* Show map if latitude and longitude are available */}
                    {selectedOrder.driver_current_location?.latitude && selectedOrder.driver_current_location?.longitude ? (
                      <div>
                        <strong>Driver Last Location:</strong>
                        <div style={{ width: '100%', height: 200, marginTop: 8, borderRadius: 8, overflow: 'hidden' }}>
                          <iframe
                            title="Driver Location"
                            width="100%"
                            height="200"
                            frameBorder="0"
                            style={{ border: 0 }}
                            src={`https://www.google.com/maps?q=${selectedOrder.driver_current_location.latitude},${selectedOrder.driver_current_location.longitude}&z=15&output=embed`}
                            allowFullScreen
                            aria-hidden="false"
                            tabIndex="0"
                          ></iframe>
                        </div>
                        <div className="text-muted small mt-1">
                          Lat: {selectedOrder.driver_current_location.latitude}, Lng: {selectedOrder.driver_current_location.longitude}
                        </div>
                      </div>
                    ) : (
                      <p><strong>Driver Last Location:</strong> N/A</p>
                    )}
                  </div>
                </div>
              </div>
              {/* User Info Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-info">
                  <div className="card-header bg-info text-white">
                    <i className="bi bi-person"></i> User Info
                  </div>
                  <div className="card-body">
                    <p><strong>Name:</strong> {selectedOrder.user_name || 'N/A'}</p>
                    <p><strong>Email:</strong> {selectedOrder.user_email || 'N/A'}</p>
                    <p><strong>Phone:</strong> {selectedOrder.user_phone || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Addresses Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-success">
                  <div className="card-header bg-success text-white">
                    <i className="bi bi-geo-alt"></i> Addresses
                  </div>
                  <div className="card-body">
                    <p><strong>From:</strong> {selectedOrder.from_address || 'N/A'}</p>
                    <p><strong>To:</strong> {selectedOrder.destination_address || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Vehicle & Material Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-warning">
                  <div className="card-header bg-warning text-dark">
                    <i className="bi bi-truck"></i> Vehicle & Material
                  </div>
                  <div className="card-body">
                    <p><strong>Vehicle Type:</strong> {selectedOrder.vehicle_type || 'N/A'}</p>
                    <p><strong>Subtype:</strong> {selectedOrder.subtype_vehicle || 'N/A'}</p>
                    <p><strong>Wheels:</strong> {selectedOrder.available_wheel || 'N/A'}</p>
                    <p><strong>Capacity:</strong> {selectedOrder.capacity || 'N/A'}</p>
                    <p><strong>Load:</strong> {selectedOrder.load || 'N/A'}</p>
                    <p><strong>Material:</strong> {selectedOrder.material || 'N/A'}</p>
                    <p><strong>Quantity:</strong> {selectedOrder.material_quantity || 'N/A'}</p>
                    <p><strong>ODC:</strong> {selectedOrder.odc_consignment || 'N/A'}</p>
                    <p><strong>ODC LBH:</strong> {selectedOrder.odc_length || 'N/A'} × {selectedOrder.odc_breadth || 'N/A'} × {selectedOrder.odc_height || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Payment Info Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-danger">
                  <div className="card-header bg-danger text-white">
                    <i className="bi bi-credit-card"></i> Payment Info
                  </div>
                  <div className="card-body">
                    <p><strong>Total:</strong> <span className="badge bg-light text-dark">₹{selectedOrder.total_amount || 'N/A'}</span></p>
                    <p><strong>Advance:</strong> ₹{selectedOrder.advance_amount || 'N/A'}</p>
                    <p><strong>Pending:</strong> ₹{selectedOrder.pending_amount || 'N/A'}</p>
                    <p><strong>Price:</strong> {selectedOrder.price || 'N/A'}</p>
                    <p><strong>Mode:</strong> {selectedOrder.payment_mode || 'N/A'}</p>
                    <p><strong>Status:</strong> <span className={`badge ${selectedOrder.payment_status === 'Paid' ? 'bg-success' : 'bg-warning text-dark'}`}>{selectedOrder.payment_status || 'N/A'}</span></p>
                    <p><strong>Payment ID:</strong> {selectedOrder.payment_id || 'N/A'}</p>
                    <p><strong>Payment %:</strong> {selectedOrder.payment_percentage || 'N/A'}</p>
                    <p><strong>Transaction Date:</strong> {selectedOrder.transaction_date ? formatDate(selectedOrder.transaction_date) : 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Proofs Card */}
              <div className="col-12 col-md-12 mb-3">
                <div className="card h-100 w-auto border-secondary">
                  <div className="card-header bg-secondary text-white">
                    <i className="bi bi-image"></i> Proofs
                  </div>
                  <div className="card-body">
                    {/* Payment Proof */}
                    {selectedOrder.payment_details?.payment_proof_image?.url && (
                      <div className="mb-3">
                        <strong>Payment Proof:</strong>
                        <Button
                          variant="outline-success"
                          size="sm"
                          className="ms-2 mb-1"
                          onClick={() => window.open(selectedOrder.payment_details.payment_proof_image.url, '_blank')}
                        >
                          View
                        </Button>
                      </div>
                    )}
                    {/* Delivery Proof */}
                    {selectedOrder.proof_image?.url && (
                      <div className="mb-2">
                        <strong>Delivery Proof:</strong>
                        <Button
                          variant="outline-info"
                          size="sm"
                          className="ms-2 mb-1"
                          onClick={() => window.open(selectedOrder.proof_image.url, '_blank')}
                        >
                          View
                        </Button>
                      </div>
                    )}
                    {!selectedOrder.payment_details?.payment_proof_image?.url && !selectedOrder.proof_image?.url && (
                      <span className="text-muted">No proofs available.</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            // </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowOrderModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div >
  );
};

export default Orders;