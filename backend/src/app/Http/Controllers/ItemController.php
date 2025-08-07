<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Repositories\ItemRepository;
use Illuminate\Support\Facades\DB;
use App\Http\Resources\ItemCollection;
use App\Http\Resources\ItemResource;

class ItemController extends Controller
{
    protected ItemRepository $itemRepository;
    function __construct(ItemRepository $itemRepository) {
        $this->itemRepository = $itemRepository;
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json([
            'message' => 'Items retrieved successfully',
            'data' => new ItemCollection($this->itemRepository->all())
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $this->validate($request, [
            'name' => 'required',
            'price' => 'required|numeric|min:1',
            'description' => 'required',
            'imageUrl' => 'required|url',
        ]);

        $data = $request->all();

        DB::beginTransaction();

        try {
            $data['supplier_id'] = auth()->user()->supplier->id;
            $item = $this->itemRepository->create(convertToSnake($data));

            DB::commit();

            return response()->json([
                'message' => 'Item created successfully',
                'data' => new ItemResource($item)
            ], 201);
        } catch(\Exception $exception) {
            DB::rollBack();
            return response()->json(['message' => $exception->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        return response()->json([
            'message' => 'Item retrieved successfully',
            'data' => new ItemResource($this->itemRepository->find($id))
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $this->validate($request, [
            'name' => 'required',
            'price' => 'required|numeric|min:1',
            'description' => 'required',
            'imageUrl' => 'required|url',
        ]);

        $data = $request->all();

        DB::beginTransaction();

        try {
            $item = $this->itemRepository->update(convertToSnake($data), $id);

            DB::commit();

            return response()->json([
                'message' => 'Item updated successfully',
                'data' => new ItemResource($item)
            ], 200);
        } catch(\Exception $exception) {
            DB::rollBack();
            return response()->json(['message' => $exception->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        DB::beginTransaction();

        try {
            $this->itemRepository->delete($id);

            DB::commit();

            return response()->json([
                'message' => 'Item deleted successfully',
            ], 200);
        } catch(\Exception $exception) {
            DB::rollBack();
            return response()->json(['message' => $exception->getMessage()], 500);
        }
    }
}
