# Звіт до лабораторної роботи № 11

## Тема
**Назва лабораторної роботи:** Створення REST API для бази

## Мета роботи
Розширити наявний Express-сервер: реалізувати створення, читання, повне оновлення та видалення датчиків, перевірку вхідних даних і коректні HTTP-відповіді. Навчитися перевіряти API через Postman або Thunder Client і оновлювати застосунок на Render.

## Виконання роботи
Під час виконання лабораторної роботи було реалізовано:
* **перевірено середовище розробки** за допомогою команд `node -v`, `npm -v` та `git --version`:
  ```text
  Node.js : v26.14.0
  npm     : 11.21.3
  Git     : 2.51.0.windows.1
  ```
* **продовжено проєкт `acoustic-watch-server`** з лабораторної № 10: файли `src/data/sensors.js`, `package.json`, `package-lock.json` та `.gitignore` перенесено в папку `lab11`, залежності встановлено командою `npm install` (Express повторно не встановлювався);
* **організовано нову структуру проєкту**:
  ```text
  lab11/
  ├── src/
  │   ├── data/
  │   │   └── sensors.js        ← залишається
  │   ├── routes/
  │   │   └── sensors.routes.js ← новий файл
  │   ├── app.js                ← новий файл
  │   └── server.js             ← змінено
  ├── .gitignore
  ├── package.json
  └── package-lock.json
  ```
* **залишено без змін масив датчиків** у файлі `src/data/sensors.js`: 5 датчиків з полями `id`, `name`, `district`, `noiseLevel`, `status` та `export default sensors;`;
* **створено файл `src/app.js`**, який створює та налаштовує Express: підключено `express.json()`, маршрут `GET /`, роутер датчиків через `app.use("/api/sensors", sensorsRouter)`, обробник `404` (`Route not found`) після маршрутів та обробник помилок із чотирма параметрами останнім (для синтаксично неправильного JSON повертає `400` — `Invalid JSON`, для інших помилок — `500` — `Internal server error`);
* **замінено вміст `src/server.js`**: файл лише імпортує `app` і запускає HTTP-сервер на порту `process.env.PORT || 3000` з прив'язкою до `0.0.0.0`;
* **створено файл `src/routes/sensors.routes.js`** з `express.Router()`, у якому реалізовано CRUD-операції над масивом `sensors`:

  | Операція CRUD | Метод | Шлях | Що робить |
  |---------------|-------|------|-----------|
  | Read | GET | `/api/sensors` | Повертає список датчиків |
  | Read | GET | `/api/sensors/:id` | Повертає один датчик |
  | Create | POST | `/api/sensors` | Створює датчик (`201 Created`) |
  | Update | PUT | `/api/sensors/:id` | Повністю оновлює датчик (`200 OK`) |
  | Delete | DELETE | `/api/sensors/:id` | Видаляє датчик (`204 No Content`) |

* **реалізовано допоміжні функції**:
  * `parseId()` — перетворює `req.params.id` на додатне ціле число, для некоректного ID повертає `null` (відповідь `400` — `Invalid sensor ID`);
  * `validSensor()` — перевіряє, що `name` і `district` є непорожніми рядками, `noiseLevel` — скінченне число від `0` до `120`, `status` — `active` або `inactive` (інакше відповідь `400` — `Invalid sensor data`);
  * лічильник `nextId` — сервер сам генерує ID нового датчика, тому після видалення датчика ID не повторюється в межах одного запуску сервера;
* **виконано самостійне завдання**:
  * **фільтрація списку датчиків** — `GET /api/sensors` підтримує необов'язкові параметри `req.query`: `?status=active`, `?district=Галицький`, а також обидва фільтри одночасно (`?status=inactive&district=Залізничний`); без фільтрів повертається повний список, якщо збігів немає — порожній масив і код `200`;
  * **статистика датчиків** — маршрут `GET /api/sensors/stats` (оголошено перед `/:id`) повертає кількість усіх, активних і неактивних датчиків та середній рівень шуму, обчислені через `filter()` і `reduce()`; для порожнього масиву середнє значення дорівнює `0`:
    ```json
    {
      "total": 5,
      "active": 4,
      "inactive": 1,
      "averageNoiseLevel": 66.4
    }
    ```
