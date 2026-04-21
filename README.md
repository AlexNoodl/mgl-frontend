# MGL - Frontend Client

Фронтенд для проекта **MGL** — веб-приложение для поиска и отслеживания игр.

## Стек технологий

| Категория          | Технологии                                           |
|--------------------|------------------------------------------------------|
| Фреймворк          | Next.js 16 (App Router), React 19                    |
| Язык               | TypeScript 5                                         |
| Стилизация         | Tailwind CSS v4, shadcn/ui (Radix UI)               |
| Состояние          | Zustand 5 (persist)                                  |
| Запросы к API      | TanStack React Query v5                              |
| Формы              | React Hook Form + Zod                                |
| Интернационализация | next-intl (локаль `ru`)                              |
| Тесты              | Vitest + Testing Library + jsdom                     |
| Иконки             | SVG-спрайт (`public/sprite.svg`)                     |

## Быстрый старт

```bash
# 1. Установить зависимости
make install

# 2. Создать .env.local
make env

# 3. Запустить dev-сервер
make dev
```

Приложение будет доступно на [http://localhost:3000](http://localhost:3000).

## Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните значения:

```dotenv
# URL бэкенд API
NEXT_PUBLIC_BASE_URL=http://localhost:3001/api/v1/
```

## Make-команды

```
make help            Показать список всех команд
```

### Разработка

| Команда         | Описание                               |
|-----------------|----------------------------------------|
| `make install`  | Установить зависимости (`pnpm install`)|
| `make dev`      | Запустить dev-сервер                   |
| `make build`    | Собрать проект для продакшена          |
| `make start`    | Запустить production-сервер            |
| `make lint`     | Запустить линтер                       |

### Утилиты

| Команда       | Описание                                   |
|---------------|--------------------------------------------|
| `make clean`  | Удалить артефакты сборки и кэш             |
| `make env`    | Создать `.env.local` из `.env.example`     |



## SVG Иконки

Все иконки хранятся в `public/sprite.svg` как `<symbol>` элементы.

### Использование компонента Icon

```tsx
import { Icon } from "@/shared/ui"

// Базовое использование
<Icon name="heart" />

// С размером (устанавливает width и height)
<Icon name="search" size={20} />

// С отдельными размерами и стилями
<Icon name="arrow-left" width={16} height={16} className="text-neutral-400" />
```

Цвет иконки наследуется через CSS-свойство `color` → `currentColor`.

### Добавление новой иконки

1. Поместить SVG-файл в `src/assets/icons/` (например, `bookmark.svg`)
2. Запустить генератор:
   ```bash
   make generate-sprite
   # или
   pnpm generate-sprite
   ```
3. Иконка будет добавлена в `public/sprite.svg` с `id` равным имени файла без расширения
4. Добавить имя в тип `IconName` в `src/shared/ui/icon.tsx`:
   ```ts
   export const ICON_NAMES = [
       // ...существующие
       "bookmark", // ← добавить
   ] as const
   ```
5. Используйте: `<Icon name="bookmark" />`

## Docker

### Сборка и запуск

```bash
# Создать .env.local
make env

# Собрать образ
make docker-build

# Запустить
make docker-up

# Логи
make docker-logs
```

Приложение будет доступно на порту **3000**.

## Тесты

Тесты написаны с использованием **Vitest** + **Testing Library**.

```bash
# Запустить все тесты
make test

# С отчётом о покрытии (HTML + lcov)
make test-coverage

# Интерактивный UI
make test-ui
```

