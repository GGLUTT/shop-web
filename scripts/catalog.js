// Catalog Management System
class ProductCatalog {
    constructor() {
        this.products = [];
        this.currentProduct = null;
        this.init();
    }

    init() {
        this.loadStaticProducts();
        this.renderProducts();
        this.updateOrderForm();
    }

    loadStaticProducts() {
        this.products = [
            {
                id: 'bag-stich',
                name: 'Сумки дитячі Стіч',
                price: 250,
                mainImage: 'img/catalog/bag-stich/1.jpg',
                images: ['img/catalog/bag-stich/1.jpg', 'img/catalog/bag-stich/2.jpg', 'img/catalog/bag-stich/3.jpg', 'img/catalog/bag-stich/4.jpg', 'img/catalog/bag-stich/5.jpg'],
                description: 'Дитяча сумка через плече з героями (одне відділення). Перша сумочка для Вашої малечі! Маленька, стильна та містка. Сумочка носиться через плече. Виготовлена із текстилю. Ремінець - регульований, тож його довжину можна змінювати. Сумочка має одне основне відділення та застібається на блискавку. Відрізняється стильним та яскравим дизайном та трендовим малюнком Стіча, Лабубу та інших героїв.',
                material: 'Текстиль',
                size: '18×13×7 см',
                benefits: [
                    {
                        title: 'Зручність',
                        text: 'Сумочка носиться через плече, виготовлена із текстилю з регульованим ремінцем'
                    },
                    {
                        title: 'Практичність',
                        text: 'Одне відділення, застібається на блискавку'
                    },
                    {
                        title: 'Стильний дизайн',
                        text: 'Стильний та яскравий дизайн з трендовим малюнком Стіча, Лабубу та інших героїв'
                    }
                ]
            },
            {
                id: 'bag_bear',
                name: 'Сумка ведмедики (сумка бананка дитяча)',
                price: 250,
                material: 'Плащовка',
                size: '17 * 13 * 7 см',
                description: 'Одне відділення на блискавці. Довжина ручки регулюється. Можна носити через плече спереду або ззаду та на плечі.',
                benefits: [
                    {
                        title: 'Зручність',
                        text: 'Сумка-бананка має компактний розмір і може бути легко носитися на тілі, що робить її зручним варіантом для дітей. Вони не заважають рухам, а дитина може тримати руки вільними.'
                    },
                    {
                        title: 'Легка доступність',
                        text: 'Важливо, щоб діти мали швидкий доступ до своїх речей, особливо коли вони грають або займаються фізичною активністю. З бананкою дитина може легко дістати свої речі, не витрачаючи часу на розшукування їх у великому рюкзаку.'
                    },
                    {
                        title: 'Легка вага',
                        text: 'Сумка має легку конструкцію, що дозволяє дітям носити свої речі без додаткового навантаження на спину.'
                    }
                ],
                mainImage: 'img/catalog/bag_bear/1.png',
                images: ['img/catalog/bag_bear/1.png', 'img/catalog/bag_bear/2.png', 'img/catalog/bag_bear/3.png', 'img/catalog/bag_bear/4.png', 'img/catalog/bag_bear/5.png', 'img/catalog/bag_bear/6.png']
            },
            {
                id: 'constructor',
                name: 'Дитячий конструктор',
                price: 620,
                material: 'Пластик',
                parts: '150 деталей',
                size: 'Розмір деталей: 5,5 см - 7,5 см',
                packaging: 'Пластиковий Бокс',
                benefits: [
                    {
                        title: 'Розвиток моторики',
                        text: 'Гра з деталями конструктору допомагає розвивати дрібну моторику рук, що дуже важливо для дітей.'
                    },
                    {
                        title: 'Креативність та уява',
                        text: 'Під час складання конструктора дитина вчиться логічно мислити, планувати свої дії та розуміти просторові відносини між деталями, також дитина може створювати власні конструкції, що стимулює уяву та творче мислення.'
                    },
                    {
                        title: 'Безпека',
                        text: 'Конструктор безпечний для дітей, оскільки деталі великого розміру зменшують ризик проковтування або задушення. Великі елементи легко тримати в руках, що дозволяє дітям комфортно грати та будувати, не хвилюючись про безпеку.'
                    }
                ],
                mainImage: 'img/catalog/constructor/1.png',
                images: ['img/catalog/constructor/1.png', 'img/catalog/constructor/2.png', 'img/catalog/constructor/3.png', 'img/catalog/constructor/4.png', 'img/catalog/constructor/5.png', 'img/catalog/constructor/6.png']
            },
            {
                id: 'hand-draw',
                name: 'Набір для пальчикового малювання (30 карток + 12 фарб)',
                price: 460,
                material: 'Картон',
                contents: 'Кількість картинок в наборі: 30 шт',
                size: 'Розмір картинки: 24 * 14,1 см',
                benefits: [
                    {
                        title: 'Розвиток моторики',
                        text: 'Малювання пальчиками стимулює дрібну моторику, що важливо для розвитку навичок письма та загальної координації, а контакт з фарбами стимулює сенсорні відчуття, важливі для пізнання навколишнього світу.'
                    },
                    {
                        title: 'Легкість використання',
                        text: 'Не потрібні додаткові інструменти (пензлики чи олівці), що полегшує процес малювання навіть для найменших дітей.'
                    },
                    {
                        title: 'Безпечні матеріали',
                        text: 'Набори виготовлені з нетоксичних фарб, що підходять для дітей і безпечні для шкіри.'
                    },
                    {
                        title: 'Легко змиваються',
                        text: 'Фарби легко змиваються з рук та одягу, що зменшує клопоти для батьків.'
                    }
                ],
                mainImage: 'img/catalog/hand-draw/1.png',
                images: ['img/catalog/hand-draw/1.png', 'img/catalog/hand-draw/2.png', 'img/catalog/hand-draw/3.png', 'img/catalog/hand-draw/4.png', 'img/catalog/hand-draw/5.png', 'img/catalog/hand-draw/6.png']
            },
            {
                id: 'in-car',
                name: 'Чохол органайзер у авто',
                price: 250,
                material: 'Текстиль',
                size: '61,5 * 41,5 см',
                color: 'Чорний',
                benefits: [
                    {
                        title: 'Захист сидінь від забруднень',
                        text: 'Захисний чохол-органайзер ефективно захищає задню частину сидіння від плям, подряпин, слідів брудного взуття, інших забруднень, що можуть виникнути під час подорожі, особливо якщо у вас є діти або домашні тварини.'
                    },
                    {
                        title: 'Оптимізація простору',
                        text: 'Завдяки великій кількості карманів, органайзер дозволяє зберігати та організовувати різні предмети, такі як книги, іграшки, пляшки води, телефони, планшети, тощо, зберігаючи салон чистим, забезпечуючи комфорт пасажирів.'
                    },
                    {
                        title: 'Проста установка',
                        text: 'Чохли-органайзери легко установлюються та фіксуються на спинці сидіння, що робить їх зручними для використання.'
                    }
                ],
                mainImage: 'img/catalog/in-car/1.png',
                images: ['img/catalog/in-car/1.png', 'img/catalog/in-car/2.png', 'img/catalog/in-car/3.png', 'img/catalog/in-car/4.png', 'img/catalog/in-car/5.png']
            },
            {
                id: 'labubu',
                name: 'Іграшка лабубу',
                price: 295,
                mainImage: 'img/catalog/labubu/1.jpg',
                images: ['img/catalog/labubu/1.jpg', 'img/catalog/labubu/2.jpg', 'img/catalog/labubu/3.jpg', 'img/catalog/labubu/4.jpg', 'img/catalog/labubu/5.jpg'],
                description: 'Labubu – це милий персонаж із серії The Monsters від Pop Mart. Його унікальний казковий дизайн поєднує у собі елементи фентезі та чарівної естетики. Кожен брелок-іграшка – це маленький сюрприз, який відкривається на момент відкриття коробки. Яку фігурку отримаєте саме ви? Це залишиться загадкою до розпакування! Але який би малюк вам не дістався, він обов\'язково подарує вам радість. Зверніть увагу Іграшка сюрприз можливості вибору кольору немає !!! Колекційна іграшка-сюрприз Labubu The Monsters Art 15 см – унікальний вініловий персонаж з обмеженим тиражем. Іграшка-сюрприз із серії The Monsters Labubu Art заввишки 15 см – це частина оригінальної колекції, створеної талановитим художником із Гонконгу Кейсінгом Лунгом (Kasing Lung). Його авторський стиль поєднує в собі наївну миловидність із легкою містикою, завдяки чому кожна фігурка виглядає живою та емоційною.',
                material: 'Міцний, зносостійкий вініл, стійкий до вицвітання',
                size: 'Висота фігурки: 15 см',
                packaging: 'Закрита коробка-сюрприз із елементом несподіванки',
                benefits: [
                    {
                        title: 'Колекційна цінність',
                        text: 'Обмежений тираж, що підвищує рідкість фігурки з часом'
                    },
                    {
                        title: 'Унікальний дизайн',
                        text: 'Детальний розпис, що передає характер персонажа'
                    },
                    {
                        title: 'Елемент сюрпризу',
                        text: 'Упаковка виконана у форматі "сліпої коробки", тому ви заздалегідь не знаєте, яка з шести можливих фігурок вам попадеться'
                    }
                ]
            },
            {
                id: 'magnit-book',
                name: 'Магнітні пазли-книжечки',
                price: 215,
                mainImage: 'img/catalog/magnit-book/1.png',
                images: ['img/catalog/magnit-book/1.png', 'img/catalog/magnit-book/2.png', 'img/catalog/magnit-book/3.png', 'img/catalog/magnit-book/4.png', 'img/catalog/magnit-book/5.png', 'img/catalog/magnit-book/6.png', 'img/catalog/magnit-book/7.png'],
                description: 'Магнітні пазли - книга. В комплекті 3 вида пазлів. Якість 10 з 10-ти. Дуже комфортно брати в дорогу, на прогулянку чи просто грати вдома.',
                contents: 'В комплекті 3 вида пазлів',
                benefits: [
                    {
                        title: 'Портативність',
                        text: 'Дуже комфортно брати в дорогу, на прогулянку чи просто грати вдома'
                    },
                    {
                        title: 'Висока якість',
                        text: 'Якість 10 з 10-ти - міцні магнітні деталі та яскраві кольори'
                    },
                    {
                        title: 'Розвиток логіки',
                        text: 'Магнітні пазли розвивають логічне мислення, просторову уяву та дрібну моторику'
                    }
                ]
            },
            {
                id: 'virizanie',
                name: 'Безпечне вирізання (Набір вирізання)',
                price: 369,
                material: 'Картон, папір, пластик',
                size: '13,3 * 13,5 см',
                contents: '240 картинок для вирізання + 2 безпечних ножиць',
                description: 'Склад: коробка, картинки для вирізання, безпечні ножиці',
                benefits: [
                    {
                        title: 'Розвиток моторики',
                        text: 'Вирізання малюнків допомагає дітям розвивати дрібну моторику та координацію рухів рук, що важливо для їх загального розвитку.'
                    },
                    {
                        title: 'Творчість і уява',
                        text: 'Цей набір стимулює уяву та творчі здібності дитини, даючи їм можливість створювати різні аплікації та вироби, а різноманітні малюнки в наборі дозволяють дитині обирати ті, що їй найбільше подобаються, і працювати з ними.'
                    },
                    {
                        title: 'Навчання терпіння та уважності',
                        text: 'Вирізання вимагає концентрації та терпіння, що сприяє розвитку цих важливих якостей у дітей.'
                    },
                    {
                        title: 'Готові матеріали',
                        text: 'Набір містить готові малюнки, що економить час батьків на підготовку і дає можливість дитині одразу приступити до творчого процесу.'
                    }
                ],
                mainImage: 'img/catalog/virizanie/1.png',
                images: ['img/catalog/virizanie/1.png', 'img/catalog/virizanie/2.png', 'img/catalog/virizanie/3.png', 'img/catalog/virizanie/4.png', 'img/catalog/virizanie/5.png']
            },
            {
                id: 'box-bag',
                name: 'Сумка Стильна',
                price: 250,
                mainImage: 'img/catalog/box-bag/1.jpg',
                images: ['img/catalog/box-bag/1.jpg', 'img/catalog/box-bag/2.jpg', 'img/catalog/box-bag/3.jpg', 'img/catalog/box-bag/4.jpg'],
                description: 'Стильна та практична сумка для повсякденного використання.',
                comingSoon: true
            },
            {
                id: 'kilimok-traffic',
                name: 'Дитячий ігровий килимок "Міський трафік"',
                price: 1000,
                mainImage: 'img/catalog/kilimok-traffic/1.png',
                images: ['img/catalog/kilimok-traffic/1.png', 'img/catalog/kilimok-traffic/2.png', 'img/catalog/kilimok-traffic/3.png', 'img/catalog/kilimok-traffic/4.png'],
                description: 'Розвиваючий килимок з дорогами, паркуванням та світлофорами. Матеріал: водонепроникний ПВХ. Розмір: 100×130 см. Включає металеві машинки з інерційним механізмом.',
                comingSoon: true
            }
        ];
    }

