const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');
const { validateEvent } = require('../middleware/validator');

// GET /api/events - получить все события (с query параметрами для фильтрации и пагинации)
router.get('/', eventsController.getAllEvents);

// GET /api/events/:id - получить событие по ID (req.params)
router.get('/:id', eventsController.getEventById);

// POST /api/events - создать новое событие
router.post('/', validateEvent, eventsController.createEvent);

// PUT /api/events/:id - обновить событие
router.put('/:id', validateEvent, eventsController.updateEvent);

// DELETE /api/events/:id - удалить событие
router.delete('/:id', eventsController.deleteEvent);

module.exports = router;
