all:
	cp backend/src/.env.example backend/src/.env
	cp frontend/src/.env.example frontend/src/.env
	docker network create "miniproject"
	docker-compose up -d --build; docker-compose exec backend composer install; docker-compose exec backend php artisan migrate --seed
