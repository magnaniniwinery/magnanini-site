/* Magnanini Winery: Family Style Dinners
   Reads the published Google Sheet and fills the .mfd boxes on magwine.com/family-style-dinners.
   Sheet columns: Date, Dinner, Price, Time, Course 1..6, Dish 1..6, Note, Theme, Image
   Edit the Sheet, not this file, to change dinners. */
(function () {
  var SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQlM-9PeAzBmBrlpz2xid1MKDm1qtQzRin15gDIoHyO-BIPJL7qaQ_nqUx_ceEM6TPOiB3oMavCbi6O/pub?gid=0&single=true&output=csv";
  var GOTAB_URL = "https://gotab.io/loc/magnaniniwinery/menu/family-style-dinners/spot/family-style-dinners";
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var dinners = null, failed = false, tries = 0;

  function parseCSV(text) {
    var rows = [], row = [], field = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') { q = false; }
        else { field += c; }
      } else if (c === '"') { q = true; }
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); rows.push(row); row = []; field = "";
      } else { field += c; }
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }
    return rows;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[m]; }); }
  function ordinal(n) { var s = ["th","st","nd","rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function toDate(s) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s).trim()); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function slug(d) { return "dinner-" + d.raw; }
  // Any Google Drive share link becomes the lh3 address, which loads on iPhone and in print.
  function imgUrl(u) {
    u = String(u || "").trim();
    var m = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]+)/.exec(u);
    if (m) return "https://lh3.googleusercontent.com/d/" + m[1] + "=w2000";
    return /^https:\/\//.test(u) ? u : "";
  }
  function priceText(p) { return p ? "$" + p.replace(/^\$/, "") + "pp" : ""; }

  function renderList(box) {
    var list = box.querySelector(".mfd-list");
    if (failed) { list.innerHTML = '<p class="mfd-empty">Dinner dates are not loading right now. Call us at 845-895-2767 and we will help you book.</p>'; return; }
    if (!dinners.length) { list.innerHTML = '<p class="mfd-empty">New dinner dates are coming soon. Call 845-895-2767 to hear about them first.</p>'; return; }
    list.innerHTML = dinners.map(function (d, i) {
      var label = MONTHS[d.date.getMonth()] + " " + ordinal(d.date.getDate()) + " | " + d.name + (d.price ? " | " + priceText(d.price) : "");
      return '<button class="mfd-item" data-i="' + i + '">' + esc(label) + "</button>";
    }).join("");
  }

  function openMenu(box, i) {
    var d = dinners[i]; if (!d) return;
    var card = box.querySelector(".mfd-card"), frame = box.querySelector(".mfd-frame");
    card.className = "mfd-card" + (d.theme === "holiday" ? " holiday" : "");
    var when = DAYS[d.date.getDay()] + ", " + MONTHS[d.date.getMonth()] + " " + ordinal(d.date.getDate());
    var meta = [when, d.time, d.price ? priceText(d.price) + " plus tax and gratuity" : ""].filter(Boolean).join(" | ");
    var html = d.image ? '<img class="mfd-flyer" src="' + esc(d.image) + '" alt="' + esc(d.name) + ' flyer" style="display:block;width:100%;height:auto;margin:0 0 28px;">' : "";
    html += '<h2 class="mfd-title">' + esc(d.name) + '</h2><p class="mfd-meta">' + esc(meta) + "</p>";
    d.courses.forEach(function (c) {
      html += '<p class="mfd-course">' + esc(c.title) + '</p><p class="mfd-dish">' + c.dishes.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</p>";
    });
    if (d.note) html += '<p class="mfd-note">*' + esc(d.note) + "*</p>";
    html += '<div class="mfd-actions"><a class="mfd-btn primary" href="' + esc(GOTAB_URL) + '" target="_blank" rel="noopener">Reserve this dinner</a>' +
      '<button class="mfd-btn mfd-print">Print menu</button><button class="mfd-btn mfd-share">Share menu</button></div>' +
      '<p class="mfd-toast" aria-live="polite"></p>';
    frame.innerHTML = html;
    box.querySelector(".mfd-listview").classList.remove("on");
    box.querySelector(".mfd-menuview").classList.add("on");
    box.querySelector(".mfd-print").onclick = function () { printCard(card); };
    box.querySelector(".mfd-share").onclick = function () { share(box, d); };
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function printCard(card) {
    var css = "@page{margin:.4in}body{margin:0;background:#fff;font-family:Lora,Georgia,serif}" +
      ".mfd-card{--cream:#FAF5EE;--brown:#4E3B36;--holiday:#8A1F1B;--ink:var(--brown);background:var(--cream);color:var(--ink);padding:10px;max-width:7.2in;margin:0 auto;box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
      ".mfd-card.holiday{--ink:var(--holiday)}" +
      ".mfd-frame{border:5px solid var(--ink);padding:28px 6% 20px;text-align:center}" +
      ".mfd-title{font:700 28px/1.2 Lora,Georgia,serif;margin:0 0 6px}" +
      ".mfd-meta{font:400 14px/1.5 Lora,Georgia,serif;margin:0 0 24px}" +
      ".mfd-course{font:700 18px/1.3 Lora,Georgia,serif;letter-spacing:.05em;margin:0 0 6px}" +
      ".mfd-dish{font:400 14px/1.5 Lora,Georgia,serif;letter-spacing:.03em;margin:0 0 20px}" +
      ".mfd-dish span{display:block}.mfd-note{font:700 11px/1.5 Lora,Georgia,serif;margin:4px 0 0}" +
      ".mfd-p1{text-align:center}.mfd-p1 img{max-width:100%;max-height:8.8in;display:inline-block}" +
      ".mfd-p1 + .mfd-card{break-before:page;page-break-before:always}" +
      ".mfd-actions,.mfd-toast{display:none}";
    var clone = card.cloneNode(true), flyer = clone.querySelector(".mfd-flyer"), body = "";
    if (flyer) {
      body = '<div class="mfd-p1"><img src="' + esc(flyer.getAttribute("src")) + '" alt=""></div>';
      flyer.parentNode.removeChild(flyer);
    }
    body += clone.outerHTML;
    var w = window.open("", "_blank");
    if (!w) { window.print(); return; }
    var doc = w.document;
    doc.head.innerHTML = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Magnanini Winery Menu</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=Lora:wght@400;700&display=swap" rel="stylesheet"><style>' + css + "</style>";
    doc.body.innerHTML = body;
    var done = false, imgs = doc.images, left = imgs.length;
    function go() { if (done) return; done = true; setTimeout(function () { w.focus(); w.print(); }, 400); }
    function one() { if (--left <= 0) go(); }
    for (var k = 0; k < imgs.length; k++) {
      if (imgs[k].complete) one(); else { imgs[k].onload = one; imgs[k].onerror = one; }
    }
    if (!imgs.length) go();
    setTimeout(go, 4000);
  }

  function back(box) {
    box.querySelector(".mfd-menuview").classList.remove("on");
    box.querySelector(".mfd-listview").classList.add("on");
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function share(box, d) {
    var url = location.href.split("#")[0].split("?")[0] + "#" + slug(d);
    var toast = box.querySelector(".mfd-toast");
    if (navigator.share) {
      navigator.share({ title: d.name + " at Magnanini Winery", text: "Join me for " + d.name + " at Magnanini!", url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast.textContent = "Link copied. Paste it anywhere to share this menu."; }, function () { toast.textContent = url; });
    } else { toast.textContent = url; }
  }

  function setup() {
    var boxes = document.querySelectorAll(".mfd");
    if (!boxes.length) { if (tries++ < 40) setTimeout(setup, 250); return; }
    var h = location.hash.replace("#", "");
    Array.prototype.forEach.call(boxes, function (box) {
      if (box.getAttribute("data-ready")) return;
      box.setAttribute("data-ready", "1");
      renderList(box);
      box.addEventListener("click", function (e) {
        var item = e.target.closest(".mfd-item");
        if (item) { openMenu(box, +item.getAttribute("data-i")); return; }
        if (e.target.closest(".mfd-back")) back(box);
      });
      if (h && !failed) for (var i = 0; i < dinners.length; i++) if (slug(dinners[i]) === h && box.offsetParent) { openMenu(box, i); break; }
    });
  }

  fetch(SHEET_URL + "&t=" + Date.now())
    .then(function (r) { if (!r.ok) throw new Error(); return r.text(); })
    .then(function (text) {
      var rows = parseCSV(text);
      var head = rows.shift().map(function (x) { return x.trim().toLowerCase(); });
      var col = function (row, name) { var i = head.indexOf(name); return i > -1 ? (row[i] || "").trim() : ""; };
      var today = new Date(); today.setHours(0, 0, 0, 0);
      dinners = rows.map(function (r) {
        var courses = [];
        for (var n = 1; n <= 6; n++) {
          var t = col(r, "course " + n), dish = col(r, "dish " + n);
          if (t || dish) courses.push({ title: t, dishes: dish.split("//").map(function (x) { return x.trim(); }).filter(Boolean) });
        }
        return { date: toDate(col(r, "date")), raw: col(r, "date"), name: col(r, "dinner"), price: col(r, "price"),
          time: col(r, "time"), courses: courses, note: col(r, "note"), theme: col(r, "theme").toLowerCase(), image: imgUrl(col(r, "image")) };
      }).filter(function (d) { return d.date && d.name && d.date >= today; })
        .sort(function (a, b) { return a.date - b.date; });
      setup();
    })
    .catch(function () { failed = true; dinners = []; setup(); });
})();
