
# Workwize e-commerce miniproject
Please fork this repository to a private repository.


## 💻 Introduction

It is a simple web application that allows users to register either as a supplier or as a customer. As a supplier you can add products to the store and as a customer you can add products to your cart and place an order (payment vendor integration is not included).

The application is built using the Laravel framework v9.19 on PHP 8.0. I used MySQL as a relational database. The frontend is built using React through Next.js and Redux. The frontend is styled with TailwindCSS. I choose to separate the backend and frontend into two separate directories. For the purposes of this miniproject they are stored in a monorepo, but if it had been a real project I would have choosen separate repositories for both. I'm familiar with Laravel's Vue/React integration, but I find it a better practice to separate the frontend and backend logic. This way the Laravel truly becomes an API and the frontend becomes independent.

As part of the project I created self made Dockerfile configurations to run the applications. After building the Dockerfiles I've connected them with docker-compose to run the application in a containerized environment. Also added the database and PHPMyAdmin to the docker-compose file to improve the Developer Experience.

## 💿 Installation

The first, and easier way is to start the application is to open up a terminal and run:
```bash
make
```

And then you can visit the site and start using it on localhost:9021!

The second way to run up the application:

Create .env files from the .env.example file for both directories.
The .env files should contain the appropriate configuration for both

```bash
cp backend/src/.env.example backend/src/.env
cp frontend/src/.env.example frontend/src/.env
```

Create a docker network running
```bash
docker network create "miniproject"
```

Then start up the project, run the following commands:

```bash
docker-compose up -d
```

This creates the neccessary containers and sets up the virtual network between them. It builds the backend service and the frontend service. It also creates a database container, and a PHPMyAdmin for interacting with the DB.

You can reach the servers in localhost at the following ports:
- Frontend: 9021
- Backend: 9022
- PHPMyAdmin: 9023

Visiting localhost:9023 you can login through PHPMyAdmin to the DB with the following credentials:
- Server to join: mysql
- Username: root
- Password: root

The docker compose already creates the database (named miniproject), but you have to manually run the DB migrations (for now 🙂)
Attach to the backend container with the following command:

```bash
docker-compose exec backend bash
```

Then run the following command to run the migrations:

```bash
composer install # install dependencies

php artisan migrate --seed # run migrations
```

If you wish to see the debug logs for the frontend compilation, you can attach to the frontend container with the following command:

```bash
docker-compose up frontend
```

