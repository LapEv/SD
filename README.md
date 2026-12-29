# Service Desk

Кастомизированная версия работающего Service Desk для сервисной организации.
Проект продолжает развиваться.

Система закрывает полный цикл работы с инцидентами: обращения регистрируются
как в веб-интерфейсе, так и **автоматически из входящих писем клиентов**
(IMAP). Соблюдаются контрактные обязательства — SLA и внутренние OLA,
cron-задачи контролируют сроки и закрывают решённые инциденты по истечении
настраиваемого срока. О каждом изменении клиенты и исполнители получают
email-уведомление с текущим статусом и комментарием; изменения в интерфейсе
доставляются в реальном времени через Socket.IO.

Посмотреть и потестировать можно здесь :link: [SDtest](https://www.sdtest.sb-i.ru)  
Логин: Admin  
Пароль: qwe123QWE

---

## Возможности

- Регистрация и ведение инцидентов: исполнители, ответственные, статусы,
  журнал изменений, вложения и акты
- Контрактная модель: договоры, SLA/OLA, виды работ и выполненные работы
- Приём обращений из почтового сервера (IMAP + mailparser)
- Автоматическая рассылка уведомлений о статусах (nodemailer)
- Автозакрытие решённых инцидентов по настраиваемому сроку (cron)
- Справочники: клиенты, контакты, объекты, регионы, классификатор
  оборудования и моделей, типовые неисправности
- Управление пользователями, ролями и структурой организации

## Стек

- **Client:** TypeScript, React 19 с серверным рендерингом (SSR + hydration),
  Vite, Redux Toolkit, MUI v7 (X Data Grid, X Date Pickers), Emotion,
  react-hook-form, Socket.IO client
- **Server:** TypeScript, Node.js, Express 5, Socket.IO, Sequelize + PostgreSQL,
  JWT-авторизация, cron-задачи
- **Инфраструктура:** Docker Compose, nginx, lerna (monorepo), lefthook

## Архитектура

```mermaid
flowchart LR
    B[Браузер] --> N[nginx]
    N --> C[React-клиент SSR]
    C --> S[Node.js API + Socket.IO]
    S --> P[(PostgreSQL)]
    M[IMAP-почта] --> S
    S -->|nodemailer| U[Пользователи]
    T[cron-задачи] --> S
```

Первый ответ клиенту формируется на сервере (SSR), затем приложение
гидратируется и работает как SPA.

## Архитектура фронтенда

- Слой фасадных хуков над Redux: компоненты не знают о `dispatch`,
  работают с парой `[state, actions]` (`useIncidents`, `useContracts`, ...)
- Оптимистичные обновления статусов и назначений с откатом при ошибке запроса
- Реальное время: изменения других пользователей и инциденты из почты
  приходят по одному сокет-каналу и синхронизируются со стором
- Универсальные фильтрующие хуки (`useFilteredData`, `useFilteredSortedDataByArray`)
  без привязки к сущностям

## API

REST API под `/api`. Ключевые группы:

**Инциденты:** `incidents`, `incidentLogs`, `incidentStatuses`, `files`,
`engineer` — CRUD, смена статуса/исполнителя/ответственного, журнал,
вложения.

**Контрактная модель:** `sla`, `ola`, `contracts`, `typesOfWork`,
`typesCompletedWork`.

**Справочники:** `clients` / `clientsGroup`, `contacts`, `objects`,
`regions` / `address`, `divisions` / `departments`, `users` / `roles` /
`rolesGroup` / `userCategory`.

**Классификатор:** `classifierEquipments`, `classifierModels`,
`typicalMalfunctions`.

Служебные endpoints — `system`.

## Запуск

Требуются Node.js и Docker.

```bash
yarn bootstrap   # обязательный первый шаг
yarn dev         # клиент и сервер в режиме разработки
```

### Production (Docker)

```bash
node init.js
docker compose up
```

Поднимаются три сервиса: nginx (раздаёт клиентскую статику), Node-сервер
и PostgreSQL. Переменные окружения задаются через `.env` — см. `{.env.example}`.

## Разработка

- Зависимость для клиента: `yarn lerna add {dep} --scope client`
- Для сервера: `yarn lerna add {dep} --scope server`
- Тесты: `yarn test`, линтинг: `yarn lint`, форматирование: `yarn format`
- Build: `yarn build`, превью: `yarn preview --scope client | server`

## Roadmap

- [ ] Скриншоты интерфейса
- [ ] Портал самообслуживания для клиентов
- [ ] Дашборд метрик SLA
- [ ] База знаний по типовым неисправностям

## License

[MIT](LICENSE)
