export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
];

export const ACADEMIC_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export const GENDERS = ['Male', 'Female', 'Other'];

export const ENROLLMENT_STATUSES = ['Active', 'Inactive', 'Graduated', 'On Leave'];

export const INITIAL_STUDENT_FORM = {
  name: '',
  email: '',
  phone: '',
  studentId: '',
  department: '',
  academicYear: '',
  gender: '',
  address: '',
  status: 'Active',
};

export const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'Active':
      return 'active';
    case 'On Leave':
      return 'on-leave';
    case 'Graduated':
      return 'graduated';
    case 'Inactive':
    default:
      return 'inactive';
  }
};

export const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const validateStudentForm = (values) => {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = 'Full name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  if (!values.email?.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.phone?.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[+]?[\d\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (7–20 digits).';
  }

  if (!values.studentId?.trim()) {
    errors.studentId = 'Student ID is required.';
  } else if (values.studentId.trim().length < 3) {
    errors.studentId = 'Student ID must be at least 3 characters.';
  }

  if (!values.department) {
    errors.department = 'Please select a department.';
  }

  if (!values.academicYear) {
    errors.academicYear = 'Please select an academic year.';
  }

  if (!values.gender) {
    errors.gender = 'Please select a gender.';
  }

  if (!values.address?.trim()) {
    errors.address = 'Address is required.';
  } else if (values.address.trim().length < 5) {
    errors.address = 'Address must be at least 5 characters.';
  }

  if (!values.status) {
    errors.status = 'Please select an enrollment status.';
  }

  return errors;
};
