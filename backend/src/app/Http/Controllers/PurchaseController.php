<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Repositories\UserRepository;
use App\Repositories\PurchaseRepository;
use App\Http\Resources\PurchaseCollection;

class PurchaseController extends Controller
{
    public UserRepository $userRepository;
    public PurchaseRepository $purchaseRepository;

    function __construct(UserRepository $userRepository, PurchaseRepository $purchaseRepository) {
        $this->userRepository = $userRepository;
        $this->purchaseRepository = $purchaseRepository;
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json([
            'message' => 'Purchases retrieved successfully',
            'data' => new PurchaseCollection($this->purchaseRepository->all())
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
            'items' => 'required|array',
            'items.*.id' => 'required|exists:items,id'
        ]);

        DB::beginTransaction();

        $data = $request->all();

        try {
            $user = $this->userRepository->find(auth()->user()->id);

            $user->purchases()->createMany(array_map(function ($item) {
                $convertedItem = convertToSnake($item);
                return ['item_id' => $convertedItem['id'], 'supplier_id' => $convertedItem['supplier_id']];
            }, $data['items']));

            DB::commit();

            return response()->json([
                'message' => 'Purchase is succesful'
            ], 201);
        } catch(\Exception $exception) {
            DB::rollBack();
            return response()->json(['message' => $exception->getMessage()], 500);
        }
    }
}
