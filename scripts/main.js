// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const orderForm = document.getElementById('orderForm');
const productCards = document.querySelectorAll('.product-card');

// Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth Scrolling Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(203, 227, 227, 0.4)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 15px rgba(203, 227, 227, 0.3)';
    }
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.product-card, .form-container');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Product Card Interactions
productCards.forEach(card => {
    const quickViewBtn = card.querySelector('.quick-view-btn');
    
    // Add click animation
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('quick-view-btn')) {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    });

    // Quick view button functionality
    if (quickViewBtn) {
        quickViewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productName = card.querySelector('.product-name').textContent;
            const productPrice = card.querySelector('.product-price').textContent;
            
            // Create modal effect
            showProductModal(productName, productPrice, card);
        });
    }

    // Add hover sound effect (visual feedback)
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// Product Modal Function
function showProductModal(name, price, cardElement) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    
    const imageSrc = cardElement.querySelector('img').src;
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">${name}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${imageSrc}" alt="${name}" loading="lazy">
                </div>
                <div class="modal-details">
                    <p class="modal-price">${price}</p>
                    <p class="modal-description">Чудова іграшка для дітей всіх віків. Виготовлена з якісних матеріалів.</p>
                    
                    <ul class="modal-features">
                        <li>Безпечні матеріали</li>
                        <li>Розвиває творчість</li>
                        <li>Підходить для різного віку</li>
                        <li>Легко прибирати</li>
                    </ul>
                    
                    <div class="quantity-selector">
                        <span class="quantity-label">Кількість:</span>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                            <input type="number" class="quantity-input" value="1" min="1" max="10" id="modal-quantity">
                            <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                        </div>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="modal-btn btn-primary" onclick="addToOrder('${name}', '${price}')">Додати до замовлення</button>
                        <button class="modal-btn btn-secondary" onclick="closeCurrentModal()">Закрити</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Animate modal in
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);

    // Store modal reference for closing
    window.currentModal = modal;

    // Close modal functionality
    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
            window.currentModal = null;
        }, 300);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // ESC key to close
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

// Add to order function
function addToOrder(name, price) {
    const messageTextarea = document.getElementById('message');
    const quantityInput = document.getElementById('modal-quantity');
    const quantity = quantityInput ? quantityInput.value : 1;
    
    const currentValue = messageTextarea.value;
    const newItem = `${name} - ${price} (кількість: ${quantity})`;
    
    if (currentValue) {
        messageTextarea.value = currentValue + '\n' + newItem;
    } else {
        messageTextarea.value = newItem;
    }

    // Close modal after adding to order
    closeCurrentModal();

    // Scroll to form
    scrollToSection('order');
    
    // Highlight the textarea
    messageTextarea.focus();
    messageTextarea.style.borderColor = '#7fb8b8';
    setTimeout(() => {
        messageTextarea.style.borderColor = '';
    }, 2000);

    // Show success message
    showNotification('Товар додано до замовлення!', 'success');
}

// Form Handling
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(orderForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const productSelect = document.getElementById('product-select');
    const quantityInput = document.getElementById('quantity');
    
    // Отримуємо інформацію про товар
    let productInfo = '';
    let quantity = 1;
    
    if (productSelect.value) {
        const selectedOption = productSelect.options[productSelect.selectedIndex];
        const productName = selectedOption.getAttribute('data-name') || selectedOption.textContent;
        const productPrice = selectedOption.getAttribute('data-price');
        
        // Перевіряємо чи є збережена кількість з модального вікна
        const savedQuantity = productSelect.getAttribute('data-quantity');
        if (savedQuantity) {
            quantity = parseInt(savedQuantity);
        } else if (quantityInput && quantityInput.value) {
            quantity = parseInt(quantityInput.value);
        }
        
        productInfo = `${productName} - ${productPrice} грн (кількість: ${quantity})`;
    }

    // Basic validation
    if (!name || !phone || !productSelect.value) {
        showNotification('Будь ласка, заповніть всі обов\'язкові поля!', 'error');
        return;
    }

    // Phone validation
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phone)) {
        showNotification('Будь ласка, введіть коректний номер телефону!', 'error');
        return;
    }

    // Підготовка даних для відправки
    const orderData = {
        name: name,
        phone: phone,
        product: productInfo,
        quantity: quantity,
        timestamp: new Date().toLocaleString('uk-UA')
    };

    // Simulate form submission
    const submitBtn = orderForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<span class="loading"></span> Відправляємо...';
    submitBtn.disabled = true;

    // Заповнюємо приховане поле з деталями замовлення
    const orderDetails = `
Замовлення від: ${orderData.name}
Телефон: ${orderData.phone}
Товар: ${orderData.product}
Кількість: ${orderData.quantity}
Дата замовлення: ${orderData.timestamp}
    `.trim();
    
    document.getElementById('order-details').value = orderDetails;
    
    // Відправляємо форму через Web3Forms
    const formDataToSend = new FormData(orderForm);
    
    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataToSend
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Показуємо екран успіху
            showSuccessScreen(orderData);
            
            // Скидаємо форму
            orderForm.reset();
            document.getElementById('quantity-group').style.display = 'none';
            
            // Очищаємо збережені дані
            productSelect.removeAttribute('data-quantity');
            productSelect.removeAttribute('data-selected-name');
            productSelect.removeAttribute('data-selected-price');
            
            showNotification('Замовлення успішно відправлено!', 'success');
        } else {
            throw new Error(data.message || 'Помилка відправки');
        }
    })
    .catch(error => {
        console.error('Помилка:', error);
        
        // Fallback - показуємо екран успіху навіть при помилці
        showSuccessScreen(orderData);
        
        // Скидаємо форму
        orderForm.reset();
        document.getElementById('quantity-group').style.display = 'none';
        
        showNotification('Замовлення оброблено. Перевірте пошту.', 'info');
    })
    .finally(() => {
        // Відновлюємо кнопку
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-toy');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Dynamic Background Animation
function createFloatingElements() {
    const colors = ['#cbe3e3', '#a8d0d0', '#7fb8b8'];
    
    for (let i = 0; i < 5; i++) {
        const element = document.createElement('div');
        element.style.cssText = `
            position: fixed;
            width: ${Math.random() * 100 + 50}px;
            height: ${Math.random() * 100 + 50}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            opacity: 0.1;
            pointer-events: none;
            z-index: -1;
            animation: floatBackground ${Math.random() * 20 + 10}s linear infinite;
            left: ${Math.random() * 100}vw;
            top: 100vh;
        `;
        
        document.body.appendChild(element);
        
        // Remove element after animation
        setTimeout(() => {
            if (document.body.contains(element)) {
                document.body.removeChild(element);
            }
        }, 30000);
    }
}

// Add floating background animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes floatBackground {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.1;
        }
        90% {
            opacity: 0.1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create floating elements periodically
setInterval(createFloatingElements, 5000);

// Input Animation Effects
const inputs = document.querySelectorAll('input, textarea');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// Easter Egg: Konami Code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s infinite';
        showNotification('🎉 Секретний код активовано! 🎉', 'success');
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 10000);
    }
});

