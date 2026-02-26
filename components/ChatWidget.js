/**
 * Chat Widget Component - виджет чата с ботом
 */
export class ChatWidget {
    constructor(options = {}) {
        this.options = {
            position: options.position || 'bottom-right',
            botName: options.botName || 'Помощник',
            placeholder: options.placeholder || 'Введите ваш вопрос...',
            ...options
        };
        
        this.isOpen = false;
        this.messages = [];
        this.container = null;
        this.chatWindow = null;
        this.messagesContainer = null;
        this.inputField = null;
        
        this.init();
    }

    init() {
        // Ждём, пока DOM будет готов
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.createWidget();
                this.attachEventListeners();
                this.loadHistory();
            });
        } else {
            this.createWidget();
            this.attachEventListeners();
            this.loadHistory();
        }
    }

    createWidget() {
        // Проверяем, что body существует
        if (!document.body) {
            console.error('ChatWidget: document.body не найден');
            return;
        }
        
        // Создаём контейнер виджета
        this.container = document.createElement('div');
        this.container.className = `chat-widget chat-widget--${this.options.position}`;
        
        // Кнопка для открытия чата
        const toggleButton = document.createElement('button');
        toggleButton.className = 'chat-widget__toggle';
        toggleButton.setAttribute('aria-label', 'Открыть чат');
        toggleButton.innerHTML = `
            <span class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
            </span>
        `;
        
        // Окно чата
        this.chatWindow = document.createElement('div');
        this.chatWindow.className = 'chat-widget__window';
        this.chatWindow.innerHTML = `
            <div class="chat-widget__header">
                <div class="chat-widget__header-info">
                    <span class="chat-widget__bot-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                    </span>
                    <div>
                        <h3 class="chat-widget__bot-name">${this.options.botName}</h3>
                        <span class="chat-widget__status">Онлайн</span>
                    </div>
                </div>
                <button class="chat-widget__close" aria-label="Закрыть чат">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
            <div class="chat-widget__messages" role="log" aria-live="polite">
                ${this.getWelcomeMessage()}
            </div>
            <div class="chat-widget__input-container">
                <input 
                    type="text" 
                    class="chat-widget__input" 
                    placeholder="${this.options.placeholder}"
                    aria-label="Введите сообщение"
                />
                <button class="chat-widget__send" aria-label="Отправить сообщение">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                </button>
            </div>
        `;
        
        this.container.appendChild(toggleButton);
        this.container.appendChild(this.chatWindow);
        
        // Сохраняем ссылки на элементы
        this.messagesContainer = this.chatWindow.querySelector('.chat-widget__messages');
        this.inputField = this.chatWindow.querySelector('.chat-widget__input');
        
        // Добавляем в body
        try {
            document.body.appendChild(this.container);
            console.log('ChatWidget: Виджет успешно добавлен на страницу');
        } catch (error) {
            console.error('ChatWidget: Ошибка при добавлении виджета:', error);
        }
    }

    getWelcomeMessage() {
        return `
            <div class="chat-widget__message chat-widget__message--bot">
                <div class="chat-widget__message-content">
                    <p>Привет! Я помогу вам с вопросами о генераторе цветовых палитр. Что вас интересует?</p>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        const toggleButton = this.container.querySelector('.chat-widget__toggle');
        const closeButton = this.chatWindow.querySelector('.chat-widget__close');
        const sendButton = this.chatWindow.querySelector('.chat-widget__send');
        
        toggleButton.addEventListener('click', () => this.toggle());
        closeButton.addEventListener('click', () => this.close());
        sendButton.addEventListener('click', () => this.sendMessage());
        
        this.inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Закрытие по клику вне чата
        this.chatWindow.addEventListener('click', (e) => {
            if (e.target === this.chatWindow) {
                this.close();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        this.isOpen = true;
        this.container.classList.add('chat-widget--open');
        this.inputField.focus();
    }

    close() {
        this.isOpen = false;
        this.container.classList.remove('chat-widget--open');
    }

    sendMessage() {
        const text = this.inputField.value.trim();
        if (!text) return;
        
        // Добавляем сообщение пользователя
        this.addMessage(text, 'user');
        this.inputField.value = '';
        
        // Имитация ответа бота
        setTimeout(() => {
            this.handleBotResponse(text);
        }, 500);
    }

    addMessage(text, sender = 'user') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-widget__message chat-widget__message--${sender}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'chat-widget__message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        this.messagesContainer.appendChild(messageDiv);
        
        // Прокрутка вниз
        this.scrollToBottom();
        
        // Сохраняем в историю
        this.messages.push({ text, sender, timestamp: Date.now() });
        this.saveHistory();
    }

    handleBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let response = '';
        
        // Простые ответы на частые вопросы
        if (lowerMessage.includes('привет') || lowerMessage.includes('здравствуй')) {
            response = 'Привет! Чем могу помочь?';
        } else if (lowerMessage.includes('как') && lowerMessage.includes('использовать')) {
            response = 'Выберите количество цветов, нажмите "Сгенерировать новую" и получите гармоничную палитру. Можете редактировать цвета, сохранять и экспортировать палитры.';
        } else if (lowerMessage.includes('сохранить') || lowerMessage.includes('сохранение')) {
            response = 'Нажмите кнопку "Сохранить палитру" под текущей палитрой. Все сохранённые палитры доступны в разделе "Сохранённые".';
        } else if (lowerMessage.includes('экспорт') || lowerMessage.includes('экспортировать')) {
            response = 'Палитры можно экспортировать в CSS, JSON или PNG. Используйте утилиты экспорта из папки utils/export/.';
        } else if (lowerMessage.includes('тема') || lowerMessage.includes('тем')) {
            response = 'Вы можете переключать тему в правом верхнем углу. Доступны тёмная и светлая темы.';
        } else if (lowerMessage.includes('комплементарн') || lowerMessage.includes('подбор')) {
            response = 'В разделе "Подбор по цветам" выберите основной и акцентный цвета, и система автоматически создаст гармоничную палитру.';
        } else if (lowerMessage.includes('спасибо') || lowerMessage.includes('благодар')) {
            response = 'Пожалуйста! Если возникнут ещё вопросы - обращайтесь!';
        } else {
            response = 'Интересный вопрос! Я могу помочь с:\n• Использованием генератора палитр\n• Сохранением и загрузкой палитр\n• Экспортом палитр\n• Переключением тем\n• Подбором комплементарных цветов\n\nЧто именно вас интересует?';
        }
        
        this.addMessage(response, 'bot');
    }

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    saveHistory() {
        try {
            localStorage.setItem('chat-widget-history', JSON.stringify(this.messages));
        } catch (e) {
            console.warn('Не удалось сохранить историю чата:', e);
        }
    }

    loadHistory() {
        try {
            const saved = localStorage.getItem('chat-widget-history');
            if (saved) {
                this.messages = JSON.parse(saved);
                // Восстанавливаем только последние 10 сообщений
                const recentMessages = this.messages.slice(-10);
                this.messages = recentMessages;
                
                // Очищаем контейнер и добавляем сообщения
                this.messagesContainer.innerHTML = this.getWelcomeMessage();
                recentMessages.forEach(msg => {
                    const messageDiv = document.createElement('div');
                    messageDiv.className = `chat-widget__message chat-widget__message--${msg.sender}`;
                    const contentDiv = document.createElement('div');
                    contentDiv.className = 'chat-widget__message-content';
                    contentDiv.textContent = msg.text;
                    messageDiv.appendChild(contentDiv);
                    this.messagesContainer.appendChild(messageDiv);
                });
            }
        } catch (e) {
            console.warn('Не удалось загрузить историю чата:', e);
        }
    }

    clearHistory() {
        this.messages = [];
        localStorage.removeItem('chat-widget-history');
        this.messagesContainer.innerHTML = this.getWelcomeMessage();
    }
}

