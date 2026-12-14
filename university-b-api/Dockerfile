# Universidad B - Laravel + Eloquent + MySQL
FROM php:8.4-cli

# Extensión de PHP para MySQL y herramientas que usa Composer
RUN apt-get update \
    && apt-get install -y --no-install-recommends git unzip \
    && docker-php-ext-install pdo_mysql \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

ENV COMPOSER_ALLOW_SUPERUSER=1
WORKDIR /var/www/html

# Primero solo composer.json para aprovechar la caché de Docker
COPY composer.json ./
RUN composer install --no-dev --no-interaction --prefer-dist --no-scripts --no-autoloader

COPY . .
RUN composer dump-autoload --optimize --no-dev \
    && sed -i 's/\r$//' docker-entrypoint.sh \
    && chmod +x docker-entrypoint.sh \
    && chmod -R 777 storage bootstrap/cache

EXPOSE 3002
CMD ["./docker-entrypoint.sh"]
