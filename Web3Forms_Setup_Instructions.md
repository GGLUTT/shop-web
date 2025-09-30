# Інструкція з налаштування Web3Forms

## Що таке Web3Forms?

Web3Forms - це безкоштовний сервіс для відправки форм без бекенду. <mcreference link="https://web3forms.com/" index="3">3</mcreference> Він дозволяє отримувати дані з HTML форм прямо на вашу електронну пошту без необхідності налаштування серверного коду.

## Переваги Web3Forms:

- **Безкоштовно**: 250 відправок на місяць <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- **Без реєстрації**: Не потрібно створювати акаунт <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- **Без бази даних**: Дані не зберігаються на серверах <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- **GDPR сумісний**: Не збирає персональні дані <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- **Простий у використанні**: Лише HTML форма <mcreference link="https://web3forms.com/" index="3">3</mcreference>

## Крок 1: Отримання Access Key

1. Перейдіть на сайт [Web3Forms](https://web3forms.com/)
2. Натисніть "Create Access Key"
3. Введіть вашу email адресу: `newgglutt@gmail.com`
4. Перевірте пошту та скопіюйте Access Key

## Крок 2: Налаштування форми

Відкрийте файл `index.html` та замініть:

```html
<input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE">
```

На:

```html
<input type="hidden" name="access_key" value="ваш_access_key_тут">
```

**Приклад:**
Якщо ваш Access Key: `abc123def-456ghi-789jkl`

То код буде:
```html
<input type="hidden" name="access_key" value="abc123def-456ghi-789jkl">
```

## Крок 3: Тестування

1. Відкрийте сайт в браузері
2. Оберіть товар з каталогу (натисніть "Детальніше" → "Додати до замовлення")
3. Заповніть форму замовлення:
   - Введіть ім'я
   - Введіть телефон
   - Перевірте, що товар обраний
   - Змініть кількість при необхідності
4. Натисніть "Замовити"
5. Перевірте пошту `newgglutt@gmail.com`

## Що отримаєте на пошту:

```
Ім'я: [Ім'я клієнта]
Телефон: [Номер телефону]
Товар: [Назва товару]
Кількість: [Кількість]
Order Details: 
Замовлення від: [Ім'я клієнта]
Телефон: [Номер телефону]
Товар: [Назва товару]
Кількість: [Кількість]
Дата замовлення: [Дата та час]
```

## Безпека Access Key

- Access Key не є секретним і може бути публічним <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- Він працює як псевдонім для вашої email адреси <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- Безпечно використовувати в клієнтському коді <mcreference link="https://web3forms.com/" index="3">3</mcreference>

## Захист від спаму

Форма вже містить базовий захист від спаму:
```html
<input type="checkbox" name="botcheck" class="hidden" style="display: none;">
```

## Обмеження безкоштовного плану

- 250 відправок на місяць <mcreference link="https://web3forms.com/" index="3">3</mcreference>
- Базові функції
- Для більших потреб можна оновити план

## Альтернативи

Якщо потрібно більше функцій, розгляньте:
- **Formspree**: 50 відправок безкоштовно <mcreference link="https://www.reddit.com/r/webdev/comments/14gcq8l/are_there_any_free_and_safe_form_handlers_i_can/" index="1">1</mcreference>
- **SnapItForms**: 500 відправок безкоштовно <mcreference link="https://snapitforms.com/" index="4">4</mcreference>
- **Netlify Forms**: Інтеграція з Netlify <mcreference link="https://www.reddit.com/r/webdev/comments/14gcq8l/are_there_any_free_and_safe_form_handlers_i_can/" index="1">1</mcreference>

## Підтримка

Якщо виникають проблеми:
1. Перевірте консоль браузера на помилки
2. Переконайтеся, що Access Key правильно скопійований
3. Перевірте папку "Спам" у пошті
4. Зверніться до документації Web3Forms