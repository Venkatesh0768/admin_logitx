import { FaUser } from 'react-icons/fa';

const Navbar = ({ title }) => {
  return (
    <div className="top-navbar">
      <div className="page-title">{title}</div>
      <div className="profile-section">
        <FaUser size={20} />
      </div>
    </div>
  );
};

export default Navbar;