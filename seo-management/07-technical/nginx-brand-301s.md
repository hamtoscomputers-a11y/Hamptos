# Proposed nginx 301s for old brand URLs (needs approval before applying)

The storefront now links to `/brand/<brand-name>`. The old `/brand/<id>/products`
URLs are answered by a static redirect page (canonical + instant meta refresh +
JS replace), which Google treats as a permanent redirect. A real HTTP 301 is
cleaner. Add these lines inside the `server { ... }` block for hamtos.com in
`/etc/nginx/sites-enabled/default`, above `location / { ... }`:

```nginx
# Brand URLs moved from ERP ids to brand names (Dec 2026)
location ~ ^/brand/21/products/?$ { return 301 /brand/d-link; }
location ~ ^/brand/26/products/?$ { return 301 /brand/tp-link; }
location ~ ^/brand/27/products/?$ { return 301 /brand/ubiquiti; }
location ~ ^/brand/28/products/?$ { return 301 /brand/mikrotik; }
location ~ ^/brand/29/products/?$ { return 301 /brand/grandstream; }
location ~ ^/brand/30/products/?$ { return 301 /brand/dahua; }
location ~ ^/brand/31/products/?$ { return 301 /brand/hikvision; }
location ~ ^/brand/32/products/?$ { return 301 /brand/fanvil; }
location ~ ^/brand/33/products/?$ { return 301 /brand/huawei; }
```

Steps: back up the config (`cp /etc/nginx/sites-enabled/default /root/nginx-default-backup-<date>`),
add the lines, `nginx -t`, then `systemctl reload nginx`. Check with
`curl -sI https://hamtos.com/brand/26/products` -> `301` and `location: /brand/tp-link`.
Each target is a final 200 page, so there are no chains.
