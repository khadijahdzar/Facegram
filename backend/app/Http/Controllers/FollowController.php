<?php

namespace App\Http\Controllers;

use App\Models\Follow;
use App\Models\User;
use Illuminate\Http\Request;

class FollowController extends Controller
{
    public function follow(Request $request, $username)
    {
        $target = User::where('username', $username)->firstOrFail();
        $user = $request->user();

        if ($target->id === $user->id) {
            return response()->json([
                'status' => 'error',
                'message' => 'Tidak dapat mengikuti akun sendiri.',
            ], 400);
        }

        $status = $target->is_private ? 'pending' : 'accepted';

        Follow::updateOrCreate([
            'follower_id' => $user->id,
            'following_id' => $target->id,
        ], [
            'status' => $status,
        ]);

        return response()->json([
            'status' => 'success',
            'data' => ['status' => $status],
        ], 201);
    }

    public function unfollow(Request $request, $username)
    {
        $target = User::where('username', $username)->firstOrFail();

        Follow::where('follower_id', $request->user()->id)
            ->where('following_id', $target->id)
            ->delete();

        return response()->json([
            'status' => 'success',
        ]);
    }

    public function following(Request $request)
    {
        $following = $request->user()->following()
            ->wherePivot('status', 'accepted')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $following,
        ]);
    }
}