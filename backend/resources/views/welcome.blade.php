<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RAFLY. — Laravel Backend &amp; API</title>
    <style>
        body { margin:0; font-family: Inter, system-ui, sans-serif; background:#02273B; color:#EBF7FF; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; }
        .card { max-width:640px; width:100%; background:rgba(70,40,109,0.35); border:1px solid rgba(99,130,196,0.4); border-radius:24px; padding:32px; }
        .eyebrow { font-family:monospace; font-size:12px; letter-spacing:1.2px; color:#C47CD6; margin:0 0 8px; }
        h1 { margin:0 0 12px; font-size:28px; }
        p { color:#EBE2ED; line-height:1.6; margin:0 0 20px; }
        .links { display:flex; flex-wrap:wrap; gap:12px; }
        a { text-decoration:none; padding:10px 18px; border-radius:9999px; font-family:monospace; font-size:13px; }
        .primary { background:#C47CD6; color:#02273B; font-weight:600; }
        .secondary { background:rgba(2,39,59,0.8); color:#EBF7FF; border:1px solid rgba(99,130,196,0.5); }
    </style>
</head>
<body>
    <main class="card">
        <p class="eyebrow">COSMIC NEBULA · LARAVEL BACKEND</p>
        <h1>RAFLY. Portfolio API &amp; Admin</h1>
        <p>
            Laravel REST API serving portfolio data, projects, skill domains, and contact form persistence on MySQL.
        </p>
        <div class="links">
            <a class="primary" href="{{ route('admin.inbox') }}">Open Blade Admin Inbox</a>
            <a class="secondary" href="{{ url('/api/portfolio') }}">GET /api/portfolio</a>
            <a class="secondary" href="{{ url('/api/health') }}">GET /api/health</a>
        </div>
    </main>
</body>
</html>
