import fs from 'node:fs';
import path from 'node:path';

const distArticlesDir = path.resolve('dist/articles');
const slugs = [
  'programming-basics',
  'html-basics',
  'css-basics',
  'sass-basics',
  'js-basics',
  'ts-basics',
  'python-basics',
  'php-basics',
  'sql-basics',
  'cpp-basics',
  'linux-basics',
  'termux-basics',
  'ai-tools',
  'digital-security',
  'excel-basics',
  'phone-maintenance',
];

const SITE_URL = 'https://hamamnoorsh-blip.github.io';

for (const slug of slugs) {
  const target = `/articles/${slug}/`;
  const canonical = `${SITE_URL}${target}`;
  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>جاري التحويل إلى الدرس…</title>
  <link rel="canonical" href="${canonical}">
  <meta http-equiv="refresh" content="0; url=${target}">
  <meta name="robots" content="noindex">
  <script>window.location.replace(${JSON.stringify(target)});</script>
</head>
<body>
  <p>تم نقل هذا الدرس إلى <a href="${target}">${canonical}</a>.</p>
</body>
</html>
`;
  fs.writeFileSync(path.join(distArticlesDir, `${slug}.html`), html, 'utf8');
}

console.log(`Generated ${slugs.length} legacy .html redirect stubs in dist/articles/`);
