## Sevice Desk

Это копия работающего Sevice Desk для одной сервисной организации, который продолжает развиваться. Решены базовые задачи по работе с входящими инцидентами от пользователей клиентов, с которыми заключены контракты.

Посмотреть и потестировать можно здесь :link: [SDtest](https://www.sdtest.sb-i.ru)  
Логин: Admin  
Пароль: qwe123QWE

---

### Используемые технологии

:heavy_minus_sign: Frontend: `React`, `Typescript`, `Redux`, `Redux Toolkit`, `Material-UI`, `Axios`, `Socket IO`, `React Hook Forms`, `React Roter Dom`, `React To Print`, `XLSX`  
:heavy_minus_sign: Backend: `Node.js`, `Express`, `Express FileUpload`, `Express Validator`, `Socket IO`, `FS`, `JWT`, `Imap`, `NodeMailer`, `Mail parser`  
:heavy_minus_sign: Database: `Postgres`, `Sequelize`  
:heavy_minus_sign: DevOps: `Docker`, `Nginx`  
:heavy_minus_sign: Инструменты: `Eslint`, `Prettier`, `Lefthook`

---

### Что умеет на данный момент?

1. **Общее**  
   :heavy_check_mark: Разграничение прав доступа к сервисам на уровне ролей и группы ролей.  
   :heavy_check_mark: Полноэкранный режим.  
   :heavy_check_mark: Светлая или темная тема.  
   :heavy_check_mark: Стандартный или сжатый режим.  
   :heavy_check_mark: Сохранение настроек пользователей.

![Main](https://github.com/LapEv/SD/blob/main/img/main.png)

2. **Работа с инцидентами**  
   :heavy_check_mark: Фильтрация, сортировка, пагинация, перемещение столбцов, быстрый поиск.  
   :heavy_check_mark: Регистрация, корректировка инцидентов.  
   :heavy_check_mark: Автоматическая регистрация заявок из почты.  
   :heavy_check_mark: Учет времени SLA.  
   :heavy_check_mark: Сохранение, удаление актов выполненных работ.  
   :heavy_check_mark: Работа со статусами, уведомления о смене статуса, закрытие с вложениями, назачение исполнителей и ответственных сотрудников  
   :heavy_check_mark: Печать заданий.  
   :heavy_check_mark: Получение данных в xlsx.  
   :heavy_check_mark: Логирование.  
   :heavy_check_mark: Настройки: режим таблицы (компактный и стандартный), границы, уведомления о событиях, сохранение и редактирование шаблонов.  
   :heavy_check_mark: Интеграция с модулями **"Клиент"** и **"Инженерская"**.  
   :heavy_check_mark: Адаптация под мобильную версию.

![Incidents](https://github.com/LapEv/SD/blob/main/img/incs.png)
![IncidentsFilter](https://github.com/LapEv/SD/blob/main/img/incsFilter.png)
![IncidentsMenu](https://github.com/LapEv/SD/blob/main/img/incsMenu.png)
![IncidentsDarkTheme](https://github.com/LapEv/SD/blob/main/img/incsDarkTheme.png)
![IncidentsPrint](https://github.com/LapEv/SD/blob/main/img/incsPrint.png)
![IncidentsNewINC](https://github.com/LapEv/SD/blob/main/img/newINC.png)
![IncidentsMobile](https://github.com/LapEv/SD/blob/main/img/incsMobile.png)

3. **Инженерская**  
   :heavy_check_mark: Фильтрация, сортировка, просмотр инцидентов.  
   :heavy_check_mark: Закрытие инцидентов.  
   :heavy_check_mark: Сохранение актов выполненных работ.  
   :heavy_check_mark: Адаптация под мобильную версию.

![Engineer](https://github.com/LapEv/SD/blob/main/img/engineer.png)
![EngineerMobile](https://github.com/LapEv/SD/blob/main/img/engineerMobile.png)

4. **Клиенты**  
   :heavy_check_mark: Создание, редактирование, удаление клиента, его данных и контактов.  
   :heavy_check_mark: Создание, редактирование, удаление контракта.  
   :heavy_check_mark: Создание, редактирование, удаление объектов и адресов.  
   :heavy_check_mark: Привязка к конкретному контракту классификатора, объектов и адресов, уровней сервиса.  
   :heavy_check_mark: Адаптация под мобильную версию.

![Clients](https://github.com/LapEv/SD/blob/main/img/clients.png)
![ClientContracts](https://github.com/LapEv/SD/blob/main/img/clientContracts.png)
![ClientsMobile](https://github.com/LapEv/SD/blob/main/img/clientsMobile.png)
![ClientsMenu](https://github.com/LapEv/SD/blob/main/img/clientsMenu.png)

5. **Классификатор**  
   :heavy_check_mark: Создание, редактирование, удаление классификатора с моделями и типовыми неисправностями для последующего применения их к контрактам.  
   :heavy_check_mark: Адаптация под мобильную версию.

![Classifier](https://github.com/LapEv/SD/blob/main/img/classifier.png)
![ClassifierMobile](https://github.com/LapEv/SD/blob/main/img/classifierMobile.png)

6. **Уровни сервиса**  
   :heavy_check_mark: Создание, редактирование, удаление SLA и OLA для последующего применения их к контрактам.  
   :heavy_check_mark: Адаптация под мобильную версию.

![ServiceLevels](https://github.com/LapEv/SD/blob/main/img/serviceLevels.png)
![ServiceLevelsMobile](https://github.com/LapEv/SD/blob/main/img/serviceLevelsMobile.png)

7. **Пользователи**  
   :heavy_check_mark: Создание, редактирование, удаление (увольнение) пользователей.  
   :heavy_check_mark: Создание, редактирование, удаление ролей и их групп.  
   :heavy_check_mark: Создание, редактирование, удаление отделов, подразделений.  
   :heavy_check_mark: Адаптация под мобильную версию.

![Users](https://github.com/LapEv/SD/blob/main/img/users.png)
![UsersMobile](https://github.com/LapEv/SD/blob/main/img/usersMobile.png)

8. **Профиль**  
   :heavy_check_mark: Редактирование данных пользователя.  
   :heavy_check_mark: Выбор темы.  
   :heavy_check_mark: Адаптация под мобильную версию.

![Profile](https://github.com/LapEv/SD/blob/main/img/profile.png)
![Profile](https://github.com/LapEv/SD/blob/main/img/profileMobile.png)

9. **Настройки системы**  
   :heavy_check_mark: Редактирование данных системы.  
   :heavy_check_mark: Адаптация под мобильную версию.

![System](https://github.com/LapEv/SD/blob/main/img/system.png)
![SystemMobile](https://github.com/LapEv/SD/blob/main/img/systemMobile.png)

---

### Как запускать?

1. Убедитесь что у вас установлен `node` и `docker`
2. Выполните команду `yarn bootstrap` - это обязательный шаг, без него ничего работать не будет :)
3. Выполните команду `yarn dev`
4. Выполните команду `yarn dev --scope=client` чтобы запустить только клиент
5. Выполните команду `yarn dev --scope=server` чтобы запустить только server

### Как добавить зависимости?

В этом проекте используется `monorepo` на основе [`lerna`](https://github.com/lerna/lerna)

Чтобы добавить зависимость для клиента
`yarn lerna add {your_dep} --scope client`

Для сервера
`yarn lerna add {your_dep} --scope server`

И для клиента и для сервера
`yarn lerna add {your_dep}`

Если вы хотите добавить dev зависимость, проделайте то же самое, но с флагом `dev`
`yarn lerna add {your_dep} --dev --scope server`

### Тесты

Для клиента используется [`react-testing-library`](https://testing-library.com/docs/react-testing-library/intro/)

`yarn test`

### Линтинг

`yarn lint`

### Форматирование prettier

`yarn format`

### Production build

`yarn build`

И чтобы посмотреть что получилось

`yarn preview --scope client`
`yarn preview --scope server`

## Хуки

В проекте используется [lefthook](https://github.com/evilmartians/lefthook)
Если очень-очень нужно пропустить проверки, используйте `--no-verify` (но не злоупотребляйте :)

## Ой, ничего не работает :(

Откройте issue, я приду :)

## Автодеплой статики на vercel

Зарегистрируйте аккаунт на [vercel](https://vercel.com/)
Следуйте [инструкции](https://vitejs.dev/guide/static-deploy.html#vercel-for-git)
В качестве `root directory` укажите `packages/client`

Все ваши PR будут автоматически деплоиться на vercel. URL вам предоставит деплоящий бот

## Production окружение в докере

Перед первым запуском выполните `node init.js`

`docker compose up` - запустит три сервиса

1. nginx, раздающий клиентскую статику (client)
2. node, ваш сервер (server)
3. postgres, вашу базу данных (postgres)

Если вам понадобится только один сервис, просто уточните какой в команде
`docker compose up {sevice_name}`, например `docker compose up server`

---

## Автор

**Евгений Лапкин**

- GitHub: [@LapEv](https://github.com/LapEv)
- Email: e_lap@mail.ru
- Telegram: [@LapEv](https://t.me/LapEv)
