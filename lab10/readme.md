# Звіт до лабораторної роботи № 10

## Тема
**Назва лабораторної роботи:** Створення серверного застосунку на Node.js

## Мета роботи
Навчитися створювати простий серверний застосунок на Node.js та Express, запускати його локально, працювати з HTTP-маршрутами і розгортати сервер у мережі Інтернет на Render.com.

## Виконання роботи
Під час виконання лабораторної роботи було реалізовано:
* **перевірено середовище розробки** за допомогою команд `node -v`, `npm -v` та `git --version`:
  ```text
  Node.js : v26.14.0
  npm     : 11.21.3
  Git     : 2.51.0.windows.1
  ```
* **створено Node.js-проєкт `acoustic-watch-server`** у папці `lab10` командою `npm init -y`, яка згенерувала файл `package.json`;
* **встановлено Express** командою `npm install express`: пакет з'явився у розділі `dependencies` файлу `package.json`, створено `package-lock.json` та папку `node_modules`;
* **створено файл `.gitignore`**, у якому з Git виключено `node_modules/` та `.env`;
* **організовано структуру проєкту**:
  ```text
  lab10/
  ├── src/
  │   ├── data/
  │   │   └── sensors.js
  │   └── server.js
  ├── .gitignore
  ├── package.json
  └── package-lock.json
  ```
* **підготовлено дані датчиків** у файлі `src/data/sensors.js`: масив `sensors` із 5 датчиків (`id`, `name`, `district`, `noiseLevel`, `status`), який експортується через `export default` і тимчасово замінює базу даних;
* **налаштовано `package.json`**: додано `"type": "module"` для використання `import/export` та npm-скрипти `start` (`node src/server.js`) і `dev` (`node --watch src/server.js`);
* **створено Express-сервер** у файлі `src/server.js`: підключено `express.json()`, порт задається через `process.env.PORT || 3000`, сервер слухає адресу `0.0.0.0`;
* **реалізовано GET-маршрути**:
  * `GET /` — повертає повідомлення `{ "message": "Acoustic Watch API is running" }`;
  * `GET /api/sensors` — повертає масив усіх датчиків;
  * `GET /api/sensors/:id` — повертає один датчик за `req.params.id` (перетворення через `Number()` та пошук через `find()`), а якщо датчик не знайдено, повертає код `404` і повідомлення `Sensor not found`;
* **виконано локальний запуск** командою `npm run dev` (у терміналі виводиться `Server is running on port ...`) та перевірено API:

  | Метод | URL | Результат |
  |-------|-----|-----------|
  | GET | `/` | `200` — повідомлення про роботу сервера |
  | GET | `/api/sensors` | `200` — масив усіх датчиків |
  | GET | `/api/sensors/1` | `200` — датчик з `id = 1` |
  | GET | `/api/sensors/999` | `404` — `Sensor not found` |

* **завантажено серверний проєкт на GitHub** в окрему підпапку `lab10` наявного репозиторію `web`;
* **розгорнуто сервер на Render.com** як Web Service (Runtime: `Node`, Branch: `main`, Root Directory: `lab10`, Build Command: `npm install`, Start Command: `npm start`, Compute Plan: `Free`).

## Результат
* **Посилання на опубліковану сторінку:**  
  [ephoriab5 P.S. Ruslan Yablonskyi KN41 pages](https://ephoriab5.github.io/web/)

* **Публічний URL API на Render:**  
  [https://acoustic-watch-server-kdnd.onrender.com/](https://acoustic-watch-server-kdnd.onrender.com/)  
  [https://acoustic-watch-server-kdnd.onrender.com/api/sensors](https://acoustic-watch-server-kdnd.onrender.com/api/sensors)  
  [https://acoustic-watch-server-kdnd.onrender.com/api/sensors/1](https://acoustic-watch-server-kdnd.onrender.com/api/sensors/1)

* **Скріншоти результатів виконання роботи:**  
  ![0](./images/10lab.png)
  ![1](./images/10_1lab.png)
  ![2](./images/10_2lab.png)

## Висновок
Під час виконання лабораторної роботи було створено серверний застосунок «Акустична варта» на Node.js та Express. Закріплено навички створення Node.js-проєкту (`npm init -y`, `package.json`), встановлення npm-пакетів, використання ES-модулів (`"type": "module"`), створення GET-маршрутів, роботи з параметрами маршруту `req.params` та HTTP-кодами `200` і `404`, налаштування порту через `process.env.PORT`, запуску сервера через npm-скрипти `npm start` і `npm run dev`, а також розгортання серверного застосунку на Render.com з отриманням публічного URL API.
