<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\SkillDomain;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class AdminController extends Controller
{
    public function showLogin(Request $request): View|RedirectResponse
    {
        if ($request->session()->get('rafly_admin_authenticated') === true) {
            return redirect()->route('admin.inbox');
        }

        return view('admin.login');
    }

    public function login(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'string'],
        ]);

        $expected = (string) env('ADMIN_PASSWORD', 'rafly-admin-2026');

        if (!hash_equals($expected, $request->string('password')->toString())) {
            return back()->withErrors(['password' => 'Invalid admin password.']);
        }

        $request->session()->put('rafly_admin_authenticated', true);

        return redirect()->route('admin.inbox');
    }

    public function logout(Request $request): RedirectResponse
    {
        $request->session()->forget('rafly_admin_authenticated');

        return redirect()->route('admin.login');
    }

    public function inbox(Request $request): View|RedirectResponse
    {
        if ($request->session()->get('rafly_admin_authenticated') !== true) {
            return redirect()->route('admin.login');
        }

        $statusFilter = $request->string('status')->toString();
        $messagesQuery = ContactMessage::query()->latest();
        if (in_array($statusFilter, ['unread', 'read', 'replied', 'archived'], true)) {
            $messagesQuery->where('status', $statusFilter);
        }

        $messages = $messagesQuery->get();
        $counts = [
            'all' => ContactMessage::count(),
            'unread' => ContactMessage::where('status', 'unread')->count(),
            'replied' => ContactMessage::where('status', 'replied')->count(),
        ];

        $projects = Project::query()->orderBy('sort_order')->get();
        $skills = SkillDomain::query()->orderBy('sort_order')->get();

        return view('admin.inbox', compact('messages', 'counts', 'statusFilter', 'projects', 'skills'));
    }

    public function updateStatus(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        if ($request->session()->get('rafly_admin_authenticated') !== true) {
            return redirect()->route('admin.login');
        }

        $validated = $request->validate([
            'status' => ['required', 'in:unread,read,replied,archived'],
        ]);

        $contactMessage->update([
            'status' => $validated['status'],
            'read_at' => $validated['status'] === 'unread' ? null : ($contactMessage->read_at ?? now()),
        ]);

        return back()->with('status_updated', 'Message status updated.');
    }

    public function destroy(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        if ($request->session()->get('rafly_admin_authenticated') !== true) {
            return redirect()->route('admin.login');
        }

        $contactMessage->delete();

        return back()->with('status_updated', 'Message deleted.');
    }
}
