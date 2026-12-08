import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const STATUS_OPTIONS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let ignore = false;

    const fetchMyParcels = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/api/v1/parcels/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          logout();
          navigate('/');
          return;
        }

        if (!res.ok) {
          throw new Error('Failed to load parcels');
        }

        const data = await res.json();
        if (!ignore) {
          setParcels(data.parcels || []);
        }
      } catch {
        if (!ignore) {
          setError('Unable to load your parcels. Please try again.');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchMyParcels();
    return () => {
      ignore = true;
    };
  }, [token, logout, navigate]);

  const handleCancel = async (trackingId) => {
    setActionError('');
    const targetParcel = parcels.find((p) => p.trackingId === trackingId);
    if (!targetParcel) return;

    try {
      const res = await fetch(`${API_URL}/api/v1/parcels/${targetParcel._id}/cancel`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Could not cancel parcel.');
      }

      setParcels((prev) =>
        prev.map((item) => (item._id === data.parcel._id ? data.parcel : item))
      );
    } catch (err) {
      setActionError(err.message || 'Unable to cancel parcel.');
    }
  };

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  return (
    <section>
      <div className="page-header">
        <h1>My Parcels</h1>

        <div className="filter-bar">
          <label htmlFor="statusFilter">Filter by status:</label>
          <select
            id="statusFilter"
            className="form-control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {actionError && <div className="alert alert-error">{actionError}</div>}

      {loading ? (
        <div className="card loading-state">Loading your parcels...</div>
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : filteredParcels.length === 0 ? (
        <div className="card alert-info">
          No parcels found{statusFilter !== 'All' ? ` with status "${statusFilter}"` : ''}.
        </div>
      ) : (
        <div className="parcels-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}
