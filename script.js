// ===== FILL THESE IN =====
// The project email. While this is empty, the email buttons say "Coming soon". It is used on the About, Contact, and Steps pages, and as the CC on expert emails.
const EMAIL = "";
// The link to your Google Calendar booking page. It shows up on About and Contact. Paste it between the quotes.
const BOOKING = "";
// The Udaari acknowledgment. SPONSOR goes in the box on the About page.
// SPONSOR_FOOTER is a short version for the bottom of every page (it stays hidden until you add it).
const SPONSOR = "";
const SPONSOR_FOOTER = "";
// =========================

document.querySelectorAll("[data-sponsor]").forEach(p => { if (SPONSOR) p.textContent = SPONSOR; });
document.querySelectorAll("[data-sponsor-footer]").forEach(p => { if (SPONSOR_FOOTER) { p.textContent = SPONSOR_FOOTER; p.hidden = false; } });

document.querySelectorAll("[data-email]").forEach(a => {
  if (!EMAIL) {
    a.textContent = "show" in a.dataset ? "Email coming soon" : "Coming soon";
    a.classList.add("off");
    return;
  }
  a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(a.dataset.email)}`;
  if ("show" in a.dataset) a.textContent = EMAIL;
});
if (!EMAIL && !BOOKING) document.querySelectorAll(".booking p").forEach(p => p.textContent = "Booking opens soon.");
if (EMAIL) document.querySelectorAll("[data-cc]").forEach(a => a.href += `?cc=${EMAIL}`);

if (BOOKING) document.querySelectorAll(".booking").forEach(box => {
  const f = document.createElement("iframe");
  f.title = "Book a meeting";
  f.src = BOOKING + (BOOKING.includes("?") ? "&" : "?") + "gv=true";
  const link = Object.assign(document.createElement("a"), { href: BOOKING, target: "_blank", rel: "noopener", textContent: "Open the booking page" });
  box.replaceChildren(f, link);
});

// Tabs under the spreadsheet
document.querySelectorAll(".book").forEach(book => {
  const views = book.querySelectorAll(".view"), tabs = book.querySelectorAll(".tabs button");
  tabs.forEach((t, i) => t.addEventListener("click", () => {
    views.forEach((v, k) => v.hidden = k !== i);
    tabs.forEach((x, k) => x.setAttribute("aria-pressed", k === i));
  }));
});

// Copy buttons on the draft emails
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  const text = b.closest(".mail").querySelector("blockquote").innerText;
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch { // works when the page is opened from a folder
    const t = document.createElement("textarea");
    t.value = text; document.body.append(t); t.select();
    ok = document.execCommand("copy"); t.remove();
  }
  b.textContent = ok ? "Copied!" : "Select the text to copy it";
  setTimeout(() => b.textContent = "Copy this email", 2000);
});
