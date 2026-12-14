<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Tabla "students" de la Universidad B (nomenclatura en inglés, según el draw.io)
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('student_code', 20)->unique();      // UCB10
            $table->string('identity_number', 20)->unique();   // 4545448SC
            $table->string('first_name', 80);                  // Jose
            $table->string('last_name', 80);                   // Martinez
            $table->string('program', 120);                    // System Engineering
            $table->unsignedTinyInteger('academic_level');     // 3 (semestre)
            $table->decimal('gpa', 4, 2);                      // 17 (escala 0 a 20)
            $table->unsignedTinyInteger('academic_status');    // 1 = ACTIVE, 2 = INACTIVE, 3 = GRADUATED
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
