# Звіт до лабораторної роботи № 9

## Тема
**Назва лабораторної роботи:** Створення простого Angular-застосунку («Todo list»)

## Мета роботи
Навчитися створювати простий Angular-застосунок, працювати з компонентом і шаблоном, відображати список даних, обробляти натискання кнопок, виконувати production build та публікувати готовий застосунок через GitHub Pages.

## Виконання роботи
Під час виконання лабораторної роботи було реалізовано:
* **перевірено середовище розробки** за допомогою команд `node -v`, `npm -v` та `ng version`:
  ```text
  Angular CLI       : 22.3.1
  Node.js           : 26.14.0
  Package Manager   : npm 11.21.3
  Operating System  : win32 x64
  ```
* **створено standalone Angular-проєкт `acoustic-watch`** у папці `lab9` командою `ng new acoustic-watch --directory=lab9 --routing=false --style=css --skip-tests --ssr=false --ai-config=none`;
* **описано модель датчика** у файлі `src/app/sensor.ts` за допомогою `export interface Sensor` з полями `id`, `name`, `district`, `noiseLevel` та `status` (`'active' | 'inactive'`);
* **реалізовано логіку компонента `App`** у файлі `src/app/app.ts`: підключено `FormsModule`, додано початковий список `sensors`, змінні форми `newName`, `newDistrict`, `newNoiseLevel`, а також методи `addSensor()`, `deleteSensor(id)` і `toggleStatus(id)`;
* **створено HTML-шаблон** у файлі `src/app/app.html`: додано форму введення нового датчика з двостороннім зв'язуванням `[(ngModel)]`, обробниками `(click)` та виведення списку карток через `@for (sensor of sensors; track sensor.id)` із блоком `@empty` та умовним класом `[class.inactive]`;
* **додано базове CSS-оформлення** у файлі `src/app/app.css` для сітки карток, форми додавання, кнопок дій та візуального розрізнення активних і неактивних датчиків;
* **виконано production-збірку** командою `ng build` і перевірено згенеровані файли у папці `dist/acoustic-watch/browser` (`index.html`, `main-L5UTFAJQ.js`, `styles-5INURTSO.css`, `favicon.ico`);
* **підготовлено проєкт до публікації** на GitHub Pages із включенням папок `src` та `dist`.

## Результат
* **Посилання на опубліковану сторінку:**  
  [ephoriab5 P.S. Ruslan Yablonskyi KN41 pages](https://ephoriab5.github.io/web/)  
  [Angular-застосунок № 9 (GitHub Pages)](https://ephoriab5.github.io/web/lab9/dist/acoustic-watch/browser/)

* **Скріншоти результатів виконання роботи:**  
  ![0](./images/9lab.png)

## Висновок
Під час виконання лабораторної роботи було створено простий standalone Angular-застосунок «Акустична варта» за принципом Todo list без використання стороннього backend. Було закріплено навички роботи з Angular CLI (`ng new`, `ng serve`, `ng build`), опису інтерфейсів TypeScript, прив'язки даних `[(ngModel)]`, рендерингу списків через `@for` з `track`, обробки подій `(click)`, а також складання production-версії застосунку у папку `dist/`.
