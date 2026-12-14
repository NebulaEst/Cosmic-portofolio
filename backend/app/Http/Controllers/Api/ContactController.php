<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // Honeypot check: silent 201 for bots without storing noise
        if ($request->filled('website') || $request->filled('_gotcha')) {
            return response()->json([
                'ok' => true,
                'message' => 'Transmission received.',
            ], 201);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:160'],
            'subject' => ['required', 'string', 'min:3', 'max:200'],
            'message' => ['required', 'string', 'min:10', 'max:4000'],
            'locale' => ['nullable', 'in:en,id'],
        ]);

        $contact = ContactMessage::create([
            'name' => trim($validated['name']),
            'email' => trim($validated['email']),
            'subject' => trim($validated['subject']),
            'message' => trim($validated['message']),
            'locale' => $validated['locale'] ?? 'en',
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 512),
            'status' => 'unread',
            'mail_dispatched' => false,
        ]);

        $mailDispatched = false;
        $recipient = config('mail.contact_recipient', env('MAIL_TO_ADDRESS', 'raflyalrazaq@gmail.com'));

        if (!empty($recipient)) {
            try {
                Mail::to($recipient)->send(new ContactMessageReceived($contact));
                $mailDispatched = true;
                $contact->update(['mail_dispatched' => true]);
            } catch (\Throwable $e) {
                Log::warning('Contact notification email failed to dispatch.', [
                    'contact_id' => $contact->id,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return response()->json([
            'ok' => true,
            'id' => $contact->id,
            'mail_dispatched' => $mailDispatched,
            'message' => $contact->locale === 'id'
                ? 'Pesan Anda berhasil dikirim dan tersimpan di sistem.'
                : 'Your transmission was received and persisted successfully.',
        ], 201);
    }
}