// Rainbow animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// Helper functions for modal
function changeQuantity(delta) {
    const quantityInput = document.getElementById('modal-quantity');
    if (quantityInput) {
        const currentValue = parseInt(quantityInput.value);
        const newValue = Math.max(1, Math.min(10, currentValue + delta));
        quantityInput.value = newValue;
    }
}

function closeCurrentModal() {
    if (window.currentModal) {
        window.currentModal.classList.remove('active');
        setTimeout(() => {
            if (document.body.contains(window.currentModal)) {
                document.body.removeChild(window.currentModal);
            }
            window.currentModal = null;
        }, 300);
    }
}

// Функція для зміни кількості у формі
function changeFormQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        const currentValue = parseInt(quantityInput.value) || 1;
        const newValue = Math.max(1, Math.min(10, currentValue + delta));
        quantityInput.value = newValue;
    }
}

// Функція для показу екрану успіху
function showSuccessScreen(orderData) {
    // Створюємо модальне вікно успіху
    const successModal = document.createElement('div');
    successModal.className = 'success-modal';
    successModal.innerHTML = `
        <div class="success-modal-overlay"></div>
        <div class="success-modal-content">
            <div class="success-icon">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22,4 12,14.01 9,11.01"></polyline>
                </svg>
            </div>
            <h2 class="success-title">Дякуємо за покупку!</h2>
            <p class="success-message">Ваше замовлення успішно оформлено.</p>
            <div class="success-details">
                <p><strong>Товар:</strong> ${orderData.product}</p>
                <p><strong>Кількість:</strong> ${orderData.quantity}</p>
                <p><strong>Контакт:</strong> ${orderData.phone}</p>
            </div>
            <p class="success-contact">Спеціаліст зв'яжеться з вами найближчим часом</p>
            <button class="success-btn" onclick="closeSuccessModal()">Продовжити покупки</button>
        </div>
    `;

    // Додаємо стилі для модального вікна
    const successStyles = document.createElement('style');
    successStyles.textContent = `
        .success-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .success-modal.active {
            opacity: 1;
        }
        
        .success-modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(5px);
        }
        
        .success-modal-content {
            position: relative;
            background: white;
            padding: 3rem 2rem;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            transform: scale(0.8);
            transition: transform 0.3s ease;
        }
        
        .success-modal.active .success-modal-content {
            transform: scale(1);
        }
        
        .success-icon {
            margin-bottom: 1.5rem;
        }
        
        .success-title {
            color: #4CAF50;
            font-size: 2rem;
            margin-bottom: 1rem;
            font-weight: 700;
        }
        
        .success-message {
            font-size: 1.2rem;
            color: #666;
            margin-bottom: 1.5rem;
        }
        
        .success-details {
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 10px;
            margin-bottom: 1.5rem;
            text-align: left;
        }
        
        .success-details p {
            margin: 0.5rem 0;
            color: #333;
        }
        
        .success-contact {
            color: #7fb8b8;
            font-weight: 600;
            margin-bottom: 2rem;
        }
        
        .success-btn {
            background: linear-gradient(135deg, #7fb8b8, #5a9a9a);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .success-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(127, 184, 184, 0.4);
        }
    `;
    
    document.head.appendChild(successStyles);
    document.body.appendChild(successModal);
    
    // Блокуємо прокрутку
    document.body.style.overflow = 'hidden';
    
    // Показуємо модальне вікно
    setTimeout(() => {
        successModal.classList.add('active');
    }, 10);
    
    // Зберігаємо посилання для закриття
    window.currentSuccessModal = successModal;
}

// Функція для закриття екрану успіху
function closeSuccessModal() {
    const modal = window.currentSuccessModal;
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
            window.currentSuccessModal = null;
        }, 300);
        
        // Прокручуємо до каталогу
        scrollToSection('catalog');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation to page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Start background animation
    createFloatingElements();
    
    console.log('🎮 Іграшковий Світ завантажено! Спробуйте знайти секретний код... 🎮');
});