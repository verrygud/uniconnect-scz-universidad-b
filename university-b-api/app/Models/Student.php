<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// Modelo Eloquent (ORM de Laravel) asociado a la tabla "students"
class Student extends Model
{
    // Códigos de academic_status
    public const STATUS_ACTIVE = 1;
    public const STATUS_INACTIVE = 2;
    public const STATUS_GRADUATED = 3;

    protected $table = 'students';

    protected $fillable = [
        'student_code',
        'identity_number',
        'first_name',
        'last_name',
        'program',
        'academic_level',
        'gpa',
        'academic_status',
    ];

    protected $hidden = ['created_at', 'updated_at'];

    protected function casts(): array
    {
        return [
            'academic_level' => 'integer',
            'gpa' => 'float',
            'academic_status' => 'integer',
        ];
    }
}
