const STATUS_COLORS = {
  booked: { bg: '#dbeafe', color: '#1d4ed8', border: '#93c5fd' },
  'in-transit': { bg: '#ffedd5', color: '#c2410c', border: '#fdba74' },
  'out-for-delivery': { bg: '#f3e8ff', color: '#7e22ce', border: '#d8b4fe' },
  delivered: { bg: '#dcfce7', color: '#15803d', border: '#86efac' },
  cancelled: { bg: '#f3f4f6', color: '#4b5563', border: '#d1d5db' },
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const pillStyle = STATUS_COLORS[status] || STATUS_COLORS.cancelled;

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div>
          <span className="parcel-label">Tracking ID</span>
          <h3 className="parcel-tracking-id">{trackingId}</h3>
        </div>
        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span
            className="status-pill"
            style={{
              backgroundColor: pillStyle.bg,
              color: pillStyle.color,
              borderColor: pillStyle.border,
            }}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-details-grid">
        <div>
          <span className="detail-label">Destination</span>
          <p className="detail-value">{destinationCity}</p>
        </div>
        <div>
          <span className="detail-label">Weight</span>
          <p className="detail-value">{weightKg} kg</p>
        </div>
        <div>
          <span className="detail-label">Service</span>
          <p className="detail-value capitalize">{serviceType}</p>
        </div>
        <div>
          <span className="detail-label">Charge</span>
          <p className="detail-value charge-value">₹{charge}</p>
        </div>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
