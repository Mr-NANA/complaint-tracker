const express = require('express');
const {
  getComplaints,
  createComplaint,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.route('/')
  .get(getComplaints)
  .post(authorize('student'), createComplaint);
router.patch('/:id/status', authorize('admin'), updateComplaintStatus);
router.route('/:id')
  .get(getComplaintById)
  .delete(deleteComplaint);

module.exports = router;
