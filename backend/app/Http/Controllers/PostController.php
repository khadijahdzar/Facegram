<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Follow;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $followingIds = Follow::where('follower_id', $request->user()->id)
            ->where('status', 'accepted')
            ->pluck('following_id');

        $posts = Post::with('user')
            ->where(function ($query) use ($request, $followingIds) {
                $query->where('user_id', $request->user()->id)
                    ->orWhereIn('user_id', $followingIds);
            })
            ->latest()
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $posts,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'caption' => 'nullable|string',
            'image' => 'required|image|max:2048',
        ]);

        $data['image_path'] = $request->file('image')
            ->store('posts', 'public');

        $post = $request->user()->posts()->create($data);

        return response()->json([
            'status' => 'success',
            'data' => $post,
        ], 201);
    }

    public function destroy(Request $request, $id)
    {
        $post = Post::findOrFail($id);

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'status' => 'forbidden',
                'message' => 'Tidak boleh menghapus postingan orang lain.',
            ], 403);
        }

        Storage::disk('public')->delete($post->image_path);
        $post->delete();

        return response()->json(null, 204);
    }
}