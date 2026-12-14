<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login — RAFLY.</title>
    <style>
        * { box-sizing:border-box; }
        body { margin:0; font-family:Inter, system-ui, sans-serif; background:#02273B; color:#EBF7FF; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; }
        .panel { max-width:420px; width:100%; background:#123348; border:1px solid rgba(99,130,196,0.45); border-radius:24px; padding:32px; }
        .eyebrow { font-family:monospace; font-size:12px; letter-spacing:1px; color:#C47CD6; margin:0 0 8px; }
        h1 { margin:0 0 8px; font-size:24px; }
        p { margin:0 0 24px; color:#EBE2ED; font-size:14px; line-height:1.5; }
        label { display:block; font-family:monospace; font-size:12px; color:#EBE2ED; margin-bottom:8px; }
        input { width:100%; padding:12px 14px; border-radius:12px; border:1px solid rgba(99,130,196,0.5); background:#02273B; color:#EBF7FF; font-size:15px; outline:none; }
        input:focus { border-color:#C47CD6; }
        .err { color:#FF897D; font-size:13px; margin-top:8px; }
        button { margin-top:20px; width:100%; padding:12px 18px; border-radius:9999px; border:0; background:#C47CD6; color:#02273B; font-family:monospace; font-size:14px; font-weight:600; cursor:pointer; }
    </style>
</head>
<body>
    <main class="panel">
        <p class="eyebrow">RAFLY. — BLADE CONSOLE</p>
        <h1>Transmission Inbox</h1>
        <p>Sign in with your <code>ADMIN_PASSWORD</code> from <code>.env</code> to inspect contact submissions and seeded catalog records.</p>
        <form method="POST" action="{{ route('admin.login.submit') }}">
            @csrf
            <label for="password">ADMIN PASSWORD</label>
            <input id="password" name="password" type="password" required autofocus placeholder="Enter admin password">
            @error('password')
                <div class="err">{{ $message }}</div>
            @enderror
            <button type="submit">Unlock Console</button>
        </form>
    </main>
</body>
</html>
