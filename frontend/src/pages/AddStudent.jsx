import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import StudentForm from '../components/StudentForm';
import { INITIAL_STUDENT_FORM } from '../constants/studentOptions';
import { studentService, parseApiError } from '../services/api';

const AddStudent = ({ showToast, onDataChanged }) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [serverFieldErrors, setServerFieldErrors] = useState({});

  const handleCreate = async (payload) => {
    setSubmitting(true);
    setServerError('');
    setServerFieldErrors({});

    try {
      const response = await studentService.create(payload);
      showToast?.(
        response.message || `${payload.name} registered successfully!`,
        'success'
      );
      onDataChanged?.();
      navigate('/students');
    } catch (err) {
      const parsed = parseApiError(err);
      setServerError(parsed.message);
      setServerFieldErrors(parsed.fieldErrors || {});
    } finally {
      setSubmitting(false);
    }
  };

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
            <ArrowLeft size={15} /> Back to Students
          </Link>
          <h2 className="page-heading">Register New Student</h2>
          <p className="page-description">
            Fill out the student profile details below to store a new record in MongoDB.
          </p>
        </div>
      </div>

      <StudentForm
        initialValues={INITIAL_STUDENT_FORM}
        onSubmit={handleCreate}
        onCancel={() => navigate('/students')}
        submitLabel="Register Student"
        submitting={submitting}
        serverError={serverError}
        serverFieldErrors={serverFieldErrors}
      />
    </div>
  );
};

export default AddStudent;
