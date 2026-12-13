/* Magnanini Winery Weddings: FAQ
   Fills <div id="mag-faq"></div> on magwedding.com/weddings with an open/close FAQ
   and adds FAQ structured data for Google. Edit the FAQ list below to change answers.
   After pushing a change, purge the jsDelivr cache for this file. */
(function () {
  var TOUR = "https://hello.dubsado.com/public/appointment-scheduler/68c19d1ae148d50885f4333e/schedule";
  var CALL = "https://hello.dubsado.com/public/appointment-scheduler/6b1ccf0b6f3a3f0e5ec875b8/schedule";
  var PRICING = "https://magwedding.com/wedding-investment";
  var INTIMATE = "https://magwedding.com/intimate-weddings";

  function a(href, text) { return '<a href="' + href + '" target="_blank" rel="noopener">' + text + "</a>"; }

  var FAQ = [
    { group: "Pricing and planning" },
    { q: "How much does a wedding at Magnanini cost?",
      a: "Every wedding has two parts: the estate rental and your dinner and bar package. The estate rental runs from $1,500 for a winter date to $5,000 for a summer or fall Saturday. Dinner and bar packages start at $175 per guest. For 100 guests, weddings start around $24,000 for a winter date, and most summer and fall Saturdays land between $31,000 and $37,000, including the service fee and tax. Smaller weddings come in lower. You can see every package and add on " + a(PRICING, "here") + ", and Ashton is happy to put together a quote for your date." },
    { q: "What is included in the estate rental?",
      a: "The whole property is yours for the day, because we host only one wedding at a time. Your estate rental includes your ceremony and reception spaces, a day of coordinator who runs the timeline and works with your vendors, a maitre d' through dinner, farm and dining tables, linens with your choice of napkin color, string lights, the dance floor, a touch up room in the dining hall and photos anywhere on the farm. Our private vineyard cabin is yours from the morning of your wedding to get ready in, and you spend your wedding night there with a bottle of our wine waiting for you. You'll also get two seats at one of our family style dinners to taste the food ahead of time." },
    { q: "Is there a guest minimum?",
      a: "Summer and fall Saturdays have a $15,000 food and beverage minimum. Fridays, Sundays and spring and November dates have a $10,000 minimum, and winter dates have none. If you're planning something smaller, our intimate weddings on Thursdays welcome up to 50 guests." },
    { q: "Are Fridays, Sundays or winter dates less expensive?",
      a: "Yes. The estate rental is $3,500 for Fridays and Sundays and for March through May and November, and $1,500 from December through February. Winter at the winery is quietly beautiful, with snow on the vines, the fireplace going and the whole party gathered inside." },
    { q: "Can we have a small wedding or elopement?",
      a: "Absolutely. Our intimate weddings are held on Thursdays for up to 50 guests, with a vineyard ceremony, cocktail hour, a family style Italian dinner and dancing. They start at $225 per guest plus a $2,500 estate rental. More about them " + a(INTIMATE, "here") + "." },
    { q: "Which 2027 dates are still open?",
      a: "A few 2027 Saturdays are still open, especially in July and October, and Fridays and Sundays have more room. Send us the dates you have in mind and we'll tell you right away what's available." },
    { q: "How do we reserve our date?",
      a: "Come see the farm first. Once you've picked your date, a signed contract and a retainer hold it for you." },
    { group: "The day itself" },
    { q: "Is the ceremony and reception indoors or outdoors?",
      a: "You can have either, or both. Ceremonies happen in the garden, on the stone patio or in the ballroom, and cocktail hour spills out onto the covered deck and patio. Dinner and dancing are in our dining hall, with string lights and uplighting." },
    { q: "What happens if it rains?",
      a: "You're covered. Our newest indoor space looks right out over the vineyard, so a rainy day still feels like you're out among the vines." },
    { q: "How many guests can you host?",
      a: "Up to 200 guests, comfortably." },
    { q: "What will we eat?",
      a: "Dinner is served family style, the way we eat at home. Platters come to every table, starting with homemade pasta and moving on to the entrees you choose, so your guests pass plates, talk and linger. We're happy to adjust the menu, and we cook for vegetarian and gluten free guests at no extra cost. You can see the full menu " + a(PRICING, "here") + "." },
    { q: "Can we taste the food first?",
      a: "Yes. Every couple gets two seats at one of our family style dinners, so you can taste the food and feel the room before your day." },
    { q: "Can we bring our own vendors and decor?",
      a: "Yes. Bring the photographer, florist and band you love. Decor and installations just need our OK first, and anything hung or installed, like florals or lighting, has to be done by an insured vendor." },
    { q: "When can we tour?",
      a: "Tours run Tuesday through Saturday, with Thursday evening times for anyone coming after work. " + a(TOUR, "Book your tour here") + ", or " + a(CALL, "book a quick 10 minute call with Ashton") + " first if you'd like to talk through your plans." },
    { q: "Where can our guests stay?",
      a: "The two of you spend your wedding night in our vineyard cabin. For your guests, we'll send you a list of nearby hotels and places to stay in the Hudson Valley." },
    { q: "How far are you from New York City?",
      a: "About 90 minutes, in Wallkill in the Hudson Valley." }
  ];

  var CSS =
    "#mag-faq{max-width:820px;margin:0 auto;padding:10px 20px;font-family:inherit;color:#2b2622}" +
    "#mag-faq .mf-title{text-align:center;font-size:30px;letter-spacing:2px;text-transform:uppercase;margin:0 0 6px;font-weight:normal}" +
    "#mag-faq .mf-sub{text-align:center;font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#8a6d3b;margin:0 0 26px}" +
    "#mag-faq .mf-group{font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#8a6d3b;margin:28px 0 6px}" +
    "#mag-faq details{border-bottom:1px solid #d9ccb2}" +
    "#mag-faq summary{cursor:pointer;list-style:none;padding:16px 34px 16px 0;font-size:18px;line-height:1.35;position:relative}" +
    "#mag-faq summary::-webkit-details-marker{display:none}" +
    "#mag-faq summary:after{content:'+';position:absolute;right:4px;top:12px;font-size:24px;color:#8a6d3b}" +
    "#mag-faq details[open] summary:after{content:'\\2212'}" +
    "#mag-faq .mf-a{padding:0 0 18px;font-size:16px;line-height:1.65}" +
    "#mag-faq .mf-a a{color:#8a6d3b;text-decoration:underline}" +
    "@media (max-width:600px){#mag-faq .mf-title{font-size:24px}#mag-faq summary{font-size:16px}#mag-faq .mf-a{font-size:15px}}";


  /* Showit canvases have fixed heights: grow the embed and every ancestor that is too short. */
  var grown = [];
  function fit() {
    var box = document.getElementById("mag-faq");
    if (!box) return;
    grown.forEach(function (g) { g.style.height = ""; g.style.minHeight = ""; });
    grown = [];
    var bottom = box.getBoundingClientRect().bottom + 30;
    var el = box.parentElement;
    while (el && el !== document.body) {
      var r = el.getBoundingClientRect();
      if (r.bottom < bottom) { el.style.height = (bottom - r.top) + "px"; el.style.minHeight = (bottom - r.top) + "px"; el.style.overflow = "visible"; grown.push(el); }
      el = el.parentElement;
    }
  }

  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent || ""; }

  function render() {
    var box = document.getElementById("mag-faq");
    if (!box || box.getAttribute("data-done")) return !!box;
    box.setAttribute("data-done", "1");
    var canvas = box.closest(".sb");
    var extra = canvas && canvas.id ? '[id="' + canvas.id + '"]{display:block!important}' : "";
    var style = document.createElement("style"); style.textContent = CSS + extra; document.head.appendChild(style);
    var html = '<h2 class="mf-title">Questions couples ask</h2><p class="mf-sub">Everything you want to know before your tour</p>';
    var ld = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [] };
    FAQ.forEach(function (item) {
      if (item.group) { html += '<div class="mf-group">' + item.group + "</div>"; return; }
      html += "<details><summary>" + item.q + '</summary><div class="mf-a">' + item.a + "</div></details>";
      ld.mainEntity.push({ "@type": "Question", "name": item.q, "acceptedAnswer": { "@type": "Answer", "text": strip(item.a) } });
    });
    box.innerHTML = html;
    var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
    box.addEventListener("toggle", function () { setTimeout(fit, 0); }, true);
    window.addEventListener("resize", function () { setTimeout(fit, 50); });
    setTimeout(fit, 0); setTimeout(fit, 600);
    return true;
  }

  var tries = 0;
  (function wait() { if (!render() && tries++ < 40) setTimeout(wait, 250); })();
})();
