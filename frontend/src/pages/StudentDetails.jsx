import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  User,
  MapPin,
  Calendar,
  Hash,
  ShieldCheck,
} from 'lucide-react';
import Loading from '../components/Loading';
import ConfirmModal from '../components/ConfirmModal';
import { studentService, parseApiError } from '../services/api';
import {
  formatDate,
  getInitials,
  getStatusBadgeClass,
} from '../constants/studentOptions';

const StudentDetails = ({ showToast, onDataChanged }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchStudent = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await studentService.getById(id);
      setStudent(response.data);
    } catch (err) {
      const parsed = parseApiError(err);
      setError(parsed.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  const handleDelete = async () => {
    if (!student) return;
    setDeleting(true);
    try {
      await studentService.remove(student._id);
      showToast?.(`${student.name} deleted successfully.`, 'success');
      onDataChanged?.();
      navigate('/students');
    } catch (err) {
      const parsed = parseApiError(err);
      showToast?.(parsed.message, 'error');
      setShowDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="card">
        <Loading message="Fetching student profile..." />
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="card empty-state">
        <h3>Student Profile Unavailable</h3>
        <p>{error || 'The requested student record could not be found.'}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/students" className="btn btn-secondary btn-sm">
            Back to Directory
          </Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={fetchStudent}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  const detailFields = [
    { label: 'Student ID', value: student.studentId, icon: Hash },
    { label: 'Email Address', value: student.email, icon: Mail },
    { label: 'Phone Number', value: student.phone, icon: Phone },
    { label: 'Department', value: student.department, icon: Building2 },
    { label: 'Academic Year', value: student.academicYear, icon: GraduationCap },
    { label: 'Gender', value: student.gender, icon: User },
    { label: 'Enrollment Status', value: student.status, icon: ShieldCheck },
    { label: 'Registration Date', value: formatDate(student.createdAt), icon: Calendar },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <Link
            to="/students"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--color-primary)',
              marginBottom: 8,
            }}
          >
            <ArrowLeft size={15} /> Back to All Students
          </Link>
          <h2 className="page-heading">Student Profile Details</h2>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <Link to={`/students/edit/${student._id}`} className="btn btn-primary">
            <Pencil size={15} />
            Edit Profile
          </Link>
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => setShowDeleteModal(true)}
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>

      <article className="card details-card">
        <div className="details-hero">
          <div className="details-hero-identity">
            <div className="details-avatar-lg">{getInitials(student.name)}</div>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--color-text)' }}>
                {student.name}
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)', marginTop: 2 }}>
                {student.department} • {student.academicYear}
              </p>
            </div>
          </div>

          <span className={`status-badge ${getStatusBadgeClass(student.status)}`}>
            {student.status}
          </span>
        </div>

        <div className="details-grid">
          {detailFields.map(({ label, value, icon: Icon }) => (
            <div key={label} className="detail-item">
              <div className="detail-label">
                <Icon size={13} />
                {label}
              </div>
              <div className="detail-value">{value}</div>
            </div>
          ))}

          <div className="detail-item full-width">
            <div className="detail-label">
              <MapPin size={13} />
              Residential Address
            </div>
            <div className="detail-value">{student.address}</div>
          </div>
        </div>
      </article>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Student Record"
        message={`Are you sure you want to permanently delete ${student.name} (${student.studentId}) from the database?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
};

export default StudentDetails;
