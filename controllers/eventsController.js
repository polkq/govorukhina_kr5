const eventsService = require('../services/eventsService');

// GET /api/events - получить все события
exports.getAllEvents = (req, res) => {
  try {
    // Работа с query параметрами для фильтрации и пагинации
    const { page = 1, limit = 10, type, date } = req.query;
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    
    // Получаем события с фильтрацией и пагинацией через сервис
    const events = eventsService.getAllEvents({
      page: pageNum,
      limit: limitNum,
      type,
      date
    });
    
    const total = eventsService.getTotalCount();
    
    res.json({
      success: true,
      events: events,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Ошибка при получении событий', message: error.message });
  }
};

// GET /api/events/:id - получить событие по ID
exports.getEventById = (req, res) => {
  try {
    const { id } = req.params; // Работа с req.params
    const event = eventsService.getEventById(id);
    
    if (!event) {
      return res.status(404).json({ success: false, error: 'Событие не найдено' });
    }
    
    res.json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Ошибка при получении события', message: error.message });
  }
};

// POST /api/events - создать новое событие
exports.createEvent = (req, res) => {
  try {
    const eventData = req.body; // Данные из тела запроса
    const newEvent = eventsService.createEvent(eventData);
    res.status(201).json({ success: true, data: newEvent, message: 'Событие успешно создано' });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Ошибка при создании события', message: error.message });
  }
};

// PUT /api/events/:id - обновить событие
exports.updateEvent = (req, res) => {
  try {
    const { id } = req.params; // req.params для ID
    const eventData = req.body; // req.body для данных обновления
    const updatedEvent = eventsService.updateEvent(id, eventData);
    
    if (!updatedEvent) {
      return res.status(404).json({ success: false, error: 'Событие не найдено' });
    }
    
    res.json({ success: true, data: updatedEvent, message: 'Событие успешно обновлено' });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Ошибка при обновлении события', message: error.message });
  }
};

// DELETE /api/events/:id - удалить событие
exports.deleteEvent = (req, res) => {
  try {
    const { id } = req.params; // req.params для ID
    const deleted = eventsService.deleteEvent(id);
    
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Событие не найдено' });
    }
    
    res.json({ success: true, message: 'Событие успешно удалено' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Ошибка при удалении события', message: error.message });
  }
};
