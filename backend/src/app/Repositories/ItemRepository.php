<?php

namespace App\Repositories;
use App\Models\Item;

class ItemRepository extends Repository
{
    protected $modelClass = Item::class;
    
}