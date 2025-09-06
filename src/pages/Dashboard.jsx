import { Container, Row, Col } from 'react-bootstrap';
import { FaUsers, FaCar, FaBuilding } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import StatCard from '../components/Dashboard/StatCard';
import ActivityChart from '../components/Dashboard/ActivityChart';
import Footer from '../components/Footer';
import { useState, useEffect } from 'react';
import { getUsers, getDrivers, getVehicles, getCompanies } from '../services/firebaseService';

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    drivers: 0,
    vehicles: 0,
    companies: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const users = await getUsers();
        const drivers = await getDrivers();
        const vehicles = await getVehicles();
        const companies = await getCompanies();

        setStats({
          users: users.length,
          drivers: drivers.length,
          vehicles: vehicles.length,
          companies: companies.length,
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching stats:', error);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard-container">
      <Navbar title="Dashboard" />
      <Container fluid className="px-md-3 px-1">
        {loading ? (
          <div className="text-center my-5">Loading dashboard data...</div>
        ) : (
          <>
            <Row className="mb-4 mx-0">
              {/* Make columns take full width on mobile, half width on tablets, equal on desktop */}
              <Col lg={12} md={6} sm={3} className="mb-3 px-1">
                <StatCard
                  title="Total Users"
                  value={stats.users}
                  icon={<FaUsers />}
                  color="#3B82F6"
                />
              </Col>
              <Col lg={12} md={6} sm={3} className="mb-3 px-1">
                <StatCard
                  title="Total Drivers"
                  value={stats.drivers}
                  icon={<FaUsers />}
                  color="#10B981"
                />
              </Col>
              <Col lg={12} md={6} sm={3} className="mb-3 px-1">
                <StatCard
                  title="Vehicles"
                  value={stats.vehicles}
                  icon={<FaCar />}
                  color="#F59E0B"
                />
              </Col>
              <Col lg={12} md={6} sm={3} className="mb-3 px-1">
                <StatCard
                  title="Companies"
                  value={stats.companies}
                  icon={<FaBuilding />}
                  color="#EF4444"
                />
              </Col>
            </Row>
            <Row className="mb-4 mx-0">
              <Col lg={12} md={8} className="mb-3 px-1">
                <ActivityChart />
              </Col>
            </Row>
          </>
        )}
        <Footer />
      </Container>
    </div>
  );
};

export default Dashboard;