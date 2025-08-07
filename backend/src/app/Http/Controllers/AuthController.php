<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Repositories\UserRepository;
use App\Repositories\SupplierRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use App\Http\Resources\UserResource;

class AuthController extends Controller
{
    public UserRepository $userRepository;

    function __construct(UserRepository $userRepository) {
        $this->userRepository = $userRepository;
    }

    function store(Request $request) {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|min:6'
        ]);

        DB::beginTransaction();

        $data = $request->all();

        try {
            $user = $this->userRepository->findByEmail($data['email']);

            if(!$user || !Hash::check($data['password'], $user->password)) {
                return response()->json(['message' => 'Invalid credentials'], 401);
            }

            $token = $user->createToken('login', ['is-supplier' => $user->is_supplier]);

            DB::commit();
            
            return response()->json([
                'message' => 'Succesful login',
                'data' => [
                    'access_token' => $token->plainTextToken,
                    'user' => new UserResource($user)
                ]
            ], 201);
        } catch(\Exception $exception){
            DB::rollBack();
            return response()->json(['message' => $exception->getMessage()], 500);
        }
    }
}
