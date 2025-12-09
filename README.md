# Лента событий - Express.js API

Полноценное Express.js приложение для управления лентой событий, разработанное в рамках контрольной работы.

## 📋 Описание

Приложение предоставляет RESTful API для создания, чтения, обновления и удаления событий. Реализованы все требования контрольной работы, включая работу с маршрутами, middleware, статическими файлами и модульной архитектурой.

## 🚀 Возможности

- ✅ Базовый Express-сервер
- ✅ RESTful API с маршрутами GET, POST, PUT, DELETE
- ✅ Работа с параметрами (`req.params`) и query-параметрами (`req.query`)
- ✅ Обработка JSON и URL-encoded данных
- ✅ Кастомные middleware (логирование, валидация)
- ✅ Раздача статических файлов
- ✅ Модульная архитектура (routes + controllers + services)
- ✅ Пагинация и фильтрация событий
- ✅ Валидация данных

## 📁 Структура проекта

```
govorukhina_kr5/
├── server.js                 # Основной файл сервера
├── routes/
│   └── events.js            # Маршруты для событий
├── controllers/
│   └── eventsController.js  # Контроллеры для обработки запросов
├── services/
│   └── eventsService.js     # Бизнес-логика и работа с данными
├── middleware/
│   ├── logger.js            # Middleware для логирования запросов
│   └── validator.js         # Middleware для валидации данных
├── public/
│   ├── index.html           # Главная страница
│   ├── styles.css           # Стили
│   └── script.js            # Клиентский JavaScript
├── package.json
└── README.md
```

## 🛠️ Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск сервера

```bash
npm start
```

Сервер запустится на `http://localhost:3000`

### 3. Запуск в режиме разработки (с nodemon)

```bash
npm run dev
```

## 📡 API Эндпоинты

### GET /api/events
Получить все события с поддержкой пагинации и фильтрации.

**Query параметры:**
- `page` - номер страницы (по умолчанию: 1)
- `limit` - количество событий на странице (по умолчанию: 10)
- `type` - фильтр по типу события (project, meeting, release, other)
- `date` - фильтр по дате (формат: YYYY-MM-DD)

**Пример:**
```bash
GET /api/events?page=1&limit=5&type=project
```

**Ответ:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 10
  }
}
```

### GET /api/events/:id
Получить событие по ID.

**Пример:**
```bash
GET /api/events/1
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Запуск нового проекта",
    "description": "Начало разработки веб-приложения",
    "type": "project",
    "date": "2024-01-15",
    "author": "Иван Иванов",
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

### POST /api/events
Создать новое событие.

**Тело запроса:**
```json
{
  "title": "Новое событие",
  "description": "Описание события",
  "type": "project",
  "date": "2024-01-20",
  "author": "Имя автора"
}
```

**Ответ:**
```json
{
  "success": true,
  "data": {...},
  "message": "Событие успешно создано"
}
```

### PUT /api/events/:id
Обновить существующее событие.

**Пример:**
```bash
PUT /api/events/1
```

**Тело запроса:** (те же поля, что и в POST)

### DELETE /api/events/:id
Удалить событие.

**Пример:**
```bash
DELETE /api/events/1
```

**Ответ:**
```json
{
  "success": true,
  "message": "Событие успешно удалено"
}
```

## 🎯 Реализованные требования

### ✅ Базовый Express-сервер
- Сервер настроен в `server.js`
- Порт настраивается через переменную окружения или по умолчанию 3000

### ✅ Маршруты
- GET `/api/events` - получение всех событий
- GET `/api/events/:id` - получение события по ID
- POST `/api/events` - создание события
- PUT `/api/events/:id` - обновление события
- DELETE `/api/events/:id` - удаление события

### ✅ Работа с параметрами
- `req.params` - используется для получения ID события (`/api/events/:id`)
- `req.query` - используется для пагинации и фильтрации (`?page=1&limit=10&type=project`)

### ✅ Обработка тела запроса
- `express.json()` - для парсинга JSON
- `express.urlencoded()` - для парсинга URL-encoded данных

### ✅ Кастомные middleware
1. **requestLogger** (`middleware/logger.js`) - логирует все входящие запросы с информацией о методе, URL, IP, параметрах и теле запроса
2. **validateEvent** (`middleware/validator.js`) - валидирует данные события перед созданием/обновлением

### ✅ Раздача статических файлов
- Настроена через `express.static('public')`
- Статические файлы доступны из корня сервера

### ✅ Модульная архитектура
- **Routes** (`routes/events.js`) - определение маршрутов
- **Controllers** (`controllers/eventsController.js`) - обработка запросов и ответов
- **Services** (`services/eventsService.js`) - бизнес-логика и работа с данными
- **Middleware** - отдельные модули для middleware

## 🧪 Тестирование

### Использование curl

```bash
# Получить все события
curl http://localhost:3000/api/events

# Получить событие по ID
curl http://localhost:3000/api/events/1

# Создать событие
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Тестовое событие",
    "description": "Описание",
    "type": "project",
    "date": "2024-01-20"
  }'

# Обновить событие
curl -X PUT http://localhost:3000/api/events/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Обновленное название"
  }'

# Удалить событие
curl -X DELETE http://localhost:3000/api/events/1
```

### Использование веб-интерфейса

Откройте `http://localhost:3000` в браузере для доступа к веб-интерфейсу с возможностью тестирования API.

## 📸 Скриншоты

### Тестирование API в Postman

#### GET /api/events - Получение всех событий
![Получение всех событий](screenshots/get_events.png)

#### GET /api/events/:id - Получение события по ID
![Получение события по ID](screenshots/get_event_by_id.png)

#### POST /api/events - Создание нового события
![Создание события](screenshots/create_event.png)

#### PUT /api/events/:id - Обновление события
![Обновление события](screenshots/update_event.png)

#### DELETE /api/events/:id - Удаление события
![Удаление события](screenshots/delete_event.png)

### Веб-интерфейс

#### Главная страница
![Главная страница](screenshots/main_page.png)

#### Создание события на сайте
![Создание события на сайте](screenshots/create.png)

## 🔧 Технологии

- **Node.js** - среда выполнения
- **Express.js** - веб-фреймворк
- **Vanilla JavaScript** - клиентская часть