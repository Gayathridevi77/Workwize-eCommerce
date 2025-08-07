<?php

namespace App\Repositories;
use App\Models\Purchase;
use Illuminate\Database\Eloquent\Model;

class PurchaseRepository extends Repository
{
    protected $modelClass = Purchase::class;

}