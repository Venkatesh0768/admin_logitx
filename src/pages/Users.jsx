// import { useState, useEffect } from 'react';
// import { Container, Table, Button, Modal, Form } from 'react-bootstrap';
// import Navbar from '../components/Navbar';
// import Footer from '../components/Footer';
// import { getUsers, updateUser, deleteUser } from '../services/firebaseService';

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//   });

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       const userData = await getUsers();
//       setUsers(userData);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching users:', error);
//       setLoading(false);
//     }
//   };

//   const handleEditClick = (user) => {
//     setSelectedUser(user);
//     setFormData({
//       firstName: user.firstName || '',
//       lastName: user.lastName || '',
//       email: user.email || '',
//       phone: user.mobileNumber || user.id,
//     });
//     setShowEditModal(true);
//   };

//   const handleDeleteClick = (user) => {
//     setSelectedUser(user);
//     setShowDeleteModal(true);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleUpdateUser = async () => {
//     try {
//       const updatedUser = {
//         firstName: formData.firstName,
//         lastName: formData.lastName,
//         email: formData.email,
//         mobileNumber: formData.phone,
//       };
//       await updateUser(selectedUser.id, updatedUser);
//       setShowEditModal(false);
//       fetchUsers();
//     } catch (error) {
//       console.error('Error updating user:', error);
//     }
//   };

//   const handleDeleteUser = async () => {
//     try {
//       await deleteUser(selectedUser.id);
//       setShowDeleteModal(false);
//       fetchUsers();
//     } catch (error) {
//       console.error('Error deleting user:', error);
//     }
//   };

//   return (
//     <div>
//       <Navbar title="Users Management" />
//       <Container fluid>
//         <div className="card">
//           <div className="d-flex justify-content-between align-items-center mb-3">
//             <h5 className="card-title">All Users</h5>
//           </div>

//           {loading ? (
//             <div className="text-center my-5">Loading users...</div>
//           ) : (
//             <Table responsive hover>
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Mobile</th>
//                   <th>Email</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.length > 0 ? (
//                   users.map((user) => (
//                     <tr key={user.id}>
//                       <td>{user.firstName + " " + user.lastName || 'N/A'}</td>
//                       <td>{user.id}</td>
//                       <td>{user.email || 'N/A'}</td>
//                       <td>
//                         <Button
//                           variant="outline-primary"
//                           size="md"
//                           className="me-2"
//                           onClick={() => handleEditClick(user)}
//                         >
//                           Edit
//                         </Button>
//                         <Button
//                           variant="outline-danger"
//                           size="md"
//                           onClick={() => handleDeleteClick(user)}
//                         >
//                           Delete
//                         </Button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="5" className="text-center">No users found</td>
//                   </tr>
//                 )}
//               </tbody>
//             </Table>
//           )}
//         </div>

//         {/* Edit User Modal */}
//         <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
//           <Modal.Header closeButton>
//             <Modal.Title>Edit User</Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <Form>
//               <Form.Group className="mb-3">
//                 <Form.Label>First Name</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleInputChange}
//                 />
//               </Form.Group>
//               <Form.Group className="mb-3">
//                 <Form.Label>Last Name</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleInputChange}
//                 />
//               </Form.Group>
//               <Form.Group className="mb-3">
//                 <Form.Label>Email</Form.Label>
//                 <Form.Control
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                 />
//               </Form.Group>
//               <Form.Group className="mb-3">
//                 <Form.Label>Phone</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleInputChange}
//                   disabled
//                 />
//               </Form.Group>
//             </Form>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setShowEditModal(false)}>
//               Cancel
//             </Button>
//             <Button variant="primary" onClick={handleUpdateUser}>
//               Save Changes
//             </Button>
//           </Modal.Footer>
//         </Modal>

//         {/* Delete User Modal */}
//         <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
//           <Modal.Header closeButton>
//             <Modal.Title>Delete User</Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             Are you sure you want to delete this user? This action cannot be undone.
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
//               Cancel
//             </Button>
//             <Button variant="danger" onClick={handleDeleteUser}>
//               Delete
//             </Button>
//           </Modal.Footer>
//         </Modal>

//         <Footer />
//       </Container>
//     </div>
//   );
// };

// export default Users;

