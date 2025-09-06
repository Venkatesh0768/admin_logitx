import { Card } from 'react-bootstrap';

const StatCard = ({ title, value, icon, color }) => {
  return (
    <Card>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h6 className="text-secondary mb-1">{title}</h6>
            <h3 className="mb-0">{value}</h3>
          </div>
          <div style={{ color: color, fontSize: '2rem' }}>
            {icon}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;