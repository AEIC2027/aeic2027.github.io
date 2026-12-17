/* AEIC 2027 - shared header, navigation and footer.
   Edit SITE and NAV below; every page picks up the change. */
{
  const SITE = {
    shortName: "AEIC 2027",
    fullName: "Australasian Environmental Isotope Community Conference",
    dates: "2-4 November 2027",
    venue: "Auckland University of Technology, Auckland",
    // CUSTOMISE: your LilRegie event registration page (must be https).
    registerUrl: "https://www.lilregie.com/",
    // CUSTOMISE: the conference contact email address.
    email: "info@example.org",
  };

  const NAV = [
    { title: "Home", href: "index.html" },
    { title: "Attendance", items: [
      ["Accommodation", "accommodation.html"],
      ["Explore Auckland", "explore-auckland.html"],
      ["Travel information", "travel.html"],
      ["Venue", "venue.html"],
      ["Financial support", "financial-support.html"],
      ["Code of conduct", "code-of-conduct.html"],
    ] },
    { title: "Programme", items: [
      ["Important dates", "important-dates.html"],
      ["Conference schedule and abstracts", "schedule.html"],
      ["Keynote speakers", "keynotes.html"],
      ["Awards", "awards.html"],
      ["Banquet", "banquet.html"],
      ["Field trips", "field-trips.html"],
    ] },
    { title: "Workshops", href: "workshops.html" },
    { title: "Townhall", href: "townhall.html" },
    { title: "Organizers", items: [
      ["Committee", "committee.html"],
      ["Volunteer", "volunteer.html"],
    ] },
    { title: "Sponsors", href: "sponsors.html" },
  ];

  const here = location.pathname.split("/").pop() || "index.html";
  const esc = s => String(s).replace(/[&<>"']/g,
    c => "&#" + c.charCodeAt(0) + ";");
  const cur = href => (href === here ? ' aria-current="page"' : "");
  const link = (t, h) => `<a href="${h}"${cur(h)}>${esc(t)}</a>`;

  const navHtml = NAV.map((n, i) => {
    if (!n.items) return `<li>${link(n.title, n.href)}</li>`;
    const subs = n.items.map(([t, h]) => `<li>${link(t, h)}</li>`);
    return `<li><button type="button" aria-expanded="false"
      aria-controls="sub${i}">${esc(n.title)}</button>
      <ul class="sub" id="sub${i}">${subs.join("")}</ul></li>`;
  }).join("");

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
        <li class="cta">${link("Register", "register.html")}</li>
      </ul></nav>
    </div></header>`;

  const footCols = NAV.filter(n => n.items).map(n => `<div>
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
