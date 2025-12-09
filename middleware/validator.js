// Middleware для валидации данных события
const validateEvent = (req, res, next) => {
  const { title, description, type, date } = req.body;
  const errors = [];
  
  // Валидация для POST и PUT запросов
  if (req.method === 'POST' || req.method === 'PUT') {
    if (!title || title.trim().length === 0) {
      errors.push('Поле "title" обязательно и не может быть пустым');
    }
    
    if (!description || description.trim().length === 0) {
      errors.push('Поле "description" обязательно и не может быть пустым');
    }
    
    if (!type || !['project', 'meeting', 'release', 'other'].includes(type)) {
      errors.push('Поле "type" обязательно и должно быть одним из: project, meeting, release, other');
    }
    
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.push('Поле "date" обязательно и должно быть в формате YYYY-MM-DD');
    }
    
    if (title && title.length > 200) {
      errors.push('Поле "title" не может быть длиннее 200 символов');
    }
    
    if (description && description.length > 1000) {
      errors.push('Поле "description" не может быть длиннее 1000 символов');
    }
  }
  
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Ошибка валидации',
      details: errors
    });
  }
  
  next();
};

module.exports = { validateEvent };
