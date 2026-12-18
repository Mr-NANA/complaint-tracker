// routes/complaintRoutes.js
// Defines API routes for complaint operations
const express = require('express');
const router = express.Router();
const { getComplaints, createComplaint } = require('../controllers/complaintController');

// GET all complaints
router.route('/').get(getComplaints);

// POST a new complaint
router.route('/').post(createComplaint);

module.exports = router;