* **виконано локальний запуск** командою `npm run dev` та перевірено API через Postman:

  | № | Запит / умова | Очікуваний код | Отриманий результат |
  |---|---------------|----------------|---------------------|
  | 1 | `GET /api/sensors` | 200 | `200` — масив із 5 датчиків |
  | 2 | `GET /api/sensors/1` | 200 | `200` — датчик з `id = 1` |
  | 3 | `POST /api/sensors` (усі поля правильні) | 201 | `201` — створено датчик з `id = 6` |
  | 4 | `GET /api/sensors/6` | 200 | `200` — дані збігаються |
  | 5 | `PUT /api/sensors/6` (усі поля правильні) | 200 | `200` — змінено всі чотири поля |
  | 6 | `DELETE /api/sensors/6` | 204 | `204` — тіло порожнє |
  | 7 | `GET /api/sensors/6` (видалений) | 404 | `404` — `Sensor not found` |
  | 8 | `POST`: порожнє `name` | 400 | `400` — `Invalid sensor data` |
  | 9 | `POST`: `noiseLevel = "70"` | 400 | `400` — `Invalid sensor data` |
  | 10 | `PUT`: `status = unknown` | 400 | `400` — `Invalid sensor data` |
  | 11 | `GET /api/sensors/abc` | 400 | `400` — `Invalid sensor ID` |
  | 12 | `GET /api/sensors/999` | 404 | `404` — `Sensor not found` |

  Додатково перевірено: `POST` з `noiseLevel = 150` → `400` (`Invalid sensor data`), `POST` із синтаксично неправильним JSON → `400` (`Invalid JSON`), невідомий шлях → `404` (`Route not found`);
* **збережено зміни у GitHub-репозиторії `web`** в окрему підпапку `lab11`:
  ```text
  git add .
  git commit -m "Add sensors REST API"
  git push
  ```
* **оновлено застосунок на Render.com**: у створеному в лабораторній № 10 Web Service змінено Root Directory на `lab11`, після чого Render виконав нове розгортання (статус `Live`), і запити `GET`, `POST`, `PUT`, `DELETE` повторно перевірено через публічний URL.

## Результат
* **Посилання на опубліковану сторінку:**  
  [ephoriab5 P.S. Ruslan Yablonskyi KN41 pages](https://ephoriab5.github.io/web/)

* **Публічний URL API на Render:**  
  [https://acoustic-watch-server-kdnd.onrender.com/](https://acoustic-watch-server-kdnd.onrender.com/)  
  [https://acoustic-watch-server-kdnd.onrender.com/api/sensors](https://acoustic-watch-server-kdnd.onrender.com/api/sensors)  
  [https://acoustic-watch-server-kdnd.onrender.com/api/sensors/1](https://acoustic-watch-server-kdnd.onrender.com/api/sensors/1)  
  [https://acoustic-watch-server-kdnd.onrender.com/api/sensors/stats](https://acoustic-watch-server-kdnd.onrender.com/api/sensors/stats)  
  [https://acoustic-watch-server-kdnd.onrender.com/api/sensors?status=active](https://acoustic-watch-server-kdnd.onrender.com/api/sensors?status=active)

* **Скріншоти результатів виконання роботи:**  
  ![0](./images/11lab.png)
  ![1](./images/11_1lab.png)
  ![2](./images/11_2lab.png)

## Висновок
Під час виконання лабораторної роботи наявний Express-сервер «Акустична варта» було розширено до повноцінного REST API для датчиків. Код розділено на `app.js` (налаштування Express), `server.js` (запуск сервера) та окремий роутер `routes/sensors.routes.js` на основі `express.Router()`. Реалізовано всі CRUD-операції (`GET`, `POST`, `PUT`, `DELETE`), валідацію вхідних даних і ID, генерацію ID на сервері, коректні HTTP-коди `200`, `201`, `204`, `400`, `404` та `500`, обробку неправильного JSON і невідомих маршрутів. У самостійному завданні додано фільтрацію списку через `req.query` та маршрут статистики `/stats`. API перевірено через Postman локально і після оновлення застосунку на Render. Закріплено розуміння різниці між `req.params`, `req.query` та `req.body`, а також того, що дані в пам'яті процесу Node.js втрачаються після перезапуску сервера, тому для постійного зберігання потрібна база даних (MongoDB у наступній роботі).
