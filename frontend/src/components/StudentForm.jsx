import React, { useState, useEffect } from 'react';
import { AlertCircle, Save } from 'lucide-react';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  ENROLLMENT_STATUSES,
  GENDERS,
  INITIAL_STUDENT_FORM,
  validateStudentForm,
} from '../constants/studentOptions';

const StudentForm = ({
  initialValues = INITIAL_STUDENT_FORM,
  onSubmit,
  onCancel,
  submitLabel = 'Register Student',
  submitting = false,
  serverError = '',
  serverFieldErrors = {},
}) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  useEffect(() => {
    if (serverFieldErrors && Object.keys(serverFieldErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...serverFieldErrors }));
    }
  }, [serverFieldErrors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudentForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      studentId: formData.studentId.trim().toUpperCase(),
      address: formData.address.trim(),
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="alert alert-danger" role="alert">
          <div className="alert-content">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{serverError}</span>
          </div>
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="name">
            Full Name<span className="required-star">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-control ${errors.name ? 'has-error' : ''}`}
            placeholder="e.g., Aarav Sharma"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="studentId">
            Student ID<span className="required-star">*</span>
          </label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            className={`form-control ${errors.studentId ? 'has-error' : ''}`}
            placeholder="e.g., STU2026011"
            value={formData.studentId}
            onChange={handleChange}
          />
          {errors.studentId && <span className="field-error">{errors.studentId}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email Address<span className="required-star">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? 'has-error' : ''}`}
            placeholder="e.g., student@university.edu"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="phone">
            Phone Number<span className="required-star">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`form-control ${errors.phone ? 'has-error' : ''}`}
            placeholder="e.g., +91 98765 43210"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="department">
            Department<span className="required-star">*</span>
          </label>
          <select
            id="department"
            name="department"
            className={`form-control ${errors.department ? 'has-error' : ''}`}
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && <span className="field-error">{errors.department}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="academicYear">
            Academic Year<span className="required-star">*</span>
          </label>
          <select
            id="academicYear"
            name="academicYear"
            className={`form-control ${errors.academicYear ? 'has-error' : ''}`}
            value={formData.academicYear}
            onChange={handleChange}
          >
            <option value="">Select Academic Year</option>
            {ACADEMIC_YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          {errors.academicYear && <span className="field-error">{errors.academicYear}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="gender">
            Gender<span className="required-star">*</span>
          </label>
          <select
            id="gender"
            name="gender"
            className={`form-control ${errors.gender ? 'has-error' : ''}`}
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            {GENDERS.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
          {errors.gender && <span className="field-error">{errors.gender}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="status">
            Enrollment Status<span className="required-star">*</span>
          </label>
          <select
            id="status"
            name="status"
            className={`form-control ${errors.status ? 'has-error' : ''}`}
            value={formData.status}
            onChange={handleChange}
          >
            {ENROLLMENT_STATUSES.map((statusOption) => (
              <option key={statusOption} value={statusOption}>
                {statusOption}
              </option>
            ))}
          </select>
          {errors.status && <span className="field-error">{errors.status}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="address">
            Address<span className="required-star">*</span>
          </label>
          <textarea
            id="address"
            name="address"
            className={`form-control ${errors.address ? 'has-error' : ''}`}
            placeholder="Enter complete residential address"
            value={formData.address}
            onChange={handleChange}
          />
          {errors.address && <span className="field-error">{errors.address}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <Save size={16} />
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
