<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'name', 'description', 'address'];

    public $timestamps = [
        'created_at',
        'updated_at',
    ];
}
