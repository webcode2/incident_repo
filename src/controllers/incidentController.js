import { db } from '../db/connection.js';
import { incidents } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';

// Get all incidents
export const getAllIncidents = async (req, res) => {
  try {
    const allIncidents = await db.select().from(incidents);
    res.json({
      success: true,
      data: allIncidents
    });
  } catch (error) {
    console.error('Error fetching incidents:', error);
    res.status(500).json({
      error: 'Failed to fetch incidents'
    });
  }
};

// Get incident by ID
export const getIncidentById = async (req, res) => {
  try {
    const { id } = req.params;
    const incident = await db.select().from(incidents).where(eq(incidents.id, parseInt(id)));
    
    if (incident.length === 0) {
      return res.status(404).json({
        error: 'Incident not found'
      });
    }

    res.json({
      success: true,
      data: incident[0]
    });
  } catch (error) {
    console.error('Error fetching incident:', error);
    res.status(500).json({
      error: 'Failed to fetch incident'
    });
  }
};

// Create new incident
export const createIncident = async (req, res) => {
  try {
    const { description, userId } = req.body;
    const files = req.files;
    
    let imgURL = null;
    let videoURL = null;

    // Handle uploaded files
    if (files) {
      if (files.image && files.image[0]) {
        imgURL = `/uploads/${files.image[0].filename}`;
      }
      if (files.video && files.video[0]) {
        videoURL = `/uploads/${files.video[0].filename}`;
      }
    }

    const newIncident = await db.insert(incidents).values({
      description,
      userId,
      imgURL,
      videoURL,
      date: new Date()
    }).returning();

    res.status(201).json({
      success: true,
      message: 'Incident created successfully',
      data: newIncident[0]
    });
  } catch (error) {
    console.error('Error creating incident:', error);
    res.status(500).json({
      error: 'Failed to create incident'
    });
  }
};

// Update incident
export const updateIncident = async (req, res) => {
  try {
    const { id } = req.params;
    const { description, userId } = req.body;
    const files = req.files;

    // Check if incident exists
    const existingIncident = await db.select().from(incidents).where(eq(incidents.id, parseInt(id)));
    
    if (existingIncident.length === 0) {
      return res.status(404).json({
        error: 'Incident not found'
      });
    }

    const updateData = {
      updatedAt: new Date()
    };

    if (description !== undefined) {
      updateData.description = description;
    }
    if (userId !== undefined) {
      updateData.userId = userId;
    }

    // Handle file updates
    if (files) {
      if (files.image && files.image[0]) {
        // Remove old image if exists
        if (existingIncident[0].imgURL) {
          const oldImagePath = path.join(process.cwd(), existingIncident[0].imgURL);
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
        updateData.imgURL = `/uploads/${files.image[0].filename}`;
      }
      
      if (files.video && files.video[0]) {
        // Remove old video if exists
        if (existingIncident[0].videoURL) {
          const oldVideoPath = path.join(process.cwd(), existingIncident[0].videoURL);
          if (fs.existsSync(oldVideoPath)) {
            fs.unlinkSync(oldVideoPath);
          }
        }
        updateData.videoURL = `/uploads/${files.video[0].filename}`;
      }
    }

    const updatedIncident = await db.update(incidents)
      .set(updateData)
      .where(eq(incidents.id, parseInt(id)))
      .returning();

    res.json({
      success: true,
      message: 'Incident updated successfully',
      data: updatedIncident[0]
    });
  } catch (error) {
    console.error('Error updating incident:', error);
    res.status(500).json({
      error: 'Failed to update incident'
    });
  }
};

// Delete incident
export const deleteIncident = async (req, res) => {
  try {
    const { id } = req.params;

    // Get incident to remove associated files
    const incidentToDelete = await db.select().from(incidents).where(eq(incidents.id, parseInt(id)));
    
    if (incidentToDelete.length === 0) {
      return res.status(404).json({
        error: 'Incident not found'
      });
    }

    const incident = incidentToDelete[0];

    // Remove associated files
    if (incident.imgURL) {
      const imagePath = path.join(process.cwd(), incident.imgURL);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    if (incident.videoURL) {
      const videoPath = path.join(process.cwd(), incident.videoURL);
      if (fs.existsSync(videoPath)) {
        fs.unlinkSync(videoPath);
      }
    }

    // Delete from database
    await db.delete(incidents).where(eq(incidents.id, parseInt(id)));

    res.json({
      success: true,
      message: 'Incident deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting incident:', error);
    res.status(500).json({
      error: 'Failed to delete incident'
    });
  }
};