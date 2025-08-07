<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Repositories\UserRepository;
use App\Repositories\SupplierRepository;
use Illuminate\Support\Facades\DB;

class RegisterController extends Controller
{
    public UserRepository $userRepository;
    public SupplierRepository $supplierRepository;

    function __construct(UserRepository $userRepository, SupplierRepository $supplierRepository) {
        $this->userRepository = $userRepository;
        $this->supplierRepository = $supplierRepository;
    }

    function store(Request $request) {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'passwordConfirmation' => 'required|same:password',
            'isSupplier' => 'required|boolean',
            'supplier.name' => 'required_if:isSupplier,true',
            'supplier.address' => 'required_if:isSupplier,true',
            'supplier.description' => 'required_if:isSupplier,true'
        ]);

        DB::beginTransaction();

        try {

            $data = $request->all();

            $data['password'] = bcrypt($data['password']);
    
            $user = $this->userRepository->create(convertToSnake($data));
    
    
            if($data['isSupplier']) {
                $this->supplierRepository->create(convertToSnake($data['supplier'] + ['user_id' => $user->id]));
            }

            DB::commit();
            
            return response()->json([
                'message' => 'User created successfully',
                'user' => $user
            ], 201);
        } catch(\Exception $exception){
            DB::rollBack();
            return response()->json(['message' => $exception->getMessage()], 500);
        }
    }
}
