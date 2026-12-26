// certificates.js — uniform white rectangular frame for all credentials
(function () {
  const CONTAINER_ID = "certifications-container";

  const FALLBACK = [
    { name: "ServiceNow Certified Application Developer (CAD)", provider: "ServiceNow", short: "CAD", badge: "certificate/cad.html", tags: ["ServiceNow", "Development"] },
    { name: "ServiceNow Certified System Administrator (CSA)", provider: "ServiceNow", short: "CSA", badge: "certificate/csa.html", tags: ["ServiceNow", "Administration"] },
    { name: "CIS – Configuration Management Database & CSDM", provider: "ServiceNow", short: "CIS-CMDB/CSDM", badge: "certificate/cis-cmdb-csdm.html", tags: ["ServiceNow", "ITSM", "CMDB"] },
    { name: "CIS – Discovery", provider: "ServiceNow", short: "CIS-DISCO", badge: "certificate/cis-disco.html", tags: ["ServiceNow", "Discovery"] },
    { name: "Microsoft Certified: Fabric Analytics Engineer Associate", provider: "Microsoft", short: "DP-600", badge: "certificate/dp.svg", tags: ["Microsoft", "Fabric", "Analytics"] },
    { name: "Claude Developer – CCDV-F", provider: "Anthropic", short: "CCDV-F", badge: "certificate/claude-dev.html", tags: ["AI", "Automation"] },
    { name: "McKinsey Forward Program", provider: "McKinsey & Company", short: "McKinsey Forward", badge: "certificate/mckensy-forwrd.html", tags: ["Leadership", "Professional"] }
  ];

  function render(certs) {
    const host = document.getElementById(CONTAINER_ID);
    if (!host) return;
    host.innerHTML = "";

    const grid = document.createElement("div");
    grid.className = "cert-grid";

    certs.forEach(function (c) {
      const card = document.createElement("div");
      card.className = "cert-item";

      const frameWrap = document.createElement("div");
      frameWrap.className = "cert-badge-frame";

      if (/\.svg(\?.*)?$/i.test(c.badge)) {
        const img = document.createElement("img");
        img.src = c.badge;
        img.alt = c.short || c.name;
        img.loading = "lazy";
        img.style.cssText = "width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;object-position:center;display:block;margin:0 auto;border:0;background:transparent;";
        frameWrap.appendChild(img);
      } else {
        const iframe = document.createElement("iframe");
        iframe.src = c.badge;
        iframe.title = c.short || c.name;
        iframe.loading = "lazy";
        iframe.scrolling = "no";
        frameWrap.appendChild(iframe);
      }

      card.appendChild(frameWrap);

      const prov = document.createElement("div");
      prov.className = "cert-provider";
      prov.textContent = c.provider || "";
      card.appendChild(prov);

      const name = document.createElement("div");
      name.className = "cert-name";
      name.textContent = c.name;
      card.appendChild(name);

      if (c.tags && c.tags.length) {
        const tags = document.createElement("div");
        tags.className = "cert-tags";
        c.tags.forEach(function (t) {
          const s = document.createElement("span");
          s.textContent = t;
          tags.appendChild(s);
        });
        card.appendChild(tags);
      }

      grid.appendChild(card);
    });

    host.appendChild(grid);
  }

  function load() {
    fetch("certificate.json", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { render(d.certificates || d); })
      .catch(function () { render(FALLBACK); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
