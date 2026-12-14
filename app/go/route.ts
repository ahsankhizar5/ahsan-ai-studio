export async function GET() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Ahsan Khizar | Applied AI &amp; Python Backend Engineer</title>
<meta name="description" content="Production Python and AI systems with human review gates, including VeriVox (0.497% EER) and DocuSync (24/24 tests)." />
<meta property="og:title" content="Ahsan Khizar | Applied AI &amp; Python Backend Engineer" />
<meta property="og:description" content="Production Python and AI systems with human review gates, including VeriVox (0.497% EER) and DocuSync (24/24 tests)." />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://ahsankhizar.me/og.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<script>window.location.replace("/");</script>
</head>
<body style="margin:0;background:#0b0b0d;color:#f4f4f6;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh">
<a href="/" style="color:#f4f4f6;text-decoration:none;font-size:18px">Opening Ahsan Khizar Portfolio...</a>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
