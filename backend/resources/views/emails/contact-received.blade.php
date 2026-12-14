<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>New Portfolio Transmission</title>
</head>
<body style="margin:0;padding:24px;background-color:#02273B;color:#EBF7FF;font-family:Inter,Arial,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background-color:#123348;border:1px solid #6382C4;border-radius:16px;padding:28px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:12px;letter-spacing:1px;color:#C47CD6;text-transform:uppercase;">
            RAFLY. — NEW CONTACT TRANSMISSION
        </p>
        <h1 style="margin:0 0 20px;font-size:22px;color:#EBF7FF;">{{ $contactMessage->subject }}</h1>

        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
            <tr>
                <td style="padding:8px 0;color:#EBE2ED;width:110px;">From</td>
                <td style="padding:8px 0;color:#EBF7FF;font-weight:600;">{{ $contactMessage->name }}</td>
            </tr>
            <tr>
                <td style="padding:8px 0;color:#EBE2ED;">Email</td>
                <td style="padding:8px 0;color:#C47CD6;">{{ $contactMessage->email }}</td>
            </tr>
            <tr>
                <td style="padding:8px 0;color:#EBE2ED;">Locale</td>
                <td style="padding:8px 0;color:#EBF7FF;text-transform:uppercase;">{{ $contactMessage->locale }}</td>
            </tr>
        </table>

        <div style="background-color:#02273B;border:1px solid #3E2065;border-radius:12px;padding:16px;white-space:pre-line;line-height:1.6;color:#EBE2ED;">
            {{ $contactMessage->message }}
        </div>
    </div>
</body>
</html>
