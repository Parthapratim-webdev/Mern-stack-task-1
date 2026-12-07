import mongoose from 'mongoose';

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

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        /^[+]?[\d\s()-]{7,20}$/,
        'Please provide a valid phone number (7–20 digits)',
      ],
    },
    studentId: {
      type: String,
      required: [true, 'Student ID is required'],
      unique: true,
      trim: true,
      uppercase: true,
      minlength: [3, 'Student ID must be at least 3 characters'],
      maxlength: [30, 'Student ID cannot exceed 30 characters'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: {
        values: DEPARTMENTS,
        message: `Department must be one of: ${DEPARTMENTS.join(', ')}`,
      },
    },
    academicYear: {
      type: String,
      required: [true, 'Academic year is required'],
      enum: {
        values: ACADEMIC_YEARS,
        message: `Academic year must be one of: ${ACADEMIC_YEARS.join(', ')}`,
      },
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: {
        values: GENDERS,
        message: `Gender must be one of: ${GENDERS.join(', ')}`,
      },
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
      minlength: [5, 'Address must be at least 5 characters'],
      maxlength: [300, 'Address cannot exceed 300 characters'],
    },
    status: {
      type: String,
      required: [true, 'Enrollment status is required'],
      enum: {
        values: ENROLLMENT_STATUSES,
        message: `Status must be one of: ${ENROLLMENT_STATUSES.join(', ')}`,
      },
      default: 'Active',
    },
  },
  {
    collection: 'students',
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

studentSchema.index({ name: 'text', email: 'text', studentId: 'text' });

const Student = mongoose.model('Student', studentSchema);

export default Student;
