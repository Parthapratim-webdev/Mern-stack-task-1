import mongoose from 'mongoose';
import Student, { DEPARTMENTS } from '../models/Student.js';

/**
 * Helper to build a safe operational error with an HTTP status code.
 */
const createError = (message, statusCode, fieldErrors) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  err.isOperational = true;
  if (fieldErrors) {
    err.fieldErrors = fieldErrors;
  }
  return err;
};

/**
 * Ensure MongoDB is currently connected before running queries.
 */
const ensureDbConnected = () => {
  if (mongoose.connection.readyState !== 1) {
    throw createError(
      'Database connection is not active. Please ensure MongoDB is running.',
      503
    );
  }
};

/**
 * Extract only allowed student fields from request body.
 */
const pickStudentPayload = (body = {}) => ({
  name: body.name,
  email: body.email,
  phone: body.phone,
  studentId: body.studentId,
  department: body.department,
  academicYear: body.academicYear,
  gender: body.gender,
  address: body.address,
  status: body.status,
});

/**
 * @desc    Fetch all students with optional search, department/status filters, and pagination
 * @route   GET /api/students
 * @access  Public
 */
export const getStudents = async (req, res, next) => {
  try {
    ensureDbConnected();

    const { search = '', department = '', status = '', page, limit } = req.query;

    const filter = {};

    if (search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { name: regex },
        { email: regex },
        { studentId: regex },
        { department: regex },
        { phone: regex },
      ];
    }

    if (department && department !== 'All') {
      filter.department = department;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    const total = await Student.countDocuments(filter);

    const hasPagination = page !== undefined || limit !== undefined;
    const parsedPage = Math.max(1, parseInt(page, 10) || 1);
    const parsedLimit = hasPagination
      ? Math.min(100, Math.max(1, parseInt(limit, 10) || 8))
      : total || 100;

    const query = Student.find(filter).sort({ createdAt: -1 });

    if (hasPagination) {
      query.skip((parsedPage - 1) * parsedLimit).limit(parsedLimit);
    }

    const students = await query.lean();

    res.status(200).json({
      success: true,
      count: students.length,
      total,
      data: students,
      pagination: {
        total,
        page: parsedPage,
        limit: parsedLimit,
        totalPages: hasPagination ? Math.max(1, Math.ceil(total / parsedLimit)) : 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch aggregated dashboard statistics directly from MongoDB
 * @route   GET /api/students/stats
 * @access  Public
 */
export const getStudentStats = async (req, res, next) => {
  try {
    ensureDbConnected();

    const [
      totalStudents,
      computerScienceStudents,
      activeStudents,
      distinctDepartments,
      departmentAggregation,
      statusAggregation,
      recentStudents,
    ] = await Promise.all([
      Student.countDocuments(),
      Student.countDocuments({ department: 'Computer Science' }),
      Student.countDocuments({ status: 'Active' }),
      Student.distinct('department'),
      Student.aggregate([
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Student.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Student.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    const departmentCounts = DEPARTMENTS.map((dept) => {
      const found = departmentAggregation.find((item) => item._id === dept);
      return {
        department: dept,
        count: found ? found.count : 0,
      };
    });

    const statusCounts = statusAggregation.map((item) => ({
      status: item._id,
      count: item.count,
    }));

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        computerScienceStudents,
        activeStudents,
        totalDepartments: distinctDepartments.length,
        availableDepartmentsCount: DEPARTMENTS.length,
        departmentBreakdown: departmentCounts,
        statusBreakdown: statusCounts,
        recentStudents,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch a single student by MongoDB ID
 * @route   GET /api/students/:id
 * @access  Public
 */
export const getStudentById = async (req, res, next) => {
  try {
    ensureDbConnected();

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createError('Invalid student ID format.', 400));
    }

    const student = await Student.findById(id).lean();
    if (!student) {
      return next(createError('Student record not found.', 404));
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new student record
 * @route   POST /api/students
 * @access  Public
 */
export const createStudent = async (req, res, next) => {
  try {
    ensureDbConnected();

    const payload = pickStudentPayload(req.body);

    // Pre-check duplicates to provide crisp field-specific feedback
    const normalizedEmail = payload.email?.trim().toLowerCase();
    const normalizedStudentId = payload.studentId?.trim().toUpperCase();

    if (normalizedEmail) {
      const existingEmail = await Student.findOne({ email: normalizedEmail }).lean();
      if (existingEmail) {
        return next(
          createError('A student with this email address already exists.', 409, {
            email: 'A student with this email address already exists.',
          })
        );
      }
    }

    if (normalizedStudentId) {
      const existingId = await Student.findOne({ studentId: normalizedStudentId }).lean();
      if (existingId) {
        return next(
          createError('A student with this Student ID already exists.', 409, {
            studentId: 'A student with this Student ID already exists.',
          })
        );
      }
    }

    const student = await Student.create(payload);

    res.status(201).json({
      success: true,
      message: 'Student registered successfully.',
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing student record
 * @route   PUT /api/students/:id
 * @access  Public
 */
export const updateStudent = async (req, res, next) => {
  try {
    ensureDbConnected();

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createError('Invalid student ID format.', 400));
    }

    const existingStudent = await Student.findById(id);
    if (!existingStudent) {
      return next(createError('Student record not found.', 404));
    }

    const payload = pickStudentPayload(req.body);

    // Check email / studentId uniqueness excluding current record
    if (payload.email) {
      const duplicateEmail = await Student.findOne({
        email: payload.email.trim().toLowerCase(),
        _id: { $ne: id },
      }).lean();
      if (duplicateEmail) {
        return next(
          createError('A student with this email address already exists.', 409, {
            email: 'A student with this email address already exists.',
          })
        );
      }
    }

    if (payload.studentId) {
      const duplicateStudentId = await Student.findOne({
        studentId: payload.studentId.trim().toUpperCase(),
        _id: { $ne: id },
      }).lean();
      if (duplicateStudentId) {
        return next(
          createError('A student with this Student ID already exists.', 409, {
            studentId: 'A student with this Student ID already exists.',
          })
        );
      }
    }

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined) {
        existingStudent[key] = value;
      }
    });

    const updatedStudent = await existingStudent.save();

    res.status(200).json({
      success: true,
      message: 'Student information updated successfully.',
      data: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a student record
 * @route   DELETE /api/students/:id
 * @access  Public
 */
export const deleteStudent = async (req, res, next) => {
  try {
    ensureDbConnected();

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createError('Invalid student ID format.', 400));
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return next(createError('Student record not found.', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Student record deleted successfully.',
      data: { id: deletedStudent._id },
    });
  } catch (error) {
    next(error);
  }
};
