import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AgentPanel() {
  const { role } = useAuth();

  if (role !== 'agent') {
    return <Navigate to="/my-parcels" replace />;
  }

  return (
    <section className="card">
      <div className="page-header">
        <h1>Agent Panel — Delivery &amp; Hub Operations</h1>
      </div>

      <p>
        Welcome to the Delivery Agent Workspace. This route is lazy-loaded as a separate bundle
        chunk via <code>React.lazy</code> and <code>Suspense</code>.
      </p>

      <div className="alert alert-info">
        <strong>Status Updates Placeholder:</strong> Assigned parcel dispatches and forward-only
        status transitions (<code>booked → in-transit → out-for-delivery → delivered</code>) will
        appear here for operational updates.
      </div>
    </section>
  );
}
