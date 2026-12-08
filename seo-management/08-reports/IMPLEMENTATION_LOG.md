# HamtoS SEO implementation log

## 2026-12-08 · P0-01 prerendered pages (Completed, verified live)
- PR: #10, merged to main as 1e8e9e27. Bundle: index-_n2aalvm.js. Approved by Ikshama in chat 10:09 UTC.
- Deploy 10:11 UTC: dist backup /var/www/hamtos-dist-backup-20261208-1011 (old bundle index-Ds9BED6r.js), `git pull --ff-only` fast-forwarded be32fab to 1e8e9e27, `nginx -t` ok.
- Changes: 424 product, 8 brand and 4 policy/quote pages carry their own title, description, canonical, OG tags, Product + BreadcrumbList JSON-LD and one H1 in the raw HTML.
- Issue found in the live check: nginx `try_files $uri $uri/ /index.html` answered every prerendered URL with a 301 to a trailing-slash URL.
- Server change (approved by Ikshama in chat 10:13 UTC): config backup /root/nginx-default-backup-20261208-1014; line 9 changed to `try_files $uri $uri/index.html /index.html;`; `nginx -t` ok; reloaded.
- Checks after the fix (raw HTML, no JS): product URLs return 200 with no redirect, product title, self-canonical, 1 H1 and 2 JSON-LD blocks (checked 4 products); brand 28, get-quote and privacy-policy return 200 with their own title and canonical; homepage unchanged. In the browser, after React loads, a product page has 1 title, 1 canonical, 1 description, 1 H1 and 2 JSON-LD.
- Rollback: code `cd /var/www/hamtos && git reset --hard be32fab`. nginx: `cp /root/nginx-default-backup-20261208-1014 /etc/nginx/sites-enabled/default && nginx -t && systemctl reload nginx`.
