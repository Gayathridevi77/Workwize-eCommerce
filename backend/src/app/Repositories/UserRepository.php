<?php

namespace App\Repositories;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class UserRepository extends Repository
{
    protected $modelClass = User::class;

    // protected User $model;
    
    
    public function findByEmail(string $email): User | null
    {
        return $this->model->where('email', $email)->first();
    }
}