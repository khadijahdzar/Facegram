<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Follow extends Model
{
        protected $fillable = [
        'following_id',
        'follower_id',
        'status',
    ];

    public function follower()
    {
        return $this->belongsTo(User::class, 'follower_id');
    }
    public function following()
    {
        return $this->belongsTo(User::class, 'following_id');
    }
}
