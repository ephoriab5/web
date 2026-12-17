# Звіт до лабораторної роботи № 12

## Тема
**Назва лабораторної роботи:** Операції CRUD та пошук даних з використанням агрегацій в MongoDB

## Мета роботи
Навчитися підключати MongoDB до Express, описувати дані схемою Mongoose, виконувати CRUD, фільтрувати та сортувати документи, повертати сторінки результатів, будувати aggregation pipelines, перевіряти API і розгортати сервер на Render.

## Виконання роботи
Під час виконання лабораторної роботи було виконано:

* **додано до репозиторію `web` папку `lab12`** з проєктом `acoustic-watch-server` (приклад проєкту з архіву classroom) та виконано `git push`;
* **перевірено середовище та встановлено залежності** командою `npm install`:
  ```text
  acoustic-watch-server@1.1.0
  +-- dotenv@17.4.2
  +-- express@5.3.0
  `-- mongoose@9.13.2
  ```
  Локальні тести (`npm test`) — `7 pass, 0 fail`;
* **структура проєкту**:
  ```text
  lab12/
  ├── src/
  │   ├── config/database.js                  ← підключення до MongoDB
  │   ├── models/sensor.model.js              ← схема та модель Sensor
  │   ├── controllers/sensor.controller.js    ← CRUD
  │   ├── controllers/query.js                ← перевірка req.query, фільтри, сортування, пагінація
  │   ├── controllers/statistics.controller.js← aggregation pipelines
  │   ├── routes/sensor.routes.js             ← маршрути /api/sensors
  │   ├── services/seed.js                    ← наповнення порожньої колекції
  │   ├── app.js
  │   └── server.js
  ├── scripts/seed.js
  ├── data/sensors.json                       ← 30 навчальних датчиків
  ├── examples/aggregation.mongodb.js         ← приклади для Playground
  ├── test/
  ├── requests.http
  ├── .env.example
  ├── .gitignore
  ├── package.json / package-lock.json
  ├── README.md
  ├── report.md
  └── screenshots/
  ```
* **створено MongoDB Atlas**: зареєстровано обліковий запис, створено безкоштовний кластер `Cluster0` (Free, AWS / Frankfurt, MongoDB 8.0), користувача бази даних та дозволено доступ з мережі (`0.0.0.0/0`) для Render. Рядок підключення має вигляд (пароль у звіт не вноситься):
  ```text
  mongodb+srv://USER:PASSWORD@cluster0.jwblnfo.mongodb.net/acoustic_guard?retryWrites=true&w=majority&appName=Cluster0
  ```
* **розгорнуто сервер на Render.com**: створено Web Service `acoustic-watch-server-lab12` (Free) з репозиторію `ephoriab5/web`, гілка `main`:
  * Root Directory — `lab12`;
  * Build Command — `npm install`, Start Command — `npm start`;
  * у вкладці Environment додано змінні:
    ```text
    PORT=3000
    MONGODB_URI=mongodb+srv://USER:PASSWORD@HOST/acoustic_guard?retryWrites=true&w=majority
    MONGODB_DB=acoustic_guard
    SEED_ON_START=true
    CORS_ORIGIN=http://localhost:4200
    ```
  * у логах розгортання:
    ```text
    MongoDB connected: acoustic_guard
    Seed inserted 30 demo sensors
    HTTP port 3000
    ==> Your service is live 🎉
    ```
  Під час першого розгортання сервер завершився з `Startup failed: MongoServerError` — у `MONGODB_URI` був вказаний неправильний пароль. Після виправлення змінної деплой пройшов успішно (статус `Live`);
* **перевірено кінцеві точки** на публічному URL:

  | № | Запит | Очікування | Отриманий результат |
  |---|-------|------------|---------------------|
  | 1 | `GET /` | список endpoints | `200` — `service: "Acoustic Guard"` і 8 endpoints |
  | 2 | `GET /health` | БД підключена | `200` — `{"status":"ok","database":"connected"}` |
  | 3 | `GET /api/sensors` | 30 документів | `200` — масив із 30 датчиків |
  | 4 | `GET /api/sensors?status=active&location=Львів` | 3 записи | `200` — 3 датчики |
  | 5 | `GET /api/sensors?page=2&limit=10` | 10 записів, total=30 | `200` — `page 2, limit 10, total 30, totalPages 3` |
  | 6 | `GET /api/sensors?sort=batteryLevel&order=asc&page=1&limit=5` | від 12 | `200` — перший датчик із зарядом 12 |
  | 7 | `GET /api/sensors/statistics/summary` | total 30, active 15, inactive 10, lowBattery 5 | `200` — `total 30, active 15, inactive 10, lowBattery 5, avgBattery 56.5, avgNoise 62, maxNoise 94` |
  | 8 | `GET /api/sensors/statistics/by-location` | 5 міст | `200` — 5 міст по 6 датчиків; Львів: `avgBattery 54.5, avgNoise 60, minNoise 30, maxNoise 90` |
  | 9 | `GET /api/sensors/statistics/by-status` | 15 / 10 / 5 | `200` — `active 15, inactive 10, maintenance 5` |
  | 10 | `GET /api/sensors/statistics/low-battery` | 5 елементів, перший Sensor-001 | `200` — 5 датчиків, перший `Sensor-001` (12 %), `isCritical: true` |
  | 11 | `GET /api/sensors/statistics/top-noise?limit=5` | 5 елементів, перший Sensor-030 | `200` — перший `Sensor-030`, Тернопіль, 94 дБ |
  | 12 | `GET /api/sensors/search?location=Львів&minNoise=40&page=1&limit=5` | 5 датчиків, total=5, totalPages=1 | `200` — 5 датчиків, `total 5, totalPages 1` |
  | 13 | `POST /api/sensors` `{"name":"Demo-test","location":"Львів","batteryLevel":50,"noiseLevel":45}` | 201 | `201` — новий `_id`, `status: active`, `isOnline: true` |
  | 14 | `GET /api/sensors/{id}` | 200 | `200` — створений документ |
  | 15 | `PUT /api/sensors/{id}` `{"batteryLevel":75}` | 200 | `200` — `batteryLevel: 75`, інші поля без змін |
  | 16 | `DELETE /api/sensors/{id}` | 204 | `204` — тіло порожнє |
  | 17 | повторний `DELETE /api/sensors/{id}` | 404 | `404` — `{"error":"Not found"}` |
  | 18 | `POST` з `batteryLevel: 101` | 400 | `400` — помилка валідації |
  | 19 | `GET /api/sensors/123` | 400 | `400` — `Invalid ObjectId` |

  Тестовий запис `Demo-test` видалено, тому в колекції залишились 30 навчальних документів і статистика збігається з еталонною;
* **перевірено документи в Atlas** (Data Explorer → `acoustic_guard` → `sensors`): 30 документів, індекси `_id_`, `location_1`, `status_1`, `batteryLevel_1`.

## Результат
* **Публічний URL API на Render:**  
  [https://acoustic-watch-server-lab12.onrender.com/](https://acoustic-watch-server-lab12.onrender.com/)  
  [https://acoustic-watch-server-lab12.onrender.com/health](https://acoustic-watch-server-lab12.onrender.com/health)  
  [https://acoustic-watch-server-lab12.onrender.com/api/sensors](https://acoustic-watch-server-lab12.onrender.com/api/sensors)  
  [https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/summary](https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/summary)  
  [https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/by-location](https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/by-location)  
  [https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/by-status](https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/by-status)  
  [https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/low-battery](https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/low-battery)  
  [https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/top-noise?limit=5](https://acoustic-watch-server-lab12.onrender.com/api/sensors/statistics/top-noise?limit=5)

* **Скріншоти результатів виконання роботи:**

  MongoDB Atlas — кластер:  
  ![Atlas cluster](./screenshots/01-atlas-cluster.jpg)

  Render — Root Directory, змінні середовища, логи, успішний деплой:  
  ![Render root directory](./screenshots/02-render-root-directory.jpg)
  ![Render environment](./screenshots/03-render-environment.jpg)
  ![Render logs](./screenshots/04-render-logs.jpg)
  ![Render deploy live](./screenshots/04a-render-deploy-live.jpg)

  Виклики кінцевих точок:  
  ![GET /](./screenshots/05-root.png)
  ![GET /health](./screenshots/06-health.png)
  ![GET /api/sensors](./screenshots/07-sensors.png)
  ![Фільтр](./screenshots/08-filter-status-location.png)
  ![Пагінація](./screenshots/09-pagination.png)
  ![Сортування](./screenshots/10-sort-battery.png)
  ![summary](./screenshots/11-statistics-summary.png)
  ![by-location](./screenshots/12-statistics-by-location.png)
  ![by-status](./screenshots/13-statistics-by-status.png)
  ![low-battery](./screenshots/14-statistics-low-battery.png)
  ![top-noise](./screenshots/15-statistics-top-noise.png)
  ![search](./screenshots/16-search.png)
  ![POST](./screenshots/17-post-create.png)
  ![GET by id](./screenshots/18-get-by-id.png)
  ![PUT](./screenshots/19-put-update.png)
  ![DELETE](./screenshots/20-delete.png)
  ![DELETE 404](./screenshots/21-delete-again-404.png)
  ![POST 400](./screenshots/22-post-invalid-400.png)
  ![Invalid id 400](./screenshots/23-invalid-id-400.png)

  Документи в MongoDB Atlas:  
  ![Atlas documents](./screenshots/24-atlas-sensors-documents.jpg)
  ![Atlas table](./screenshots/25-atlas-sensors-table.jpg)
  ![Atlas indexes](./screenshots/26-atlas-sensors-indexes.jpg)

## Контрольні запитання
1. **Чому записи залишаються після перезапуску Node.js?** Дані зберігаються не в масиві в пам'яті процесу, а в MongoDB Atlas — окремому постійному сховищі. Після перезапуску сервер знову підключається до бази й читає ті самі документи.
2. **Що відбудеться, якщо HTTP-сервер стартує до `mongoose.connect()`?** Сервер почне приймати запити, коли бази ще немає: запити до моделей зависатимуть або завершаться помилкою. Тому в `server.js` спочатку виконується `await connectDatabase()`, і лише потім `app.listen()`; якщо база недоступна — процес завершується з кодом 1.
3. **Чим Schema, Model та Document відрізняються у вашому коді?** `sensorSchema` описує поля та правила (типи, `required`, `enum`, `min/max`, індекси). `Sensor = mongoose.model('Sensor', sensorSchema)` — модель для запитів (`find`, `create`, `aggregate`…). Document — окремий екземпляр моделі, наприклад результат `Sensor.findById(id)`.
4. **Чому старий числовий id більше не підходить до `findById()`?** MongoDB використовує `_id` типу ObjectId (24-символьний hex-рядок). Число на кшталт `1` не є коректним ObjectId, тому `idOf()` повертає `400 Invalid ObjectId`.
5. **Як перевірити, чи ObjectId коректний, але документа немає?** Спочатку `mongoose.isObjectIdOrHexString(id)` перевіряє формат (інакше 400). Якщо формат правильний, а `findById` повертає `null`, функція `found()` віддає `404 {"error":"Not found"}`.
6. **Чим `$match` відрізняється від `$group`?** `$match` лише відбирає документи за умовою, не змінюючи їхню структуру. `$group` об'єднує документи за ключем `_id` і обчислює підсумки (`$sum`, `$avg`, `$min`, `$max`), повертаючи нові документи іншої форми.
7. **Як `$cond` дає змогу підрахувати active та inactive?** `{ $sum: { $cond: [{ $eq: ['$status','active'] }, 1, 0] } }` — для кожного документа повертає 1, якщо умова виконується, інакше 0, а `$sum` додає ці значення. Аналогічно для `inactive`.
8. **Як `$project` змінює форму відповіді?** Залишає, прибирає або перейменовує поля: `{ _id: 0 }` прибирає технічний `_id`, `location: '$_id'` перейменовує ключ групи на `location`.
9. **Чому порядок `$sort` та `$limit` має значення?** Спочатку треба відсортувати (`noiseLevel: -1`), а потім взяти перші N. Якщо поставити `$limit` першим, буде відсортовано довільні N документів, а не найгучніші.
10. **Як `$facet` повертає сторінку і загальну кількість?** Після `$match` і `$sort` `$facet` запускає над тим самим входом дві гілки: `data` (`$skip`, `$limit`, `$project`) — сторінка, `metadata` (`$count: 'total'`) — загальна кількість. Результат — один об'єкт, `total` береться з `metadata[0]?.total ?? 0`.
11. **Як відрізнити COLLSCAN від IXSCAN у `explain()`?** У `executionStats` / `winningPlan` стадія `COLLSCAN` означає перегляд усієї колекції, `IXSCAN` — використання індексу. Також порівнюють `totalDocsExamined` і `nReturned`.
12. **Чому `MONGODB_URI` не можна публікувати та як передати його на Render?** URI містить логін і пароль користувача БД — будь-хто з ним отримає доступ до бази. Його зберігають у локальному `.env` (є в `.gitignore`), а на Render задають через вкладку **Environment** як змінну `MONGODB_URI`; у коді читається `process.env.MONGODB_URI`.

## Висновок
Під час виконання лабораторної роботи сервер «Акустична варта» переведено зі зберігання даних у масиві JavaScript на базу MongoDB Atlas через Mongoose. Описано схему датчика з валідацією та індексами, реалізовано CRUD з перевіркою тіла запиту й ObjectId, фільтрацію, сортування та пагінацію через безпечний розбір `req.query`, а також аналітику на aggregation pipelines (`$match`, `$group`, `$project`, `$sort`, `$limit`, `$set`, `$facet`). Створено безкоштовний кластер Atlas, наповнено колекцію `sensors` 30 навчальними документами, сервер розгорнуто на Render зі змінними середовища. Усі кінцеві точки перевірено на публічному URL, отримані результати збігаються з очікуваними в методичних вказівках.
