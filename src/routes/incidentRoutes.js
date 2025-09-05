import express from 'express';
import {
  getAllIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  deleteIncident
} from '../controllers/incidentController.js';
import { uploadFiles } from '../middleware/upload.js';
import { validateIncident, validateUpdateIncident } from '../middleware/validation.js';

const router = express.Router();

// GET /api/incidents - Get all incidents
router.get('/', getAllIncidents);

// GET /api/incidents/:id - Get incident by ID
router.get('/:id', getIncidentById);

// POST /api/incidents - Create new incident
router.post('/', uploadFiles, validateIncident, createIncident);

// PUT /api/incidents/:id - Update incident
router.put('/:id', uploadFiles, validateUpdateIncident, updateIncident);

// DELETE /api/incidents/:id - Delete incident
router.delete('/:id', deleteIncident);

export default router;