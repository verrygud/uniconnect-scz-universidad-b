<?php

namespace App\Providers;

use App\Repositories\EloquentStudentRepository;
use App\Repositories\StudentRepositoryInterface;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Inyección de dependencias: cuando alguien pida el contrato,
        // Laravel entrega la implementación con Eloquent (equivale al token de NestJS)
        $this->app->bind(StudentRepositoryInterface::class, EloquentStudentRepository::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
