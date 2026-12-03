# Звіт до лабораторної роботи № 8

## Тема
**Назва лабораторної роботи:** Робота з даними з API на TypeScript

## Мета роботи
Навчитися описувати структуру даних із публічного REST API за допомогою `interface` у TypeScript, виконувати HTTP-запит через `fetch()` із використанням `async/await`, передавати типізований масив `Sensor[]` між функціями, типізувати DOM-елементи, компілювати TypeScript у JavaScript та відображати отримані дані на HTML-сторінці «Акустична варта».

## Виконання роботи
Під час виконання лабораторної роботи було реалізовано:
* **підключено TypeScript до проєкту**: виконано команди `npm init -y`, `npm install -D typescript` та `npx tsc --init`, а також налаштовано конфігурацію у `tsconfig.json` (`target: "ES2020"`, `module: "ES2020"`, `strict: true`, `rootDir: "./src"`, `outDir: "./dist"`);
* **організовано структуру папок**: створено `src/sensors.ts` для вихідного TypeScript-коду та `dist/sensors.js` для скомпільованого JavaScript;
* **описано структуру сенсора** за допомогою `interface Sensor` (`id`, `name`, `district`, `noiseLevel`, `status`);
* **типізовано DOM-елементи** за допомогою `document.querySelector<HTMLDivElement>("#sensors-list")` та перевірки контейнера на `null`;
* **реалізовано функцію `loadSensors(): Promise<void>`**, яка через `fetch()` та `async/await` виконує GET-запит до MockAPI (`https://6b0021637fc363ccff09d6a9.mockapi.io/api/v1/sensors`), перевіряє `response.ok`, читає JSON у масив `Sensor[]` і обробляє помилки через `try...catch`;
* **реалізовано функцію `renderSensors(sensors: Sensor[]): void`**, яка очищує контейнер і створює HTML-картки сенсорів через `document.createElement("div")` та `appendChild(card)`, а також збережено фільтрацію за районом і критичним статусом;
* **виконано компіляцію TypeScript** командою `npx tsc` та підключено згенерований файл `./dist/sensors.js` у `index.html` через `<script type="module" src="./dist/sensors.js"></script>`.

## Результат
* **Посилання на опубліковану сторінку:**  
  [ephoriab5 P.S. Ruslan Yablonskyi KN41 pages](https://ephoriab5.github.io/web/)

* **Скріншоти результатів виконання роботи:**  
  ![0](./assets/images/8lab.png)
  ![1](./assets/images/8_1lab.png)

## Висновок
Під час виконання лабораторної роботи було налаштовано середовище TypeScript (`package.json`, `tsconfig.json`) і переведено завантаження даних із MockAPI на TypeScript. Закріплено навички опису структури даних за допомогою `interface`, роботи з `fetch()` та `async/await`, типізації масиву `Sensor[]` і DOM-елементів, а також компіляції `.ts`-файлів у `.js` через `npx tsc`.
