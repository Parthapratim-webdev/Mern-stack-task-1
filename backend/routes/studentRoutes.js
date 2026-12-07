import express from 'express';
import {
  getStudents,
  getStudentStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/studentController.js';

const router = express.Router();

// Note: /stats must be registered before /:id so "stats" is not treated as an ID
router.get('/stats', getStudentStats);

router.route('/').get(getStudents).post(createStudent);

router
  .route('/:id')
  .get(getStudentById)
  .put(updateStudent)
  .delete(deleteStudent);

export default router;
