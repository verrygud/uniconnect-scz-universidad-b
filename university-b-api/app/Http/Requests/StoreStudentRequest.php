<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

// Validación del POST /api/students (equivale al DTO de NestJS)
class StoreStudentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'student_code' => ['required', 'string', 'max:20', 'unique:students,student_code'],
            'identity_number' => ['required', 'string', 'max:20', 'unique:students,identity_number'],
            'first_name' => ['required', 'string', 'max:80'],
            'last_name' => ['required', 'string', 'max:80'],
            'program' => ['required', 'string', 'max:120'],
            'academic_level' => ['required', 'integer', 'between:1,10'],
            'gpa' => ['required', 'numeric', 'between:0,20'],
            'academic_status' => ['required', 'integer', 'in:1,2,3'],
        ];
    }
}
