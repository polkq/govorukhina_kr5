// In-memory хранилище событий
let events = [
  {
    id: '1',
    title: 'Запуск нового проекта',
    description: 'Начало разработки веб-приложения',
    type: 'project',
    date: '2024-01-15',
    author: 'Иван Иванов',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Встреча команды',
    description: 'Планирование спринта на следующую неделю',
    type: 'meeting',
    date: '2024-01-20',
    author: 'Мария Петрова',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Релиз версии 1.0',
    description: 'Публикация первой версии продукта',
    type: 'release',
    date: '2024-02-01',
    author: 'Алексей Сидоров',
    createdAt: new Date().toISOString()
  }
];

let nextId = 4;

// Получить все события с фильтрацией и пагинацией
function getAllEvents({ page = 1, limit = 10, type, date }) {
  let filteredEvents = [...events];
  
  // Фильтрация по типу
  if (type) {
    filteredEvents = filteredEvents.filter(event => event.type === type);
  }
  
  // Фильтрация по дате
  if (date) {
    filteredEvents = filteredEvents.filter(event => event.date === date);
  }
  
  // Сортировка по дате создания (новые первыми)
  filteredEvents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  // Пагинация
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  return filteredEvents.slice(startIndex, endIndex);
}

// Получить общее количество событий
function getTotalCount() {
  return events.length;
}

// Получить событие по ID
function getEventById(id) {
  return events.find(event => event.id === id);
}

// Создать новое событие
function createEvent(eventData) {
  const newEvent = {
    id: String(nextId++),
    title: eventData.title,
    description: eventData.description,
    type: eventData.type,
    date: eventData.date,
    author: eventData.author || 'Анонимный пользователь',
    createdAt: new Date().toISOString()
  };
  
  events.push(newEvent);
  return newEvent;
}

// Обновить событие
function updateEvent(id, eventData) {
  const eventIndex = events.findIndex(event => event.id === id);
  
  if (eventIndex === -1) {
    return null;
  }
  
  events[eventIndex] = {
    ...events[eventIndex],
    ...eventData,
    id: events[eventIndex].id, // ID не изменяется
    createdAt: events[eventIndex].createdAt // Дата создания не изменяется
  };
  
  return events[eventIndex];
}

// Удалить событие
function deleteEvent(id) {
  const eventIndex = events.findIndex(event => event.id === id);
  
  if (eventIndex === -1) {
    return false;
  }
  
  events.splice(eventIndex, 1);
  return true;
}

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getTotalCount
};
