const origin = 'http://localhost:3107';
const queue = ['/','/services','/about','/contact','/career','/career/apply','/blog','/privacy','/terms','/robots.txt','/sitemap.xml','/llms.txt'];
const seen = new Set(); const pages = []; const errors = [];
while (queue.length) {
  const path = queue.shift(); if (seen.has(path)) continue; seen.add(path);
  try {
    const response = await fetch(origin + path, {redirect:'manual'}); const html = await response.text();
    const result = {path, status:response.status, location:response.headers.get('location')};
    if (response.status !== 200) errors.push(`${path}: HTTP ${response.status} ${result.location || ''}`);
    if ((response.headers.get('content-type') || '').includes('text/html')) {
      result.title = html.match(/<title>([^<]*)<\/title>/i)?.[1];
      result.description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1];
      result.canonical = html.match(/<link rel="canonical" href="([^"]*)"/i)?.[1];
      result.og = html.match(/<meta property="og:url" content="([^"]*)"/i)?.[1];
      result.robots = html.match(/<meta name="robots" content="([^"]*)"/i)?.[1];
      result.headings = [...html.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(x=>`${x[1]}:${x[2].replace(/<[^>]+>/g,'').slice(0,100)}`);
      result.schemas = []; for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {try {const data=JSON.parse(m[1]); result.schemas.push(data);} catch {errors.push(`${path}: invalid JSON-LD`);}}
      for (const m of html.matchAll(/href="([^"]+)"/g)) {const href=m[1].replace(/&amp;/g,'&'); if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/_next/') && !href.startsWith('/admin') && !href.startsWith('/api/')) {const url=new URL(href,origin); if(!url.pathname.match(/\.(?:png|jpg|svg|ico|webp|avif|xml|txt|woff2?)$/)) queue.push(url.pathname);}}
    } else if(path==='/sitemap.xml' || path==='/robots.txt') result.content=html;
    pages.push(result);
  } catch(e){ errors.push(`${path}: ${e.message}`); }
}
console.log(JSON.stringify({pages,errors},null,2));
