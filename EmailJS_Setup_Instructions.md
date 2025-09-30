# Інструкція з налаштування EmailJS

## Крок 1: Реєстрація в EmailJS

1. Перейдіть на сайт [EmailJS](https://www.emailjs.com/)
2. Натисніть "Sign Up" та створіть безкоштовний акаунт
3. Підтвердіть email адресу

## Крок 2: Створення Email Service

1. В панелі управління натисніть "Add New Service"
2. Оберіть Gmail (або інший email провайдер)
3. Підключіть ваш Gmail акаунт (newgglutt@gmail.com)
4. Запам'ятайте **Service ID** (наприклад: service_abc123)

## Крок 3: Створення Email Template

1. Перейдіть в розділ "Email Templates"
2. Натисніть "Create New Template"
3. Використайте наступний шаблон:

**Subject:** Нове замовлення з сайту "Світ Дитинства"

**Content:**
```
Отримано нове замовлення!

Ім'я клієнта: {{from_name}}
Телефон: {{from_phone}}
Товар: {{product_info}}
Кількість: {{quantity}}
Дата замовлення: {{order_date}}

{{message}}
```

4. Збережіть шаблон та запам'ятайте **Template ID** (наприклад: template_xyz789)

## Крок 4: Отримання Public Key

1. Перейдіть в розділ "Account" → "General"
2. Знайдіть **Public Key** (наприклад: user_abcdefghijk123456)

## Крок 5: Оновлення коду

Відкрийте файл `index.html` та замініть:

```javascript
emailjs.init("YOUR_PUBLIC_KEY"); // Замініть на ваш публічний ключ
```

На:

```javascript
emailjs.init("ваш_public_key_тут");
```

Відкрийте файл `scripts/main.js` та в функції `sendOrderEmail` замініть:

```javascript
emailjs.send('service_id', 'template_id', templateParams)
```

На:

```javascript
emailjs.send('ваш_service_id', 'ваш_template_id', templateParams)
```

## Приклад заповнення:

Якщо ваші дані:
- Public Key: `user_abc123def456`
- Service ID: `service_gmail_xyz`
- Template ID: `template_order_form`

То код буде:

**В index.html:**
```javascript
emailjs.init("user_abc123def456");
```

**В main.js:**
```javascript
emailjs.send('service_gmail_xyz', 'template_order_form', templateParams)
```

## Тестування

1. Відкрийте сайт в браузері
2. Оберіть товар з каталогу
3. Заповніть форму замовлення
4. Натисніть "Замовити"
5. Перевірте пошту newgglutt@gmail.com

## Безкоштовний план EmailJS

- 200 emails на місяць
- Достатньо для тестування та невеликого сайту
- При необхідності можна оновити план

## Підтримка

Якщо виникають проблеми:
1. Перевірте консоль браузера на помилки
2. Переконайтеся, що всі ID правильно скопійовані
3. Перевірте налаштування Gmail в EmailJS