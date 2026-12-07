import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import StudentForm from '../components/StudentForm';
import Loading from '../components/Loading';
import { studentService, parseApiError } from '../services/api';

const EditStudent = ({ showToast, onDataChanged }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [serverFieldErrors, setServerFieldErrors] = useState({});

  const fetchStudent = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await studentService.getById(id);
      const s = response.data;
      setInitialValues({
        name: s.name || '',
        email: s.email || '',
        phone: s.phone || '',
        studentId: s.studentId || '',
        department: s.department || '',
        academicYear: s.academicYear || '',
        gender: s.gender || '',
        address: s.address || '',
        status: s.status || 'Active',
      });
    } catch (err) {
      const parsed = parseApiError(err);
      setLoadError(parsed.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    setServerError('');
    setServerFieldErrors({});

    try {
      const response = await studentService.update(id, payload);
      showToast?.(
        response.message || 'Student information updated successfully!',
        'success'
      );
      onDataChanged?.();
      navigate(`/students/${id}`);
    } catch (err) {
      const parsed = parseApiError(err);
      setServerError(parsed.message);
      setServerFieldErrors(parsed.fieldErrors || {});
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="card">
        <Loading message="Loading student details for editing..." />
      </div>
    );
  }

  if (loadError || !initialValues) {
    return (
      <div className="card empty-state">
        <h3>Unable to Load Student</h3>
        <p>{loadError || 'The requested student record could not be found.'}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/students" className="btn btn-secondary btn-sm">
            Back to Students
          </Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={fetchStudent}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <Link
            to={`/students/${id}`}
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
            <ArrowLeft size={15} /> Back to Student Profile
          </Link>
          <h2 className="page-heading">Edit Student Information</h2>
          <p className="page-description">
            Update student academic or contact details in MongoDB.
          </p>
        </div>
      </div>

      <StudentForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/students/${id}`)}
        submitLabel="Update Student"
        submitting={submitting}
        serverError={serverError}
        serverFieldErrors={serverFieldErrors}
      />
    </div>
  );
};

export default EditStudent;
