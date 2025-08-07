
FROM php:8.0-apache

# RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"

# INSTALL REWRITE MODULE FOR APACHE
RUN a2enmod rewrite

# LOAD PHP EXTENSION INSTALLER TOOL
ADD https://github.com/mlocati/docker-php-extension-installer/releases/latest/download/install-php-extensions /usr/local/bin/
RUN chmod +x /usr/local/bin/install-php-extensions

# INSTALL PHP EXTENSIONS
RUN install-php-extensions gd xdebug zip pdo_mysql mysqli

# INSTALL GIT
RUN apt-get update && apt-get install --no-install-recommends git-all -y

# INSTALL COMPOSER
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# ADD NON-ROOT USER
RUN useradd -ms /bin/bash miniproject

# SET WORKDIR
WORKDIR /var/www/html

# RUN COMPOSER INSTALL
RUN \
    if [ -f "composer.json" ]; then \
        echo "composer.json exists, installing it's contents"; \
        composer install; \
    fi;

RUN chown -R miniproject:miniproject /var/www/html
USER miniproject
