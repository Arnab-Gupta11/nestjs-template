.PHONY: help install dev build prod test cov lint db-up db-down db-migrate db-seed clean

# Variables
DC=docker compose
DC_DEV=$(DC) -f docker-compose.dev.yml
PM=pnpm

help: ## Show this help message
	@echo "Usage: make [command]"
	@echo ""
	@echo "Commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies using pnpm
	$(PM) install

dev: ## Start application in development mode (local)
	$(PM) run start:dev

dev-docker: ## Start application in development mode (Docker)
	$(DC_DEV) up --build

build: ## Build the application
	$(PM) run build

prod: ## Start application in production mode (Docker)
	$(DC) up -d --build

test: ## Run unit tests
	$(PM) run test

test-e2e: ## Run E2E tests
	$(PM) run test:e2e

cov: ## Run tests with coverage
	$(PM) run test:cov

lint: ## Run ESLint and Prettier
	$(PM) run lint:fix

db-up: ## Start only PostgreSQL and Redis using Docker
	$(DC) up -d postgres redis

db-down: ## Stop all Docker containers
	$(DC) down -v
	$(DC_DEV) down -v

db-migrate: ## Run Prisma database migrations
	$(PM) run db:migrate

db-seed: ## Run Prisma database seed
	$(PM) run db:seed

clean: ## Clean node_modules, dist, and coverage folders
	rm -rf node_modules dist coverage
