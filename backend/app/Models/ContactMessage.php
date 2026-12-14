<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactMessage extends Model
{
    protected $fillable = [
        'name',
        'email',
        'subject',
        'message',
        'locale',
        'ip_address',
        'user_agent',
        'status',
        'mail_dispatched',
        'read_at',
    ];

    protected $casts = [
        'mail_dispatched' => 'boolean',
        'read_at' => 'datetime',
    ];
}
