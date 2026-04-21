.PHONY: help dev build start lint test test-ui test-coverage install clean docker-build docker-up docker-down docker-logs generate-sprite

CYAN  = \033[0;36m
RESET = \033[0m

help: ## Показать список команд
	@echo ""
	@echo "$(CYAN)Доступные команды:$(RESET)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(CYAN)%-22s$(RESET) %s\n", $$1, $$2}'
	@echo ""


install: ## Установить зависимости
	pnpm install

dev: ## Запустить dev-сервер
	pnpm dev

build: ## Собрать проект для продакшена
	pnpm build

start: ## Запустить production-сервер (после build)
	pnpm start

lint: ## Запустить линтер
	pnpm lint


test: ## Запустить все тесты
	pnpm test --run

test-watch: ## Запустить тесты в watch-режиме
	pnpm test

test-ui: ## Открыть Vitest UI
	pnpm test:ui

test-coverage: ## Запустить тесты с отчётом о покрытии
	pnpm test:coverage


generate-sprite: ## Добавить новые иконки в SVG спрайт из src/assets/icons/
	pnpm generate-sprite


docker-build: ## Собрать Docker-образ
	docker compose build

docker-up: ## Запустить контейнер
	docker compose up -d

docker-down: ## Остановить и удалить контейнер
	docker compose down

docker-logs: ## Показать логи контейнера
	docker compose logs -f frontend

docker-restart: ## Перезапустить контейнер
	docker compose restart frontend


clean: ## Очистить артефакты сборки и кэш
	rm -rf .next node_modules/.cache coverage

env: ## Создать .env.local из .env.example
	@if [ ! -f .env.local ]; then \
		cp .env.example .env.local; \
		echo "Создан .env.local. Заполните переменные окружения."; \
	else \
		echo ".env.local уже существует."; \
	fi

