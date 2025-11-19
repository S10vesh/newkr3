// Фильтрация проектов
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.btn-group .btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем активный класс и состояние у всех кнопок
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            
            // Добавляем активный класс и состояние текущей кнопке
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            const filter = this.getAttribute('data-filter');
            
            projectItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.setAttribute('aria-hidden', 'false');
                } else {
                    item.style.display = 'none';
                    item.setAttribute('aria-hidden', 'true');
                }
            });

            // Обновляем live region для скринридеров
            const statusMessage = `Показаны проекты: ${this.textContent}`;
            updateFilterStatus(statusMessage);
        });
    });

    // Функция для обновления статуса фильтрации
    function updateFilterStatus(message) {
        let statusElement = document.getElementById('filter-status');
        if (!statusElement) {
            statusElement = document.createElement('div');
            statusElement.id = 'filter-status';
            statusElement.className = 'sr-only';
            statusElement.setAttribute('aria-live', 'polite');
            statusElement.setAttribute('aria-atomic', 'true');
            document.querySelector('.btn-group').appendChild(statusElement);
        }
        statusElement.textContent = message;
    }
});