<?php

namespace App\Repositories;

use App\Interfaces\RepositoryInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Model;


abstract class Repository implements RepositoryInterface
{
    protected $modelClass;

    protected Model $model;

    protected Request $request;

    public function __construct(Request $request)
    {
        $this->model = $this->resolveModel();
        $this->request = $request;
    }

    public function all()
    {   
        $query = $this->request->query();
        $filters = $query['filter'] ?? []; 
        $query = $this->model->query();
        foreach($filters as $filter => $value) {
            $query = $query->where($filter, $value);
        }
        return $query->get();
    }

    public function find($id)
    {
        return $this->model->findOrFail($id);
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function update(array $data, $id)
    {
        $record = $this->model->find($id);
        $record->fill($data);
        $record->save();
        return $record;
    }

    public function delete($id)
    {
        return $this->model->destroy($id);
    }

    protected function resolveModel()
    {
        return app($this->modelClass);
    }
}