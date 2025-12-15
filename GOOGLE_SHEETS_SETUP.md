# Инструкция: Как подключить Google Таблицы

Чтобы заявки с сайта автоматически попадали в Google Таблицу, нужно выполнить следующие шаги:

### Шаг 1: Создание Таблицы
1. Зайдите на [Google Sheets](https://sheets.google.com).
2. Создайте новую пустую таблицу.
3. В первой строке (заголовки) напишите названия колонок в точности так:
   - `fullName` (ФИО)
   - `iin` (ИИН)
   - `birthDate` (Дата рождения)
   - `region` (Регион)
   - `city` (Город)
   - `ageCategory` (Возрастная категория)
   - `bowType` (Вид стрельбы)
   - `category` (Категория)
   - `timestamp` (Время заявки)

### Шаг 2: Создание Скрипта
1. В таблице нажмите **Расширения (Extensions)** -> **Apps Script**.
2. Откроется редактор кода. Удалите весь код и вставьте этот:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.fullName, 
      data.iin, 
      data.birthDate, 
      data.region, 
      data.city,
      data.ageCategory,
      data.bowType,
      data.category,
      new Date()
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({"result":"success"}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(e) {
    return ContentService.createTextOutput(JSON.stringify({"result":"error", "error": e.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Нажмите иконку **Дискеты (Сохранить)** и назовите проект "RegistrationForm".

### Шаг 3: Публикация
1. Нажмите синюю кнопку **Начать развертывание (Deploy)** -> **Новое развертывание (New deployment)**.
2. Нажмите на шестеренку (Select type) -> **Веб-приложение (Web app)**.
3. Заполните поля:
   - **Описание:** Registration API
   - **Выполнять как (Execute as):** `Я (Me)` (ваш email)
   - **У кого есть доступ (Who has access):** `Все (Anyone)` **<-- ЭТО ОЧЕНЬ ВАЖНО!**
4. Нажмите **Начать развертывание (Deploy)**.
5. Google попросит разрешения (Authorize access). Выберите свой аккаунт.
   - Если появится экран "Google hasn't verified this app" (Google не проверил это приложение), нажмите **Advanced (Дополнительно)** -> **Go to RegistrationForm (unsafe)**.
   - Нажмите **Allow (Разрешить)**.

### Шаг 4: Получение ссылки
1. Скопируйте ссылку, которая появится (Web app URL). Она выглядит примерно так: `https://script.google.com/macros/s/AKfycbz.../exec`.
2. Отправьте эту ссылку мне, и я вставлю её в код сайта.
