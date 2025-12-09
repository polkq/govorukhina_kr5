const API_BASE = '/api/events';

let currentPage = 1;
let currentType = '';

// Загрузить события при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
    loadEvents();
    // Устанавливаем сегодняшнюю дату по умолчанию в форме
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
});

// Загрузить все события
async function loadEvents() {
    const container = document.getElementById('eventsContainer');
    const messageDiv = document.getElementById('message');
    messageDiv.style.display = 'none';
    
    container.innerHTML = '<div class="loading">Загрузка событий...</div>';
    
    try {
        currentType = document.getElementById('filterType').value;
        const params = new URLSearchParams({
            page: currentPage,
            limit: 10
        });
        
        if (currentType) {
            params.append('type', currentType);
        }
        
        const response = await fetch(`${API_BASE}?${params.toString()}`);
        const data = await response.json();
        
        if (data.events && Array.isArray(data.events)) {
            displayEvents(data.events);
            displayPagination(data.pagination);
        } else if (data.error) {
            showError(data.error);
        } else {
            showError('Неверный формат ответа от сервера');
        }
    } catch (error) {
        showError('Ошибка сети: ' + error.message);
    }
}

// Отобразить события
function displayEvents(events) {
    const container = document.getElementById('eventsContainer');
    
    if (events.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>События не найдены</h3>
                <p>Создайте первое событие, используя кнопку "Создать событие"</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="events-list">
            ${events.map(event => createEventCard(event)).join('')}
        </div>
    `;
}

// Создать карточку события
function createEventCard(event) {
    const date = formatDate(event.date);
    const typeLabel = getTypeLabel(event.type);
    
    return `
        <div class="event-card" data-id="${event.id}">
            <h3>${escapeHtml(event.title)}</h3>
            <div class="description">${escapeHtml(event.description || 'Нет описания')}</div>
            <div class="meta">
                <div class="meta-item">
                    <strong>Тип:</strong>
                    <span class="type-badge">${escapeHtml(typeLabel)}</span>
                </div>
                <div class="meta-item">
                    <strong>Дата:</strong>
                    <span>${date}</span>
                </div>
                <div class="meta-item">
                    <strong>Автор:</strong>
                    <span>${escapeHtml(event.author || 'Не указан')}</span>
                </div>
            </div>
            <div class="actions">
                <button class="btn-danger" onclick="deleteEventById('${event.id}')">Удалить</button>
            </div>
        </div>
    `;
}

// Отобразить пагинацию
function displayPagination(pagination) {
    const paginationDiv = document.getElementById('pagination');
    
    if (!pagination || pagination.totalPages <= 1) {
        paginationDiv.style.display = 'none';
        return;
    }
    
    paginationDiv.style.display = 'flex';
    
    const prevDisabled = currentPage === 1 ? 'disabled' : '';
    const nextDisabled = currentPage >= pagination.totalPages ? 'disabled' : '';
    
    paginationDiv.innerHTML = `
        <button class="btn-secondary" ${prevDisabled} onclick="changePage(${currentPage - 1})" ${prevDisabled ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
            Назад
        </button>
        <span class="page-info">
            Страница ${currentPage} из ${pagination.totalPages} (Всего: ${pagination.total})
        </span>
        <button class="btn-secondary" ${nextDisabled} onclick="changePage(${currentPage + 1})" ${nextDisabled ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
            Вперед
        </button>
    `;
}

// Изменить страницу
function changePage(page) {
    currentPage = page;
    loadEvents();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Создать событие
async function createEvent(e) {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    messageDiv.style.display = 'none';
    
    const eventData = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        type: document.getElementById('type').value,
        date: document.getElementById('date').value,
        author: document.getElementById('author').value.trim() || undefined
    };
    
    // Валидация
    if (!eventData.title || !eventData.description || !eventData.type || !eventData.date) {
        showError('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    try {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(eventData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showSuccess('Событие успешно создано!');
            document.getElementById('eventForm').reset();
            // Устанавливаем сегодняшнюю дату по умолчанию
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('date').value = today;
            toggleCreateForm();
            currentPage = 1; // Возвращаемся на первую страницу
            loadEvents();
        } else {
            const errorMsg = data.error || data.message || 'Ошибка при создании события';
            showError(errorMsg);
        }
    } catch (error) {
        showError('Ошибка сети: ' + error.message);
    }
}

// Удалить событие
async function deleteEventById(id) {
    if (!confirm('Вы уверены, что хотите удалить это событие?')) {
        return;
    }
    
    const messageDiv = document.getElementById('message');
    messageDiv.style.display = 'none';
    
    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (response.ok || data.message) {
            showSuccess('Событие успешно удалено!');
            loadEvents();
        } else {
            const errorMsg = data.error || data.message || 'Ошибка при удалении события';
            showError(errorMsg);
        }
    } catch (error) {
        showError('Ошибка сети: ' + error.message);
    }
}

// Показать/скрыть форму создания
function toggleCreateForm() {
    const form = document.getElementById('createForm');
    if (form.style.display === 'none' || !form.style.display) {
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        form.style.display = 'none';
    }
}

// Показать сообщение об ошибке
function showError(message) {
    const messageDiv = document.getElementById('message');
    messageDiv.className = 'message error';
    messageDiv.textContent = message;
    messageDiv.style.display = 'block';
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Показать сообщение об успехе
function showSuccess(message) {
    const messageDiv = document.getElementById('message');
    messageDiv.className = 'message success';
    messageDiv.textContent = message;
    messageDiv.style.display = 'block';
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

// Получить метку типа события
function getTypeLabel(type) {
    const labels = {
        'project': 'Проект',
        'meeting': 'Встреча',
        'release': 'Релиз',
        'other': 'Другое'
    };
    return labels[type] || type;
}

// Форматировать дату
function formatDate(dateString) {
    if (!dateString) return 'Не указана';
    
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            // Если это не ISO формат, попробуем YYYY-MM-DD
            const parts = dateString.split('-');
            if (parts.length === 3) {
                return `${parts[2]}.${parts[1]}.${parts[0]}`;
            }
            return dateString;
        }
        
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    } catch (e) {
        return dateString;
    }
}

// Экранирование HTML
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
