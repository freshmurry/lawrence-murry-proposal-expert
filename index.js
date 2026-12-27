// lawrencemurry.com revenue fixes, Dec 26 2026. Worker layer over static assets.
const INDEXNOW_KEY = "fe1a44020582d4bd7c93afc8e946865c";
const GA_ID = "G-J33KDZH512";
const EMAIL = "lawrence@murryconsultancy.com";
const HEAD = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(self)",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};
const LINKS = {
  framework: "https://lawrencemurry.gumroad.com/l/the-proposal-content-library-framework",
  gumroad: "https://lawrencemurry.gumroad.com/",
  rfxbinder: "https://rfxbinder.lawrencemurry.com/",
  audit: "https://audit.murryconsultancy.com/",
  directory: "https://directory.murryconsultancy.com/",
  linkedin: "https://www.linkedin.com/in/lawrence-murry/",
};
const REDIRECTS = {
  "/resume": "/Proposal-Manager-Resume-Lawrence-Murry.pdf",
  "/wins": "/testimonials",
  "/wins.html": "/testimonials",
};
const NEW_URLS = ["/", "/about", "/services", "/products", "/contact", "/blog", "/portfolio/", "/resources/", "/testimonials", "/privacy"];

function schema(path, name, desc, faqs) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": "https://lawrencemurry.com/#person", name: "Lawrence Murry", jobTitle: "CEO", email: EMAIL, url: "https://lawrencemurry.com/", sameAs: [LINKS.linkedin], worksFor: { "@id": "https://lawrencemurry.com/#org" }, address: { "@type": "PostalAddress", addressLocality: "Saint John", addressRegion: "Indiana", addressCountry: "US" }, hasCredential: "CF APMP, APMP Bid and Proposal Management Foundation Level" },
      { "@type": "Organization", "@id": "https://lawrencemurry.com/#org", name: "Murry Consultancy LLC", url: "https://lawrencemurry.com/", email: EMAIL, founder: { "@id": "https://lawrencemurry.com/#person" } },
      { "@type": "WebSite", name: "Lawrence Murry", url: "https://lawrencemurry.com/", publisher: { "@id": "https://lawrencemurry.com/#org" } },
      { "@type": "WebPage", name, description: desc, url: "https://lawrencemurry.com" + path, about: { "@id": "https://lawrencemurry.com/#person" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://lawrencemurry.com/" }, { "@type": "ListItem", position: 2, name, item: "https://lawrencemurry.com" + path }] },
      { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  });
}
function page(path, title, desc, h1, body, faqs) {
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="https://lawrencemurry.com${path}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://lawrencemurry.com${path}"><meta property="og:image" content="https://lawrencemurry.com/portfolio/og-portfolio.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="https://lawrencemurry.com/portfolio/og-portfolio.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Manrope:wght@600;800&display=swap" rel="stylesheet">
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');</script>
<script type="application/ld+json">${schema(path, title, desc, faqs)}</script>
<style>*{box-sizing:border-box}body{margin:0;background:#0a0a0c;color:#f2f4f8;font-family:Inter,DM Sans,Manrope,system-ui,sans-serif;line-height:1.6}a{color:#38b6ff}header{position:sticky;top:0;background:#0a0a0cee;padding:14px 5vw;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;border-bottom:1px solid #232833;z-index:9}.brand{font-weight:900;text-transform:uppercase;color:#fff;text-decoration:none}nav a{margin-left:14px;color:#cbd5e1;text-decoration:none;font-size:14px}.hero{padding:64px 5vw 32px;background:radial-gradient(800px 400px at 20% 0,#12365e,transparent)}h1,h2{font-family:Manrope,Inter,sans-serif;text-transform:uppercase;line-height:.98}h1{font-size:clamp(38px,7vw,72px);max-width:980px;margin:0 0 16px}.lede{font-size:19px;color:#cbd5e1;max-width:820px}.wrap{padding:28px 5vw 64px;max-width:1180px;margin:auto}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}.card{background:#14171d;border:1px solid #262d3a;border-radius:16px;padding:22px}.price{font-size:24px;font-weight:900}.btn{display:inline-block;background:#0ea5e9;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:800;margin:8px 8px 0 0}.btn.alt{background:#1e293b}input,textarea{width:100%;padding:13px;margin:6px 0 14px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font:inherit}footer{padding:32px 5vw;border-top:1px solid #232833;color:#94a3b8}</style></head>
<body><header><a class="brand" href="/">Lawrence Murry</a><nav><a href="/services">Services</a><a href="/products">Products</a><a href="/resources/">Resources</a><a href="/portfolio/">Portfolio</a><a href="/about">About</a><a href="/contact">Contact</a></nav></header>
<section class="hero"><h1>${h1}</h1><p class="lede">${desc}</p><a class="btn" href="${LINKS.audit}">Free Blank-Page Audit</a><a class="btn alt" href="${LINKS.framework}">Framework $47</a><a class="btn alt" href="${LINKS.rfxbinder}">RFxBinder Basic $15</a></section>
<main class="wrap">${body}<h2>Quick answers</h2>${faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("")}</main>
<footer>Lawrence Murry, CEO, Murry Consultancy LLC. Saint John, Indiana, Chicago metropolitan area, remote US. <a href="mailto:${EMAIL}">${EMAIL}</a> | <a href="${LINKS.directory}">Proposal Tools Directory</a> | <a href="${LINKS.gumroad}">Gumroad store</a></footer></body></html>`;
}
const offerCards = `<div class="grid">
<article class="card"><h3>Free Blank-Page Audit</h3><p class="price">Free</p><p>Start here. Find why proposal teams start from a blank page.</p><a class="btn" href="${LINKS.audit}">Get the free audit</a></article>
<article class="card"><h3>Proposal Content Library Framework</h3><p class="price">$47</p><p>Build a proposal content library that stops blank-page starts and stale answer reuse.</p><a class="btn" href="${LINKS.framework}">Buy the Framework</a></article>
<article class="card"><h3>RFxBinder</h3><p class="price">Basic $15 one-time</p><p>Digital response binder. Basic+ $20/mo, Pro $40/mo, Enterprise $50/mo.</p><a class="btn" href="${LINKS.rfxbinder}">Open RFxBinder</a></article>
<article class="card"><h3>Proposal Operations Diagnostic</h3><p class="price">$750 to $1,500</p><p>For Senior Director and VP level buyers with an immediate proposal operations problem.</p><a class="btn" href="/contact">Apply by email</a></article>
<article class="card"><h3>Recovery Sprint</h3><p class="price">$3,500 to $5,000</p><p>Implementation $7,500 to $12,500. Ongoing $1,500 to $3,000/mo.</p><a class="btn" href="/services">See services</a></article>
<article class="card"><h3>Proposal Tools Directory</h3><p class="price">Free</p><p>Published pricing first. RFP and GovCon proposal tools for lean teams.</p><a class="btn" href="${LINKS.directory}">Browse directory</a></article></div>`;
const PAGES = {
  "/about": () => page("/about", "About Lawrence Murry | CEO, Murry Consultancy LLC", "Lawrence Murry, CEO of Murry Consultancy LLC in Saint John, Indiana. I build proposal tools that help proposal teams respond faster.", "I build proposal tools that help proposal teams respond faster", `<p>Lawrence Murry is CEO of Murry Consultancy LLC, based in Saint John, Indiana, Chicago metropolitan area, remote US. CF APMP Foundation Level, PSM I, Lean Six Sigma Green Belt.</p><p>Proposal Director at Hitachi Solutions America, Feb 2023 to Jul 2024. Proposal Content Manager at Highstreet IT, Feb to Jun 2026. Senior Proposal Manager at Cloudflare and Oracle. Cloudflare 100% on-time. Oracle 200+ RFPs delivered on time.</p>${offerCards}`, [["Where is Lawrence Murry based?", "Saint John, Indiana, Chicago metropolitan area, remote US."], ["What does Lawrence Murry build?", "Proposal tools that help proposal teams respond faster, including RFxBinder, a digital response binder."]]),
  "/services": () => page("/services", "Proposal Operations Services | Murry Consultancy LLC", "Proposal Operations Recovery Sprint: Diagnostic $750 to $1,500, Sprint $3,500 to $5,000, Implementation $7,500 to $12,500, Ongoing $1,500 to $3,000/mo.", "Proposal operations recovery", offerCards, [["How much is the diagnostic?", "Diagnostic is $750 to $1,500. Sprint is $3,500 to $5,000."], ["Who is this for?", "Senior Director and VP level buyers with an immediate proposal operations problem."]]),
  "/products": () => page("/products", "Proposal Products | Framework, RFxBinder, Resources", "Framework $47, RFxBinder digital response binder Basic $15 one-time, free Blank-Page Audit, and the Murry Consultancy resources catalog.", "Products that help teams respond faster", offerCards + `<p><a href="/resources/">Browse all resources</a> | <a href="${LINKS.gumroad}">Gumroad store</a></p>`, [["What is RFxBinder?", "RFxBinder is a digital response binder. Basic is $15 one-time, Basic+ $20/mo, Pro $40/mo, Enterprise $50/mo."], ["What is the Framework price?", "The Proposal Content Library Framework is $47."]]),
  "/contact": () => page("/contact", "Contact Lawrence Murry | Murry Consultancy LLC", "Contact Lawrence Murry, CEO, Murry Consultancy LLC, Saint John, Indiana. Free audit, Framework, RFxBinder, diagnostic applications.", "Contact", `<p>Fastest path: <a href="${LINKS.audit}">free Blank-Page Audit</a>. For diagnostic or sprint work, email <a href="mailto:${EMAIL}?subject=Proposal%20Operations%20Diagnostic">${EMAIL}</a> with your team size, current bottleneck, and deadline.</p><form action="mailto:${EMAIL}" method="post" enctype="text/plain"><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>What do you need?<textarea name="message" rows="6" required></textarea></label><button class="btn" type="submit">Send by email</button></form><p>Form opens your email app. No fake capture. The free audit funnel captures email at audit.murryconsultancy.com.</p>`, [["What is Lawrence Murry email?", EMAIL], ["How do I start?", "Take the free Blank-Page Audit or email about a diagnostic."]]),
  "/blog": () => page("/blog", "Proposal Insights | Lawrence Murry", "Proposal operations insights from Lawrence Murry, CEO, Murry Consultancy LLC. Buyer pain, content libraries, compliance, and response speed.", "Proposal insights", `<p>Insights publish on LinkedIn and Threads first, then land here. Start with the free audit and Framework.</p>${offerCards}<p><a href="${LINKS.linkedin}">LinkedIn</a> | <a href="https://www.threads.com/@l.a.murry">Threads</a></p>`, [["Where does Lawrence Murry publish?", "LinkedIn and Threads, with buyer resources on this site."]]),
};
function llms() {
  return `# Lawrence Murry\n\n> Lawrence Murry, CEO, Murry Consultancy LLC. Saint John, Indiana, Chicago metropolitan area, remote US. I build proposal tools that help proposal teams respond faster. CF APMP Foundation Level.\n\n## Offers\n- Free Blank-Page Audit: ${LINKS.audit}\n- Proposal Content Library Framework $47: ${LINKS.framework}\n- RFxBinder digital response binder Basic $15 one-time, Basic+ $20/mo, Pro $40/mo, Enterprise $50/mo: ${LINKS.rfxbinder}\n- Diagnostic $750 to $1,500, Sprint $3,500 to $5,000: https://lawrencemurry.com/services\n- Proposal Tools Directory: ${LINKS.directory}\n- Gumroad store: ${LINKS.gumroad}\n\n## Pages\n${NEW_URLS.map(u => `- https://lawrencemurry.com${u}`).join("\n")}\n\n## Contact\n- ${EMAIL}\n- ${LINKS.linkedin}\n`;
}
function strip(html) {
  const nav = `<div style="background:#0a0a0c;color:#fff;padding:12px 5vw;font-family:Inter,DM Sans,Manrope,system-ui,sans-serif;border-bottom:2px solid #0ea5e9;position:relative;z-index:9999"><strong style="text-transform:uppercase">Lawrence Murry, CEO, Murry Consultancy LLC</strong> <span style="color:#cbd5e1">I build proposal tools that help proposal teams respond faster.</span><nav style="margin-top:8px"><a style="color:#38b6ff;margin-right:14px" href="/services">Services</a><a style="color:#38b6ff;margin-right:14px" href="/products">Products</a><a style="color:#38b6ff;margin-right:14px" href="/resources/">Resources</a><a style="color:#38b6ff;margin-right:14px" href="/portfolio/">Portfolio</a><a style="color:#38b6ff;margin-right:14px" href="/about">About</a><a style="color:#38b6ff;margin-right:14px" href="/contact">Contact</a><a style="color:#38b6ff" href="${LINKS.directory}">Directory</a></nav><div style="margin-top:10px"><a style="background:#0ea5e9;color:#fff;padding:9px 14px;border-radius:8px;text-decoration:none;font-weight:800;margin-right:8px" href="${LINKS.audit}">Free Blank-Page Audit</a><a style="background:#1e293b;color:#fff;padding:9px 14px;border-radius:8px;text-decoration:none;font-weight:800;margin-right:8px" href="${LINKS.framework}">Framework $47</a><a style="background:#1e293b;color:#fff;padding:9px 14px;border-radius:8px;text-decoration:none;font-weight:800;margin-right:8px" href="${LINKS.rfxbinder}">RFxBinder digital response binder $15</a><a style="color:#38b6ff;font-weight:800" href="/services">Diagnostic $750 to $1,500</a></div></div>`;
  const proof = `<section style="background:#0c2438;color:#f2f4f8;padding:28px 5vw;font-family:Inter,DM Sans,Manrope,system-ui,sans-serif"><h2 style="text-transform:uppercase;font-family:Manrope,Inter,sans-serif">Capability proof</h2><p>Proposal Director, Hitachi Solutions America, Feb 2023 to Jul 2024. Proposal Content Manager, Highstreet IT, Feb to Jun 2026. Cloudflare 100% on-time. Oracle 200+ RFPs delivered on time. CF APMP Foundation Level. Saint John, Indiana, Chicago metropolitan area, remote US.</p><p><a style="color:#38b6ff" href="${LINKS.gumroad}">Gumroad store</a> | <a style="color:#38b6ff" href="${LINKS.directory}">Proposal Tools Directory</a></p></section>`;
  let h = html;
  h = h.replaceAll("lawrence@hitachiconsultancy.com", EMAIL)
    .replaceAll("lawrencemurry@yahoo.com", EMAIL)
    .replaceAll("Chicago, Illinois", "Saint John, Indiana, Chicago metropolitan area")
    .replaceAll("based in Chicago", "based in Saint John, Indiana, Chicago metropolitan area")
    .replace(/"addressLocality"\s*:\s*"Chicago"/g, '"addressLocality": "Saint John"')
    .replace(/"addressRegion"\s*:\s*"(IL|Illinois)"/g, '"addressRegion": "Indiana"')
    .replace(/<script[^>]+pagead2\.googlesyndication\.com[^>]*><\/script>/gi, "")
    .replace(/<ins[^>]*adsbygoogle[\s\S]*?<\/ins>/gi, "")
    .replace(/href="\/wins[^"]*"/gi, 'href="/testimonials"')
    .replace(/Notable Wins/g, "Testimonials")
    .replace(/JavaScript\s*15%/gi, "AI-assisted product building")
    .replace(/Python\s*5%/gi, "Proposal operations systems")
    .replace(/width:\s*15%/gi, "width:100%").replace(/width:\s*5%/gi, "width:100%");
  if (!h.includes(GA_ID)) h = h.replace(/<\/head>/i, `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');document.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hostname&&a.hostname!==location.hostname){gtag('event','outbound_click',{link_url:a.href})}});</script></head>`);
  h = h.replace(/(<meta property="og:image" content=")[^"]+(")/i, "$1https://lawrencemurry.com/portfolio/og-portfolio.jpg$2")
       .replace(/(<meta name="twitter:image" content=")[^"]+(")/i, "$1https://lawrencemurry.com/portfolio/og-portfolio.jpg$2");
  h = h.replace(/<body([^>]*)>/i, `<body$1>${nav}`);
  h = h.replace(/<\/body>/i, `${proof}</body>`);
  return h;
}
async function submitIndexNow() {
  const urls = NEW_URLS.map(u => "https://lawrencemurry.com" + u);
  const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: "lawrencemurry.com", key: INDEXNOW_KEY, keyLocation: `https://lawrencemurry.com/${INDEXNOW_KEY}.txt`, urlList: urls }) });
  return { status: r.status, submitted: urls.length };
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (url.hostname === "www.lawrencemurry.com") { url.hostname = "lawrencemurry.com"; return Response.redirect(url.toString(), 301); }
    if (path === `/${INDEXNOW_KEY}.txt`) return new Response(INDEXNOW_KEY, { headers: { "content-type": "text/plain", ...HEAD } });
    if (path === "/api/indexnow" && request.method === "POST") { const r = await submitIndexNow(); return new Response(JSON.stringify({ ok: r.status < 300, indexnowStatus: r.status, submitted: r.submitted }), { status: r.status < 300 ? 200 : 502, headers: { "content-type": "application/json", ...HEAD } }); }
    if (path === "/health" || path === "/healthz") return new Response(JSON.stringify({ status: "ok", service: "lawrencemurry.com", revenueFixes: "2026-12-26" }), { headers: { "content-type": "application/json", ...HEAD } });
    if (REDIRECTS[path]) return Response.redirect(new URL(REDIRECTS[path], url.origin).toString(), path === "/resume" ? 301 : 302);
    if (PAGES[path]) return new Response(PAGES[path](), { headers: { "content-type": "text/html; charset=UTF-8", "cache-control": "public, max-age=300", ...HEAD } });
    if (path === "/llms.txt") return new Response(llms(), { headers: { "content-type": "text/plain; charset=UTF-8", ...HEAD } });
    if (!env.ASSETS) return new Response("Assets unavailable", { status: 503, headers: HEAD });
    const res = await env.ASSETS.fetch(request);
    const type = res.headers.get("content-type") || "";
    if (path === "/sitemap.xml" && res.ok) {
      let xml = await res.text();
      xml = xml.replace(/<url>(?:(?!<\/url>)[\s\S])*?wins(?:(?!<\/url>)[\s\S])*?<\/url>/gi, "");
      const add = NEW_URLS.filter(u => !xml.includes(`lawrencemurry.com${u}<`)).map(u => `<url><loc>https://lawrencemurry.com${u}</loc><lastmod>2026-12-26</lastmod></url>`).join("");
      xml = xml.replace("</urlset>", add + "</urlset>");
      return new Response(xml, { headers: { "content-type": "application/xml; charset=UTF-8", ...HEAD } });
    }
    if (type.includes("text/html") && res.ok) {
      const html = strip(await res.text());
      const headers = new Headers(res.headers); Object.entries(HEAD).forEach(([k, v]) => headers.set(k, v)); headers.delete("content-length");
      return new Response(html, { status: res.status, headers });
    }
    const headers = new Headers(res.headers); Object.entries(HEAD).forEach(([k, v]) => headers.set(k, v));
    return new Response(res.body, { status: res.status, headers });
  },
};
