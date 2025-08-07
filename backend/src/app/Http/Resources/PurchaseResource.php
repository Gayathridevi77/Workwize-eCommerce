<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PurchaseResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'itemId' => $this->item_d,
            'supplierId' => $this->supplier_id,
            'user' => new UserResource($this->user),
            'item' => new ItemResource($this->item),
            'supplier' => new SupplierResource($this->supplier),
            'createdAt' => $this->created_at,
            'updatedAt' => $this->updated_at
        ];
    }
}