    renderProducts() {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        grid.innerHTML = '';

        this.products.forEach(product => {
            const productCard = this.createProductCard(product);
            grid.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Додаємо клас для товарів "скоро буде у наявності"
        if (product.comingSoon) {
            card.classList.add('coming-soon');
        }

        let featuresHTML = '';
        
        // Додаємо основні характеристики
        if (product.material) {
            featuresHTML += `<span class="product-feature">Матеріал: ${product.material}</span>`;
        }
        if (product.size) {
            featuresHTML += `<span class="product-feature">Розмір: ${product.size}</span>`;
        }
        if (product.parts) {
            featuresHTML += `<span class="product-feature">${product.parts}</span>`;
        }
        if (product.contents) {
            featuresHTML += `<span class="product-feature">${product.contents}</span>`;
        }
        if (product.color) {
            featuresHTML += `<span class="product-feature">Колір: ${product.color}</span>`;
        }
        if (product.packaging) {
            featuresHTML += `<span class="product-feature">Упаковка: ${product.packaging}</span>`;
        }

        // Додаємо статус "скоро буде у наявності"
        const comingSoonBadge = product.comingSoon ? 
            '<div class="coming-soon-badge">Скоро у наявності</div>' : '';

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.mainImage}" alt="${product.name}" loading="lazy" onerror="this.src='img/placeholder.jpg'">
                ${comingSoonBadge}
                <div class="product-overlay">
                    <button class="product-btn" onclick="catalog.openProductModal('${product.id}')">
                        Детальніше
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-features">
                    ${featuresHTML}
                </div>
                <div class="product-price">${product.price} грн</div>
            </div>
        `;

        return card;
    }

    openProductModal(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        this.currentProduct = product;
        
        // Update modal content
        document.getElementById('modal-product-name').textContent = product.name;
        document.getElementById('modal-product-price').textContent = `${product.price} грн`;
        
        // Update main image
        const mainImage = document.getElementById('modal-main-image');
        mainImage.src = product.mainImage;
        mainImage.alt = product.name;
        
        // Update description
        const description = document.getElementById('modal-product-description');
        let descriptionHTML = '';
        
        // Додаємо основні характеристики
        if (product.material) {
            descriptionHTML += `<p><strong>Матеріал:</strong> ${product.material}</p>`;
        }
        if (product.size) {
            descriptionHTML += `<p><strong>Розмір:</strong> ${product.size}</p>`;
        }
        if (product.parts) {
            descriptionHTML += `<p><strong>Деталі:</strong> ${product.parts}</p>`;
        }
        if (product.contents) {
            descriptionHTML += `<p><strong>Комплектація:</strong> ${product.contents}</p>`;
        }
        if (product.color) {
            descriptionHTML += `<p><strong>Колір:</strong> ${product.color}</p>`;
        }
        if (product.packaging) {
            descriptionHTML += `<p><strong>Упаковка:</strong> ${product.packaging}</p>`;
        }
        
        // Додаємо опис якщо є
        if (product.description) {
            descriptionHTML += `<div class="product-description-text"><p>${product.description}</p></div>`;
        }
        
        description.innerHTML = descriptionHTML;
        
        // Update features
        const features = document.getElementById('modal-product-features');
        let featuresHTML = '';
        
        // Додаємо переваги розвитку
        if (product.benefits && product.benefits.length > 0) {
            featuresHTML += '<div class="development-benefits"><h4>Переваги для розвитку:</h4>';
            product.benefits.forEach(benefit => {
                featuresHTML += `
                    <div class="benefit-item">
                        <h5>${benefit.title}</h5>
                        <p>${benefit.text}</p>
                    </div>
                `;
            });
            featuresHTML += '</div>';
        }
        
        features.innerHTML = featuresHTML;
        
        // Update thumbnails
        this.updateThumbnails(product);
        
        // Reset quantity
        document.getElementById('modal-quantity').value = 1;
        
        // Show modal
        document.getElementById('product-modal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    updateThumbnails(product) {
        const thumbnailsContainer = document.getElementById('modal-thumbnails');
        if (!thumbnailsContainer) return;

        thumbnailsContainer.innerHTML = '';
        
        product.images.forEach((image, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = image;
            thumbnail.alt = `${product.name} ${index + 1}`;
            thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
            thumbnail.loading = 'lazy'; // Add lazy loading
            thumbnail.onclick = () => this.changeThumbnail(image, thumbnail);
            thumbnail.onerror = function() { this.style.display = 'none'; };
            thumbnailsContainer.appendChild(thumbnail);
        });
    }

    changeThumbnail(imageSrc, thumbnailElement) {
        // Update main image
        document.getElementById('modal-main-image').src = imageSrc;
        
        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.classList.remove('active');
        });
        thumbnailElement.classList.add('active');
    }

    updateOrderForm() {
        const select = document.getElementById('product-select');
        if (!select) return;

        // Clear existing options except the first one
        select.innerHTML = '<option value="">🛍️ -- Оберіть товар --</option>';
        
        // Add available products to select
        this.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            
            if (product.comingSoon) {
                // Додаємо товари "скоро у наявності" як недоступні для вибору
                option.textContent = `${product.name} - ${product.price} грн (скоро у наявності)`;
                option.disabled = true;
                option.style.color = '#999';
                option.style.fontStyle = 'italic';
            } else {
                option.textContent = `${product.name} - ${product.price} грн`;
                option.setAttribute('data-price', product.price);
                option.setAttribute('data-name', product.name);
            }
            
            select.appendChild(option);
        });
        
        // Додаємо обробник зміни вибору товару
        select.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            if (selectedOption.value && !selectedOption.disabled) {
                // Зберігаємо інформацію про вибраний товар
                this.setAttribute('data-selected-name', selectedOption.getAttribute('data-name'));
                this.setAttribute('data-selected-price', selectedOption.getAttribute('data-price'));
            }
        });
    }
}

// Global functions for modal controls
function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function changeModalQuantity(change) {
    const quantityInput = document.getElementById('modal-quantity');
    const currentValue = parseInt(quantityInput.value) || 1;
    const newValue = Math.max(1, Math.min(10, currentValue + change));
    quantityInput.value = newValue;
}

function addToOrderFromModal() {
    if (!catalog.currentProduct) return;
    
    // Перевіряємо чи товар "скоро буде у наявності"
    if (catalog.currentProduct.comingSoon) {
        if (typeof showNotification === 'function') {
            showNotification(`${catalog.currentProduct.name} скоро у наявності. Слідкуйте за оновленнями!`, 'info');
        } else {
            alert(`${catalog.currentProduct.name} скоро у наявності. Слідкуйте за оновленнями!`);
        }
        closeProductModal();
        return;
    }
    
    const quantity = parseInt(document.getElementById('modal-quantity').value) || 1;
    const productSelect = document.getElementById('product-select');
    
    if (productSelect) {
        // Встановлюємо вибраний товар у формі
        productSelect.value = catalog.currentProduct.id;
        
        // Зберігаємо кількість для подальшого використання
        productSelect.setAttribute('data-quantity', quantity);
        
        // Підсвічуємо форму
        const formContainer = document.querySelector('.form-container');
        if (formContainer) {
            formContainer.style.border = '2px solid #7fb8b8';
            formContainer.style.borderRadius = '10px';
            formContainer.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                formContainer.style.border = '';
            }, 3000);
        }
        
        // Show notification
        if (typeof showNotification === 'function') {
            showNotification(`${catalog.currentProduct.name} (кількість: ${quantity}) додано до замовлення!`, 'success');
        }
        
        // Scroll to order form
        document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
        
        // Фокус на наступне поле (ім'я)
        setTimeout(() => {
            const nameInput = document.getElementById('name');
            if (nameInput && !nameInput.value) {
                nameInput.focus();
            }
        }, 500);
    }
    
    closeProductModal();
}

// Initialize catalog when DOM is loaded
let catalog;
document.addEventListener('DOMContentLoaded', function() {
    catalog = new ProductCatalog();
});

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('product-modal');
    if (e.target === modal) {
        closeProductModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});