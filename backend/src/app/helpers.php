<?php
use Illuminate\Support\Str;

function convertToSnake(array $data) {
    $return = [];
    foreach($data as $key => $value) {
        $return[Str::snake($key)] = $value;
    }

    return $return;
}