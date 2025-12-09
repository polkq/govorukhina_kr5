const express = require('express');
const path = require('path');
const eventsRoutes = require('./routes/events');
const { requestLogger } = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON и URL-encoded данных
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Кастомный middleware для логирования запросов
app.use(requestLogger);

// Раздача статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Маршруты API
app.use('/api/events', eventsRoutes);

// Корневой маршрут
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Обработка 404
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
