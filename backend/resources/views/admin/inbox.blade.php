<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Inbox — RAFLY.</title>
    <style>
        * { box-sizing:border-box; }
        body { margin:0; font-family:Inter, system-ui, sans-serif; background:#02273B; color:#EBF7FF; padding:24px; }
        .wrap { max-width:1120px; margin:0 auto; }
        .topbar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px; padding-bottom:20px; border-bottom:1px solid rgba(99,130,196,0.25); margin-bottom:24px; }
        .eyebrow { font-family:monospace; font-size:12px; letter-spacing:1px; color:#C47CD6; margin:0 0 4px; }
        h1 { margin:0; font-size:26px; }
        .actions { display:flex; flex-wrap:wrap; gap:10px; align-items:center; }
        .pill { display:inline-block; padding:8px 14px; border-radius:9999px; font-family:monospace; font-size:12px; text-decoration:none; border:1px solid rgba(99,130,196,0.4); color:#EBE2ED; background:rgba(70,40,109,0.35); }
        .pill.active { background:#C47CD6; color:#02273B; border-color:#C47CD6; font-weight:600; }
        .btn-logout { padding:8px 14px; border-radius:9999px; border:1px solid rgba(255,137,125,0.5); background:transparent; color:#FF897D; font-family:monospace; font-size:12px; cursor:pointer; }
        .flash { padding:12px 16px; border-radius:12px; background:rgba(196,124,214,0.16); border:1px solid rgba(196,124,214,0.5); color:#EBF7FF; margin-bottom:18px; font-size:14px; }
        .grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:16px; margin-bottom:24px; }
        .stat { background:#123348; border:1px solid rgba(99,130,196,0.3); border-radius:16px; padding:18px; }
        .stat span { display:block; font-family:monospace; font-size:11px; color:#C47CD6; margin-bottom:6px; }
        .stat strong { font-size:26px; }
        .msg-list { display:flex; flex-direction:column; gap:14px; }
        .msg { background:#123348; border:1px solid rgba(99,130,196,0.35); border-radius:18px; padding:20px; }
        .msg-head { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; margin-bottom:10px; }
        .msg-meta { font-family:monospace; font-size:12px; color:#EBE2ED; }
        .badge { padding:4px 10px; border-radius:9999px; font-family:monospace; font-size:11px; text-transform:uppercase; background:rgba(70,40,109,0.7); border:1px solid rgba(196,124,214,0.45); color:#EBF7FF; }
        .msg-body { background:#02273B; border:1px solid rgba(62,32,101,0.8); border-radius:12px; padding:14px; white-space:pre-line; line-height:1.6; color:#EBE2ED; margin:12px 0; }
        .msg-foot { display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between; }
        .inline-form { display:inline-flex; gap:8px; align-items:center; }
        select, .btn-sm { padding:6px 12px; border-radius:9999px; border:1px solid rgba(99,130,196,0.45); background:#02273B; color:#EBF7FF; font-family:monospace; font-size:12px; cursor:pointer; }
        .btn-del { border-color:rgba(255,137,125,0.5); color:#FF897D; }
        .empty { text-align:center; padding:40px; border-radius:18px; background:#123348; border:1px dashed rgba(99,130,196,0.4); color:#EBE2ED; }
    </style>
</head>
<body>
    <div class="wrap">
        <header class="topbar">
            <div>
                <p class="eyebrow">RAFLY. · LARAVEL BLADE ADMIN</p>
                <h1>Contact Transmissions</h1>
            </div>
            <div class="actions">
                <a class="pill {{ $statusFilter === '' ? 'active' : '' }}" href="{{ route('admin.inbox') }}">All ({{ $counts['all'] }})</a>
                <a class="pill {{ $statusFilter === 'unread' ? 'active' : '' }}" href="{{ route('admin.inbox', ['status' => 'unread']) }}">Unread ({{ $counts['unread'] }})</a>
                <a class="pill {{ $statusFilter === 'replied' ? 'active' : '' }}" href="{{ route('admin.inbox', ['status' => 'replied']) }}">Replied ({{ $counts['replied'] }})</a>
                <form method="POST" action="{{ route('admin.logout') }}">
                    @csrf
                    <button class="btn-logout" type="submit">Sign Out</button>
                </form>
            </div>
        </header>

        @if (session('status_updated'))
            <div class="flash">{{ session('status_updated') }}</div>
        @endif

        <section class="grid">
            <div class="stat">
                <span>TOTAL TRANSMISSIONS</span>
                <strong>{{ $counts['all'] }}</strong>
            </div>
            <div class="stat">
                <span>SEEDED PROJECTS</span>
                <strong>{{ $projects->count() }}</strong>
            </div>
            <div class="stat">
                <span>SKILL DOMAINS</span>
                <strong>{{ $skills->count() }}</strong>
            </div>
        </section>

        <section class="msg-list">
            @forelse ($messages as $msg)
                <article class="msg">
                    <div class="msg-head">
                        <div>
                            <h2 style="margin:0 0 4px;font-size:18px;">{{ $msg->subject }}</h2>
                            <div class="msg-meta">{{ $msg->name }} · {{ $msg->email }} · {{ strtoupper($msg->locale) }} · {{ $msg->created_at?->format('d M Y H:i') }}</div>
                        </div>
                        <span class="badge">{{ $msg->status }}</span>
                    </div>
                    <div class="msg-body">{{ $msg->message }}</div>
                    <div class="msg-foot">
                        <span class="msg-meta">Mail dispatched: {{ $msg->mail_dispatched ? 'Yes' : 'Logged / Pending SMTP' }}</span>
                        <div class="actions">
                            <form class="inline-form" method="POST" action="{{ route('admin.messages.status', $msg) }}">
                                @csrf
                                @method('PATCH')
                                <select name="status" aria-label="Message status">
                                    @foreach (['unread', 'read', 'replied', 'archived'] as $st)
                                        <option value="{{ $st }}" @selected($msg->status === $st)>{{ ucfirst($st) }}</option>
                                    @endforeach
                                </select>
                                <button class="btn-sm" type="submit">Update</button>
                            </form>
                            <form class="inline-form" method="POST" action="{{ route('admin.messages.destroy', $msg) }}" onsubmit="return confirm('Delete this message?');">
                                @csrf
                                @method('DELETE')
                                <button class="btn-sm btn-del" type="submit">Delete</button>
                            </form>
                        </div>
                    </div>
                </article>
            @empty
                <div class="empty">No contact transmissions found for this filter.</div>
            @endforelse
        </section>
    </div>
</body>
</html>
