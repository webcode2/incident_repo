export const validateIncident = (req, res, next) => {
  const { description, userId } = req.body;

  if (!description || description.trim() === '') {
    return res.status(400).json({
      error: 'Description is required and cannot be empty'
    });
  }

  if (!userId || isNaN(parseInt(userId))) {
    return res.status(400).json({
      error: 'Valid userId is required'
    });
  }

  req.body.userId = parseInt(userId);
  next();
};


export const validateUpdateIncident = (req, res, next) => {
  const { description, userId } = req.body;

  if (description !== undefined && description.trim() === '') {
    return res.status(400).json({
      error: 'Description cannot be empty'
    });
  }

  if (userId !== undefined && isNaN(parseInt(userId))) {
    return res.status(400).json({
      error: 'UserId must be a valid number'
    });
  }

  if (userId !== undefined) {
    req.body.userId = parseInt(userId);
  }

  next();
};