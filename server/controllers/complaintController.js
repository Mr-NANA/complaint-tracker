const mongoose = require('mongoose');
const Complaint = require('../models/complaintModel');

const categories = ['Academic', 'Facilities', 'IT', 'Administration', 'Other'];
const priorities = ['low', 'medium', 'high'];
const statuses = ['open', 'in-progress', 'resolved', 'closed'];

const getOwnerId = (complaint) => complaint.createdBy || complaint.studentId;
const isOwner = (complaint, userId) => getOwnerId(complaint)?.equals(userId);

const findComplaint = async (id) => {
  if (!mongoose.isValidObjectId(id)) return null;
  return Complaint.findById(id);
};

const getComplaints = async (req, res) => {
  const filters = {};
  const allowedFilters = { status: statuses, category: categories, priority: priorities };

  for (const [field, values] of Object.entries(allowedFilters)) {
    if (req.query[field] !== undefined) {
      if (!values.includes(req.query[field])) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${field} filter`
        });
      }
      filters[field] = req.query[field];
    }
  }

  if (req.user.role !== 'admin') {
    filters.$or = [{ createdBy: req.user._id }, { studentId: req.user._id }];
  }

  const complaints = await Complaint.find(filters).sort({ createdAt: -1 });
  return res.json({ success: true, complaints });
};

const createComplaint = async (req, res) => {
  const { title, description, category, priority } = req.body;
  const errors = [];

  if (typeof title !== 'string' || !title.trim() || title.trim().length > 120) {
    errors.push('Title is required and must be at most 120 characters');
  }
  if (typeof description !== 'string' || !description.trim() || description.trim().length > 5000) {
    errors.push('Description is required and must be at most 5000 characters');
  }
  if (!categories.includes(category)) errors.push('Valid category is required');
  if (!priorities.includes(priority)) errors.push('Valid priority is required');
  if (errors.length) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const complaint = await Complaint.create({
    title: title.trim(),
    description: description.trim(),
    category,
    priority,
    status: 'open',
    createdBy: req.user._id,
    studentId: req.user._id
  });
  return res.status(201).json({ success: true, complaint });
};

const getComplaintById = async (req, res) => {
  const complaint = await findComplaint(req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }
  if (req.user.role !== 'admin' && !isOwner(complaint, req.user._id)) {
    return res.status(403).json({ success: false, message: 'You do not have permission to view this complaint' });
  }
  return res.json({ success: true, complaint });
};

const updateComplaintStatus = async (req, res) => {
  const { status } = req.body;
  if (!statuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Valid status is required' });
  }

  const complaint = await findComplaint(req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  complaint.status = status;
  await complaint.save();
  return res.json({ success: true, complaint });
};

const deleteComplaint = async (req, res) => {
  const complaint = await findComplaint(req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  if (req.user.role !== 'admin') {
    if (!isOwner(complaint, req.user._id)) {
      return res.status(403).json({ success: false, message: 'You do not have permission to delete this complaint' });
    }
    if (complaint.status !== 'open') {
      return res.status(403).json({ success: false, message: 'Only open complaints can be deleted' });
    }
  }

  await complaint.deleteOne();
  return res.json({ success: true, message: 'Complaint deleted successfully' });
};

module.exports = {
  getComplaints,
  createComplaint,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint
};
