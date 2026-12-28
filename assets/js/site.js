/* AEIC 2027 - shared header, navigation and footer.
   Edit SITE and NAV below; every page picks up the change. */
{
  const SITE = {
    shortName: "AEIC 2027",
    fullName: "Australasian Environmental Isotope Community Conference",
    dates: "1-5 November 2027",
    venue: "Auckland University of Technology, Auckland",
    // CUSTOMISE: set to true once LilRegie registration is live.
    // While false, Register buttons are hidden.
    registrationOpen: false,
    // CUSTOMISE: your LilRegie event registration page (must be https).
    registerUrl: "https://www.lilregie.com/",
    // The conference contact email address (shown in the footer).
    email: "amandine.sabadel@aut.ac.nz",
  };

  // ready: true shows a page in the menu, the footer and the home
  // page links. Leave it false while the page is still a placeholder.
  // A group (e.g. Attendance) only appears once one page in it is ready.
  const NAV = [
    { title: "Home", href: "index.html", ready: true },
    { title: "Attendance", items: [
      ["Accommodation", "accommodation.html", false],
      ["Explore Auckland", "explore-auckland.html", false],
      ["Travel information", "travel.html", false],
      ["Venue", "venue.html", false],
      ["Financial support", "financial-support.html", false],
      ["Code of conduct", "code-of-conduct.html", false],
    ] },
    { title: "Programme", items: [
      ["Important dates", "important-dates.html", false],
      ["Conference schedule and abstracts", "schedule.html", false],
      ["Keynote speakers", "keynotes.html", false],
      ["Awards", "awards.html", false],
      ["Banquet", "banquet.html", false],
      ["Field trips", "field-trips.html", false],
    ] },
    { title: "Workshops", href: "workshops.html", ready: false },
    { title: "Townhall", href: "townhall.html", ready: false },
    { title: "Organizers", items: [
      ["Committee", "committee.html", false],
      ["Volunteer", "volunteer.html", false],
    ] },
    { title: "Sponsors", href: "sponsors.html", ready: true },
  ];

  // Pages that are switched on (used to hide links to the others).
  const live = new Set(SITE.registrationOpen ? ["register.html"] : []);
  NAV.forEach(n => {
    if (n.ready) live.add(n.href);
    (n.items || []).forEach(([, h, r]) => r && live.add(h));
  });
  const menu = NAV
    .map(n => n.items
      ? { ...n, items: n.items.filter(([, , r]) => r) }
      : n)
    .filter(n => (n.items ? n.items.length : n.ready));

  const here = location.pathname.split("/").pop() || "index.html";
  const esc = s => String(s).replace(/[&<>"']/g,
    c => "&#" + c.charCodeAt(0) + ";");
  const cur = href => (href === here ? ' aria-current="page"' : "");
  const link = (t, h) => `<a href="${h}"${cur(h)}>${esc(t)}</a>`;

  const navHtml = menu.map((n, i) => {
    if (!n.items) return `<li>${link(n.title, n.href)}</li>`;
    const subs = n.items.map(([t, h]) => `<li>${link(t, h)}</li>`);
    return `<li><button type="button" aria-expanded="false"
      aria-controls="sub${i}">${esc(n.title)}</button>
      <ul class="sub" id="sub${i}">${subs.join("")}</ul></li>`;
  }).join("");
  const regHtml = SITE.registrationOpen
    ? `<li class="cta">${link("Register", "register.html")}</li>` : "";

  const head = document.getElementById("site-header");
  if (head) head.outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <header class="site-head"><div class="wrap">
      <a class="brand" href="index.html">
        <img src="assets/img/logo.png" alt="" width="46" height="46">
        <span><b>${esc(SITE.shortName)}</b>
        <small>Auckland, ${esc(SITE.dates)}</small></span></a>
      <button class="menu-btn" type="button" aria-expanded="false"
        aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Main"><ul>${navHtml}
        ${regHtml}
      </ul></nav>
    </div></header>`;

  const footCols = menu.filter(n => n.items).map(n => `<div>
    <h3>${esc(n.title)}</h3><ul>${n.items.map(([t, h]) =>
      `<li><a href="${h}">${esc(t)}</a></li>`).join("")}</ul></div>`);

  const foot = document.getElementById("site-footer");
  if (foot) foot.outerHTML = `
    <footer class="site-foot"><div class="wrap">
      <div class="grid">
        <div><h3>${esc(SITE.shortName)}</h3>
          <p>${esc(SITE.fullName)}<br>${esc(SITE.dates)}<br>
          ${esc(SITE.venue)}</p>
          <p>Contact: <a href="mailto:${esc(SITE.email)}">
          ${esc(SITE.email)}</a></p></div>
        ${footCols.join("")}
      </div>
      <p class="base">&copy; ${new Date().getFullYear()}
        ${esc(SITE.fullName)}</p>
    </div></footer>`;

  // Hide anything marked data-needs="page.html" until that page is
  // ready, e.g. home page cards that link to unfinished pages.
  document.querySelectorAll("[data-needs]").forEach(el => {
    if (!live.has(el.dataset.needs)) el.hidden = true;
  });
  // A section marked needs-any hides when all its links are hidden.
  document.querySelectorAll(".needs-any").forEach(sec => {
    if (!sec.querySelector("[data-needs]:not([hidden])")) {
      sec.hidden = true;
    }
  });

  // Every element marked data-register links to the LilRegie page.
  document.querySelectorAll("[data-register]").forEach(a => {
    a.href = SITE.registerUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  // Menu behaviour: click to open, Escape or outside click to close.
  const nav = document.getElementById("nav");
  const menuBtn = document.querySelector(".menu-btn");
  const closeAll = except => nav.querySelectorAll("li.open")
    .forEach(li => {
      if (li === except) return;
      li.classList.remove("open");
      li.querySelector("button").setAttribute("aria-expanded", "false");
    });

  if (nav) {
    nav.querySelectorAll("button").forEach(b => b.addEventListener(
      "click", () => {
        const li = b.parentElement;
        closeAll(li);
        const open = li.classList.toggle("open");
        b.setAttribute("aria-expanded", String(open));
      }));
    menuBtn.addEventListener("click", () => {
      const shown = nav.classList.toggle("shown");
      menuBtn.setAttribute("aria-expanded", String(shown));
    });
    document.addEventListener("click", e => {
      if (!nav.contains(e.target)) closeAll();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeAll();
    });
  }
}
