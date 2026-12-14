#!/bin/sh
set -e

# Espera a que MySQL acepte conexiones y crea las tablas
until php artisan migrate --force; do
  echo "Esperando a MySQL..."
  sleep 3
done

# Carga los estudiantes de referencia (no duplica si ya existen)
php artisan db:seed --force

echo "Universidad B API iniciada en http://localhost:3002/api"
exec php artisan serve --host=0.0.0.0 --port=3002 --no-reload
