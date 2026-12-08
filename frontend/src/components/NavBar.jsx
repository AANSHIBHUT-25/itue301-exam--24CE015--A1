import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          SwiftParcel
        </Link>
        <span className="brand-subtitle">Courier Booking &amp; Tracking</span>
      </div>

      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Login
        </Link>
        {token && (
          <>
            <Link to="/book" className="nav-link">
              Book Parcel
            </Link>
            <Link to="/my-parcels" className="nav-link">
              My Parcels
            </Link>
            {role === 'agent' && (
              <Link to="/agent" className="nav-link">
                Agent Panel
              </Link>
            )}
          </>
        )}
      </div>

      {token && (
        <div className="navbar-user">
          <span className="user-badge">
            {customer?.name || 'User'} ({role})
          </span>
          <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
