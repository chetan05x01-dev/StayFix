import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Alert, Spinner } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import StudentSidebarLayout from '../../components/layout/StudentSidebarLayout';

function StudentComplaintDetailsPage() {
  const { id } = useParams();
  const [c, setC] = useState(null);
  const [err, setErr] = useState('');

  const fetchAll = useCallback(async () => {
    setErr('');
    try {
      const dRes = await backendApi.get(`/common/complaint-details.php?id=${id}`);
      setC(dRes.data);
    } catch {
      setErr('Complaint not found');
    }
  }, [id]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const badge = c && (c.status === 'Resolved' ? 'status-resolved' : c.status === 'In Progress' ? 'status-inprogress' : 'status-pending');

  return (
    <StudentSidebarLayout title={c ? `Complaint ${c.complaintId}` : 'Complaint Details'}>
      <Link to="/my-complaints" className="btn btn-sm btn-outline-secondary mb-3"><i className="bi bi-arrow-left me-1"></i> Back</Link>
      {err && <Alert variant="danger">{err}</Alert>}
      {!c && !err && <p className="text-muted"><Spinner size="sm" animation="border" /> Loading...</p>}
      {c && (
        <div className="form-card mb-3">
          <h5 className="fw-bold mb-3"><i className="bi bi-info-circle me-1"></i> Complaint Details <span className={`status-badge ${badge} ms-2`}>{c.status}</span></h5>
          <p><strong>Title:</strong> {c.title}</p>
          <p><strong>Category:</strong> {c.category}</p>
          <p><strong>Room:</strong> {c.roomNumber} | <strong>Hostel:</strong> {c.hostelName}</p>
          <p><strong>Description:</strong><br />{c.description}</p>
          <p><strong>Admin Remark:</strong> {c.adminRemark || 'No remarks yet'}</p>
          <p className="text-muted small mb-0"><strong>Created:</strong> {c.createdAt ? new Date(c.createdAt).toLocaleString('en-IN') : '-'}</p>
        </div>
      )}
    </StudentSidebarLayout>
  );
}

export default StudentComplaintDetailsPage;