import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Chip,
  Card,
  CardContent,
  Grid,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
} from "@mui/material";
import {
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import { getUsers, updateUser, deleteUser } from "../services/firebaseService";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobileNumber: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const userData = await getUsers();
      setUsers(userData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setViewModalOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      mobileNumber: user.mobileNumber || "",
    });
    setEditModalOpen(true);
  };

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdateUser = async () => {
    try {
      await updateUser(selectedUser.id, formData);
      setEditModalOpen(false);
      fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteUser(selectedUser.id);
      setDeleteModalOpen(false);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleKYCApproval = async (status) => {
    try {
      await updateUser(selectedUser.id, { kycStatus: status });
      setViewModalOpen(false);
      fetchUsers();
    } catch (error) {
      console.error("Error updating KYC status:", error);
    }
  };

  const getKycStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success";
      case "rejected":
        return "error";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  const getKycStatusText = (status) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "rejected":
        return "Rejected";
      case "pending":
        return "Pending Review";
      default:
        return "Not Submitted";
    }
  };

  // Format document key names for display
  const formatDocumentName = (key) => {
    const nameMap = {
      panCard: "PAN Card",
      signatoryId: "Signatory ID",
      incorporation: "Incorporation Certificate",
      bankDetails: "Bank Details",
      getCertificate: "GST Certificate", // Changed from "Get Certificate" to "GST Certificate"
    };

    return (
      nameMap[key] ||
      key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())
    );
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <Typography variant="h6">Loading users...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Paper sx={{ p: 2 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h5" gutterBottom>
            User Management
          </Typography>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>KYC Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length > 0 ? (
                users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 2, bgcolor: "primary.main" }}>
                          <PersonIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="body1" fontWeight="medium">
                            {user.firstName} {user.lastName}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            ID: {user.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{user.email}</Typography>
                      <Typography variant="body2">
                        {user.mobileNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getKycStatusText(user.kycStatus)}
                        color={getKycStatusColor(user.kycStatus)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        color="info"
                        onClick={() => handleViewUser(user)}
                        size="large"
                      >
                        <ViewIcon />
                      </IconButton>
                      <IconButton
                        color="primary"
                        onClick={() => handleEditUser(user)}
                        size="large"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteUser(user)}
                        size="large"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    <Typography variant="body1" py={3}>
                      No users found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* View User Modal */}
      <Dialog
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        maxWidth="md"
        fullWidth
        scroll="paper"
      >
        <DialogTitle>
          User Details - {selectedUser?.firstName} {selectedUser?.lastName}
        </DialogTitle>
        <DialogContent dividers>
          {selectedUser && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">
                      Personal Information
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Name:</strong> {selectedUser.firstName}{" "}
                      {selectedUser.lastName}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Email:</strong> {selectedUser.email}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Phone:</strong> {selectedUser.mobileNumber}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>KYC Status:</strong>{" "}
                      <Chip
                        label={getKycStatusText(selectedUser.kycStatus)}
                        color={getKycStatusColor(selectedUser.kycStatus)}
                        size="small"
                      />
                    </Typography>
                    {selectedUser.kycSubmittedAt && (
                      <Typography variant="body2" gutterBottom>
                        <strong>KYC Submitted:</strong>{" "}
                        {new Date(selectedUser.kycSubmittedAt).toLocaleString()}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">
                      Business Information
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Company:</strong>{" "}
                      {selectedUser.companyName || "N/A"}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Address:</strong>{" "}
                      {selectedUser.businessAddress || "N/A"}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              {selectedUser.operationalInfo && (
                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom color="primary">
                        Operational Information
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="body2" gutterBottom>
                            <strong>Coverage Zones:</strong>{" "}
                            {selectedUser.operationalInfo.coverageZones ||
                              "N/A"}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="body2" gutterBottom>
                            <strong>Fleet Details:</strong>{" "}
                            {selectedUser.operationalInfo.fleetDetails || "N/A"}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="body2" gutterBottom>
                            <strong>Services:</strong>{" "}
                            {selectedUser.operationalInfo.services || "N/A"}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="body2" gutterBottom>
                            <strong>Tracking:</strong>{" "}
                            {selectedUser.operationalInfo.trackingCapability ||
                              "N/A"}
                          </Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              )}

              {selectedUser.documents && (
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom color="primary">
                    Documents
                  </Typography>
                  <Grid container spacing={2}>
                    {Object.entries(selectedUser.documents).map(
                      ([key, value]) => (
                        <Grid item xs={12} sm={6} md={4} key={key}>
                          <Card variant="outlined" sx={{ height: "100%" }}>
                            <CardContent
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                              }}
                            >
                              <Typography
                                variant="body2"
                                gutterBottom
                                fontWeight="bold"
                              >
                                {formatDocumentName(key)}
                              </Typography>
                              {value ? (
                                <Button
                                  variant="outlined"
                                  size="small"
                                  href={value}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  fullWidth
                                  sx={{ mt: 1 }}
                                >
                                  View Document
                                </Button>
                              ) : (
                                <Typography
                                  variant="body2"
                                  color="textSecondary"
                                  sx={{ mt: 1 }}
                                >
                                  Not uploaded
                                </Typography>
                              )}
                            </CardContent>
                          </Card>
                        </Grid>
                      )
                    )}
                  </Grid>
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          {selectedUser?.kycStatus === "pending" && (
            <>
              <Button
                startIcon={<RejectIcon />}
                color="error"
                onClick={() => handleKYCApproval("rejected")}
                variant="outlined"
              >
                Reject KYC
              </Button>
              <Button
                startIcon={<ApproveIcon />}
                color="success"
                onClick={() => handleKYCApproval("approved")}
                variant="contained"
              >
                Approve KYC
              </Button>
            </>
          )}
          <Button onClick={() => setViewModalOpen(false)} variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit User Modal */}
      <Dialog
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Phone Number"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleInputChange}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditModalOpen(false)} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleUpdateUser} variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Alert severity="warning">
            Are you sure you want to delete {selectedUser?.firstName}{" "}
            {selectedUser?.lastName}? This action cannot be undone.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteModalOpen(false)} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
          >
            Delete User
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagement;
