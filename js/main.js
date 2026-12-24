/* ==========================================================================
   BOBAS SCHOOLS: SITE BEHAVIOUR (js/main.js)
   This one file runs everything interactive on the site, in this order:
     1. Navigation between pages (Home, Give, About and the rest)
     2. Homepage hero photo rotation
     3. About page tabs
     4. Give page: the six needs, backpack drag / tap, amounts, gift form
     5. Contact form email fallback
     6. Search (magnifying glass in the nav)
     7. Dropdown menus, search toggle, About numbers counting up
     8. Gallery lightbox (click a photo to expand it)

   HOW TO EDIT THIS FILE
   - Anything marked EDIT HERE is safe for you to change: the six needs,
     the donation goal and raised amounts, the PledgeStar message.
   - Everything else is wiring. Change it only if you mean to.
   ========================================================================== */

/* Page navigation: every page is its own .html file. This marks the
   current page in the nav and makes button-style links (Explore our
   school, Donate, Apply now) go to their page. */
(function () {
  var files = {
    home: "index.html",
    give: "give.html",
    sponsor: "sponsor.html",
    about: "about.html",
    academics: "academics.html",
    portals: "portals.html",
    admissions: "admissions.html",
    contact: "contact.html",
    gallery: "gallery.html",
  };
  var page = document.body.getAttribute("data-page");
  document
    .querySelectorAll(".main-nav > a, .main-nav > .nav-drop > .drop-link")
    .forEach(function (a) {
      a.classList.toggle(
        "active",
        a.getAttribute("data-nav") === page ||
          (page === "gallery" && a.getAttribute("data-nav") === "about") ||
          (page === "sponsor" && a.getAttribute("data-nav") === "give"),
      );
    });
  document.querySelectorAll("button[data-nav]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = files[b.getAttribute("data-nav")];
      if (f) window.location.href = f;
    });
  });
  /* Social placeholder (WhatsApp until a current number is supplied):
     say plainly that the link still needs to be added. Facebook and
     Instagram are connected and do not use this handler. */
  document.querySelectorAll("[data-social-placeholder]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var box = a.closest(".contact-card, .talk-actions, .footer-grid > div");
      var note = box ? box.querySelector("[data-social-note]") : null;
      if (note) {
        note.textContent =
          "The school " +
          a.getAttribute("data-social-placeholder") +
          " link has not been added yet.";
        note.hidden = false;
      }
    });
  });
})();
/* Homepage hero photos: 15 student photos from the gallery. They rotate
   on their own, and visitors can also use the arrow buttons, swipe, or
   the left and right arrow keys. No dots and no captions. */
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll("#view-home .hero-slide"));
  var photo = document.querySelector("#view-home .hero-photo");
  if (slides.length < 2 || !photo) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;
  var timer = null;
  function show(i) {
    slides[current].classList.remove("is-active");
    slides[current].setAttribute("aria-hidden", "true");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("is-active");
    slides[current].removeAttribute("aria-hidden");
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function start() {
    stop();
    if (reduced) return;
    timer = setInterval(function () {
      if (!document.hidden) show(current + 1);
    }, 4500);
  }
  function step(dir) {
    show(current + dir);
    start(); /* restart the timer so the new photo gets its full turn */
  }
  var prev = photo.querySelector(".hero-prev");
  var next = photo.querySelector(".hero-next");
  if (prev) prev.addEventListener("click", function () { step(-1); });
  if (next) next.addEventListener("click", function () { step(1); });
  photo.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
  var startX = null;
  photo.addEventListener("touchstart", function (e) {
    startX = e.changedTouches[0].clientX;
    stop();
  }, { passive: true });
  photo.addEventListener("touchend", function (e) {
    if (startX !== null) {
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
    }
    start();
  }, { passive: true });
  photo.addEventListener("mouseenter", stop);
  photo.addEventListener("mouseleave", start);
  start();
})();

/* About page tabs. */
(function () {
  var buttons = document.querySelectorAll(".tab-btn");
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("on");
      });
      document.querySelectorAll(".tab-panel").forEach(function (p) {
        p.classList.remove("on");
      });
      btn.classList.add("on");
      var panel = document.getElementById("tab-" + btn.getAttribute("data-tab"));
      if (panel) panel.classList.add("on");
    });
  });
  var wanted = new URLSearchParams(window.location.search).get("tab");
  if (wanted) {
    var btn = document.querySelector('.tab-btn[data-tab="' + wanted + '"]');
    if (btn) {
      btn.click();
      var panel = document.getElementById("tab-" + wanted);
      if (panel)
        setTimeout(function () {
          panel.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
    }
  }
})();
var ICONS = {
  kit:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8a5 5 0 0 1 10 0v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8M9 13h6v5H9zM12 13v2"/></svg>',
  lab:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4M11 3v5.2L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3L13 8.2V3"/><path d="M8 14h8M10 17.5h.01M14 16h.01"/></svg>',
  sheets:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17.5A2.5 2.5 0 0 1 5.5 15H21v4H5.5A2.5 2.5 0 0 1 3 17.5Z"/><path d="M3 17.5V7a2 2 0 0 1 2-2h13a3 3 0 0 1 3 3v7"/><path d="M3 10h18M8 5v10"/></svg>',
  uniforms:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 4 4 6.5 6 11l2-1v10h8V10l2 1 2-4.5L15.5 4a3.5 3.5 0 0 1-7 0Z"/><path d="M12 9.2l.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3Z"/></svg>',
  sporting:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7l3.2 2.3-1.2 3.7h-4L8.8 9.3Z"/><path d="M12 3v4M20.6 9.2l-5.4.1M17.8 19.3 14 13M6.2 19.3 10 13M3.4 9.2l5.4.1"/></svg>',
  health:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2c2.8 3.5 5.5 6.7 5.5 10a5.5 5.5 0 1 1-11 0c0-3.3 2.7-6.5 5.5-10Z"/><path d="M12 10v6M9 13h6"/></svg>',
};
/* EDIT HERE: THE SIX NEEDS.
   These six items build both the need cards on Home and the tiles on
   Give. For each need you can change: name, desc (the words), amount
   (the gift amount packed when a donor taps it), color (the icon chip
   colour). Raised and goal stay
   at $0 until the school sets real figures. */
var ITEMS = [
  {
    id: "kit",
    name: "Backpack Kits",
    amount: 75,
    color: "#f6c453",
    text: "School supplies to help students have what they need for their work.",
  },
  {
    id: "uniforms",
    name: "Uniforms",
    amount: 40,
    color: "#a9c6ee",
    text: "Blue Bobas uniforms that help build student and school pride.",
  },
  {
    id: "lab",
    name: "Laboratory Equipment",
    amount: 50,
    color: "#f2b8a0",
    text: "Equipment to support science learning while textbook updates are worked out.",
  },
  {
    id: "sheets",
    name: "Bedding",
    amount: 25,
    color: "#8ec9f2",
    text: "Better bedding to help students sleep more comfortably.",
  },
  {
    id: "health",
    name: "Clean Water and Health",
    amount: 25,
    color: "#ffd873",
    text: "Pour in filters for cleaner water, plus first aid kits students can take home.",
  },
  {
    id: "sporting",
    name: "Sporting Materials",
    amount: 30,
    color: "#b7ddc0",
    text: "Equipment to help students take part in school and local competitions.",
  },
];
var bag = {};
/* EDIT HERE: MAXIMUM DONATION. One gift cannot go above this amount. */
var MAX_DONATION = 200;
var capNotice = "";
/* EDIT HERE: the small bar at the top of Give. Both stay at $0 until the school sets real figures. */
var RAISED_AMOUNT = 0;
var GOAL_AMOUNT = 0;
var $ = function (s) {
  return document.querySelector(s);
};
function item(id) {
  return ITEMS.filter(function (i) {
    return i.id === id;
  })[0];
}
function money(n) {
  return "$" + n.toLocaleString("en-US");
}
function total() {
  return Object.keys(bag).reduce(function (s, k) {
    return s + bag[k];
  }, 0);
}
if ($("#goal-raised")) {
  var goalPct = GOAL_AMOUNT > 0 ? Math.min(100, (RAISED_AMOUNT / GOAL_AMOUNT) * 100) : 0;
  $("#goal-raised").textContent = money(RAISED_AMOUNT) + " raised";
  $("#goal-of").textContent = "of " + money(GOAL_AMOUNT) + " goal";
  $("#goal-pct").textContent = Math.round(goalPct) + "%";
  $("#goal-fill").style.width = goalPct + "%";
  var goalBar = $("#goal-bar");
  goalBar.setAttribute("aria-valuenow", Math.round(goalPct));
  goalBar.setAttribute("aria-valuetext", Math.round(goalPct) + " percent of goal raised");
}

if ($("#need-cards")) $("#need-cards").innerHTML = ITEMS.map(function (i) {
  return (
    '<article class="need">' +
    '<div class="need-body"><h3><span class="ic" style="background:' +
    i.color +
    '">' +
    ICONS[i.id] +
    "</span>" +
    i.name +
    "</h3>" +
    "<p>" +
    i.text +
    '</p><div class="track" aria-hidden="true"><i></i></div>' +
    '<div class="amounts"><span><b>$0</b> raised</span><span>$0 goal</span></div>' +
    '<button type="button" data-pack="' +
    i.id +
    '">Put it in the backpack</button></div></article>'
  );
}).join("");

if ($("#tiles")) $("#tiles").innerHTML = ITEMS.map(function (i) {
  return (
    '<button type="button" class="tile" draggable="true" data-id="' +
    i.id +
    '" aria-label="Add ' +
    i.name +
    ' to the backpack">' +
    '<span class="ic" style="background:' +
    i.color +
    '">' +
    ICONS[i.id] +
    "</span><b>" +
    i.name +
    "</b>" +
    '<span class="tile-desc">' + i.text + "</span>" +
    '<span>$0 raised · $0 goal</span><span class="pack-amount">' + money(i.amount) + ' to pack</span><span class="hint" data-hint>Drag me in, or tap</span></button>'
  );
}).join("");

document.addEventListener("click", function (e) {
  var p = e.target.closest("[data-pack]");
  if (!p) return;
  window.location.href = "give.html#pack-" + p.getAttribute("data-pack");
});

var PEEK_SPOTS = [
  { left: "16%", top: "-4%", r: "-9deg" },
  { left: "40%", top: "-9%", r: "4deg" },
  { left: "64%", top: "-4%", r: "10deg" },
  { left: "27%", top: "6%", r: "-4deg" },
  { left: "53%", top: "6%", r: "7deg" },
  { left: "40%", top: "15%", r: "-7deg" },
];
function render() {
  if (!$("#peeks")) return; // backpack lives on give.html only
  var ids = Object.keys(bag);
  document.querySelectorAll(".tile").forEach(function (t) {
    var inBag = t.dataset.id in bag;
    var blocked = !inBag && total() + item(t.dataset.id).amount > MAX_DONATION;
    t.classList.toggle("in-bag", inBag);
    t.classList.toggle("cap-blocked", blocked);
    t.draggable = !inBag && !blocked;
    t.setAttribute("aria-disabled", blocked ? "true" : "false");
    t.querySelector("[data-hint]").textContent = inBag
      ? "In the backpack"
      : blocked
        ? "Would pass the " + money(MAX_DONATION) + " maximum"
        : "Drag me in, or tap";
  });
  $("#peeks").innerHTML = ids
    .map(function (id, n) {
      var i = item(id),
        s = PEEK_SPOTS[n % PEEK_SPOTS.length];
      return (
        '<span class="peek" style="left:' +
        s.left +
        ";top:" +
        s.top +
        ";--r:" +
        s.r +
        ";transform:rotate(" +
        s.r +
        ");background:" +
        i.color +
        '">' +
        ICONS[id] +
        "</span>"
      );
    })
    .join("");
  $("#bag-caption").innerHTML = ids.length
    ? ids.length +
      (ids.length === 1 ? " need" : " needs") +
      " packed. <span>Tap the backpack to look inside.</span>"
    : "The bag is empty. <span>Drag something in, or tap the backpack to look inside.</span>";
  $("#contents").innerHTML = ids
    .map(function (id) {
      var i = item(id);
      return (
        '<div class="row"><span class="ic" style="background:' +
        i.color +
        '">' +
        ICONS[id] +
        "</span><b>" +
        i.name +
        "</b>" +
        '<span class="stepper"><button type="button" data-step="-5" data-id="' +
        id +
        '" aria-label="Give $5 less to ' +
        i.name +
        '">−</button>' +
        "<output>" +
        money(bag[id]) +
        "</output>" +
        '<button type="button" data-step="5" data-id="' +
        id +
        '" aria-label="Give $5 more to ' +
        i.name +
        '"' +
        (total() >= MAX_DONATION ? " disabled" : "") +
        ">+</button></span>" +
        '<button type="button" class="remove" data-remove="' +
        id +
        '" aria-label="Take ' +
        i.name +
        ' out of the backpack">×</button></div>'
      );
    })
    .join("");
  $("#total-line").hidden = !ids.length;
  $("#bag-total").textContent = money(total());
  var go = $("#to-form");
  go.disabled = !ids.length;
  go.textContent = ids.length ? "Give " + money(total()) + " →" : "Give this amount";
  $("#f-amount").value = money(total());
  $("#summary-body").innerHTML = ids.length
    ? "<ul>" +
      ids
        .map(function (id) {
          return "<li><span>" + item(id).name + "</span><b>" + money(bag[id]) + "</b></li>";
        })
        .join("") +
      '</ul><div class="grand"><span>Total gift</span><span>' +
      money(total()) +
      "</span></div>"
    : '<p class="empty">Nothing yet. Pack the backpack above and your gift will appear here, ready to go.</p>';
  ["#cap-msg", "#bag-dialog-cap-msg"].forEach(function (sel) {
    var el = $(sel);
    if (!el) return;
    el.textContent = capNotice;
    el.hidden = !capNotice;
  });
  renderBagDialog(ids);
}
function renderBagDialog(ids) {
  var body = $("#bag-dialog-body");
  if (!body) return;
  ids = ids || Object.keys(bag);
  $("#bag-dialog-count").textContent =
    ids.length + " of " + ITEMS.length + (ids.length === 1 ? " need" : " needs") + " packed";
  body.innerHTML = ids.length
    ? ids
        .map(function (id) {
          var i = item(id);
          return (
            '<div class="bag-dialog-row"><span class="ic" style="background:' +
            i.color +
            '">' +
            ICONS[id] +
            '</span><span class="bag-dialog-text"><b>' +
            i.name +
            "</b><small>" +
            i.text +
            '</small></span>' +
            '<span class="stepper"><button type="button" data-step="-5" data-id="' +
            id +
            '" aria-label="Give $5 less to ' +
            i.name +
            '">−</button>' +
            "<output>" +
            money(bag[id]) +
            "</output>" +
            '<button type="button" data-step="5" data-id="' +
            id +
            '" aria-label="Give $5 more to ' +
            i.name +
            '"' +
            (total() >= MAX_DONATION ? " disabled" : "") +
            ">+</button></span>" +
            '<button type="button" class="remove" data-remove="' +
            id +
            '" aria-label="Take ' +
            i.name +
            ' out of the backpack">×</button></div>'
          );
        })
        .join("") +
      '<div class="bag-dialog-total"><span>Total gift</span><strong>' +
      money(total()) +
      "</strong></div>"
    : '<p class="bag-dialog-empty">The backpack is empty for now. Pack a need and it will show up here, ready to check before you give.</p>' +
      '<div class="bag-dialog-total"><span>Total gift</span><strong>$0</strong></div>';
}
function bounce() {
  var s = $("#bag-stage");
  if (!s) return;
  s.classList.remove("bounce");
  void s.offsetWidth;
  s.classList.add("bounce");
}
function add(id) {
  if (id in bag) return false;
  if (total() + item(id).amount > MAX_DONATION) {
    capNotice =
      item(id).name +
      " cannot be added because one gift has a " +
      money(MAX_DONATION) +
      " maximum. Lower or remove something in the backpack first.";
    render();
    return false;
  }
  bag[id] = item(id).amount;
  capNotice =
    total() === MAX_DONATION
      ? "You have reached the " + money(MAX_DONATION) + " maximum for one gift."
      : "";
  render();
  bounce();
  if ($("#form-msg")) $("#form-msg").hidden = true;
  return true;
}
function bagControlsClick(e) {
  var st = e.target.closest("[data-step]"),
    rm = e.target.closest("[data-remove]");
  if (!st && !rm) return;
  var inDialog = !!e.target.closest("#bag-dialog");
  var focusKey = st
    ? '[data-step="' + st.dataset.step + '"][data-id="' + st.dataset.id + '"]'
    : null;
  if (st) {
    var id = st.dataset.id;
    var step = Number(st.dataset.step);
    if (step > 0) {
      var allowed = Math.min(step, MAX_DONATION - total());
      if (allowed <= 0) {
        capNotice =
          "You have reached the " + money(MAX_DONATION) + " maximum for one gift.";
      } else {
        bag[id] += allowed;
        capNotice =
          allowed < step || total() === MAX_DONATION
            ? "You have reached the " + money(MAX_DONATION) + " maximum for one gift."
            : "";
      }
    } else {
      bag[id] = Math.max(5, bag[id] + step);
      if (total() < MAX_DONATION) capNotice = "";
    }
    render();
  }
  if (rm) {
    delete bag[rm.dataset.remove];
    if (total() < MAX_DONATION) capNotice = "";
    render();
  }
  if (inDialog) {
    var next = focusKey ? document.querySelector("#bag-dialog " + focusKey) : null;
    (next || $("#bag-dialog-close")).focus();
  }
}
if ($("#contents")) $("#contents").addEventListener("click", bagControlsClick);
if ($("#bag-dialog-body")) $("#bag-dialog-body").addEventListener("click", bagControlsClick);

/* Open the backpack: tapping or clicking the bag shows what is packed. */
(function () {
  var openBtn = $("#bag-open");
  var dialog = $("#bag-dialog");
  if (!openBtn || !dialog) return;
  var lastFocus = null;
  function openBag() {
    lastFocus =
      document.activeElement && document.activeElement !== document.body
        ? document.activeElement
        : openBtn;
    renderBagDialog();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    $("#bag-dialog-close").focus();
  }
  function closeBag() {
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  openBtn.addEventListener("click", openBag);
  $("#bag-dialog-close").addEventListener("click", closeBag);
  $("#bag-dialog-keep").addEventListener("click", closeBag);
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) closeBag();
  });
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeBag();
    }
  });
  dialog.addEventListener("close", function () {
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
})();

var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ($("#tiles")) $("#tiles").addEventListener("click", function (e) {
  var t = e.target.closest(".tile");
  if (!t || t.dataset.id in bag) return;
  var id = t.dataset.id;
  if (total() + item(id).amount > MAX_DONATION) {
    add(id);
    return;
  }
  if (reduced) {
    add(id);
    return;
  }
  var from = t.querySelector(".ic").getBoundingClientRect();
  var stage = $("#bag-stage").getBoundingClientRect();
  var fly = document.createElement("div");
  fly.className = "approved-fly";
  fly.style.background = item(id).color;
  fly.innerHTML = ICONS[id];
  fly.style.left = from.left + "px";
  fly.style.top = from.top + "px";
  document.body.appendChild(fly);
  var dx = stage.left + stage.width / 2 - 29 - from.left;
  var dy = stage.top + stage.height * 0.1 - from.top;
  var anim = fly.animate(
    [
      { transform: "translate(0,0) rotate(0deg) scale(1)" },
      {
        transform: "translate(" + dx * 0.55 + "px," + (dy - 90) + "px) rotate(-12deg) scale(1.12)",
        offset: 0.6,
      },
      { transform: "translate(" + dx + "px," + dy + "px) rotate(6deg) scale(.9)" },
    ],
    { duration: 620, easing: "cubic-bezier(.3,.7,.4,1)" },
  );
  anim.onfinish = function () {
    fly.remove();
    add(id);
  };
});

var zone = $("#bag-zone");
if (zone) document.querySelectorAll(".tile").forEach(function (t) {
  t.addEventListener("dragstart", function (e) {
    e.dataTransfer.setData("text/plain", t.dataset.id);
    e.dataTransfer.effectAllowed = "copy";
  });
});
if (zone) ["dragenter", "dragover"].forEach(function (ev) {
  zone.addEventListener(ev, function (e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    zone.classList.add("over");
  });
});
if (zone) zone.addEventListener("dragleave", function (e) {
  if (!zone.contains(e.relatedTarget)) zone.classList.remove("over");
});
if (zone) zone.addEventListener("drop", function (e) {
  e.preventDefault();
  zone.classList.remove("over");
  var id = e.dataTransfer.getData("text/plain");
  if (item(id)) add(id);
});

if ($("#to-form")) $("#to-form").addEventListener("click", function () {
  $("#gift-form").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  setTimeout(
    function () {
      $("#f-name").focus({ preventScroll: true });
    },
    reduced ? 0 : 650,
  );
});
if ($("#form")) $("#form").addEventListener("submit", function (e) {
  e.preventDefault();
  var msg = $("#form-msg");
  msg.hidden = false;
  msg.textContent = total()
    ? "This is where PledgeStar checkout will open for " +
      money(total()) +
      ", split exactly as you packed it. The school’s PledgeStar account still needs to be connected, so no payment was taken."
    : "Pack at least one need into the backpack first, and your gift will be ready here.";
});

render();
/* Arriving from a Home need card (give.html#pack-kit): pack that
   need at its pack amount, exactly as tapping it on Give would. */
if (window.location.hash.indexOf("#pack-") === 0) {
  var packId = window.location.hash.slice(6);
  if (item(packId)) add(packId);
}
/* Contact form fallback: until a form service is connected (see the
   EDIT HERE comment above the form), sending opens the visitor's email
   app addressed to the school with their message filled in.
   EDIT HERE: once the form has a real action address, delete this script. */
var contactForm = document.getElementById("contact-form");
if (contactForm) contactForm.addEventListener("submit", function (e) {
  if (this.getAttribute("action") !== "#") return; // real destination set: send normally
  e.preventDefault();
  var name = document.getElementById("cf-name").value;
  var email = document.getElementById("cf-email").value;
  var msg = document.getElementById("cf-message").value;
  var subject = encodeURIComponent("Website enquiry from " + name);
  var body = encodeURIComponent(msg + "\n\n" + name + " (" + email + ")");
  window.location.href = "mailto:info@bobasinternational.edu?subject=" + subject + "&body=" + body;
});
/* Search bar: type what you are looking for and jump straight to that
   page or section. Everything it can find is listed here. */
(function () {
  var D = [
    ["Home", "home", "start homepage"],
    ["Give", "give", "donate donation giving gift"],
    ["About Us", "about", "school story"],
    ["Academics", "academics", "classes subjects learning levels"],
    ["Portals", "portals", "login sign in"],
    ["Admissions", "admissions", "apply joining enrol enroll"],
    ["Contact", "contact", "office phone email address"],
    ["What\u2019s needed", "home", "needs donate six", "#needs"],
    ["Backpack Kits", "give", "backpack kits school supplies students", '.tile[data-id="kit"]'],
    ["Uniforms", "give", "uniforms blue school clothes students", '.tile[data-id="uniforms"]'],
    ["Laboratory Equipment", "give", "laboratory equipment science learning", '.tile[data-id="lab"]'],
    ["Bedding", "give", "bedding dormitory sleep", '.tile[data-id="sheets"]'],
    ["Clean Water and Health", "give", "clean water health supplies", '.tile[data-id="health"]'],
    ["Sporting Materials", "give", "sporting materials balls sports equipment", '.tile[data-id="sporting"]'],
    ["Pack the backpack", "give", "backpack bag drag", "#bag-zone"],
    ["Recent gift givers", "give", "donors who donated anonymous", ".recent-givers"],
    ["Send your gift", "give", "pledgestar payment checkout amount", "#gift-form"],
    /* SPONSOR A STUDENT (commented out in v18; restore with the
       sponsor block in give.html):
    [
      "Sponsor a student",
      "sponsor",
      "sponsor student child support uniform meals exam fees",
      "#sponsor-start",
    ],
    */
    ["Photo gallery", "gallery", "photos pictures gallery", "#gallery"],
    ["Our history", "about", "history founded 1992 proprietors olofinboba", null, "history"],
    ["Mission & vision", "about", "mission vision faith values", null, "mission"],
    ["School prayer", "about", "prayer", null, "prayer"],
    ["School anthem", "about", "anthem song", null, "prayer"],
    ["Management", "about", "management principal staff team director", null, "management"],
    ["Achievements", "about", "achievements awards debate neco olympiads", null, "achievements"],
    ["Nursery", "academics", "nursery early years foundation", "#level-nursery"],
    ["Primary", "academics", "primary foundation literacy numeracy", "#level-primary"],
    [
      "High school",
      "academics",
      "high school waec neco exams secondary",
      "#level-high-school",
    ],
    [
      "Academic enrichment",
      "academics",
      "debate olympiads competitions enrichment",
      null,
      null,
      "Academic Enrichment",
    ],
    [
      "Character & faith",
      "academics",
      "character faith christian godliness",
      null,
      null,
      "Character",
    ],
    [
      "A record to be proud of",
      "academics",
      "results record awards achievements",
      null,
      null,
      "A record to be proud of",
    ],
    ["Check Results", "portals", "results checker result pin admission term grades", null, null, "Check Results"],
    ["CBT Tests", "portals", "cbt computer based test tests exam", null, null, "CBT Tests"],
    ["eLibrary", "portals", "elibrary library books reading", null, null, "eLibrary"],
    [
      "School portal",
      "portals",
      "school portal announcements calendar",
      null,
      null,
      "School Portal",
    ],
    ["Staff portal", "portals", "staff teachers portal", null, null, "Staff Portal"],
    [
      "Student portal",
      "portals",
      "student grades assignments portal",
      null,
      null,
      "Student Portal",
    ],
    ["Parent portal", "portals", "parent guardian portal progress", null, null, "Parent Portal"],
    ["Alumni portal", "portals", "alumni graduates portal", null, null, "Alumni Portal"],
    [
      "Help signing in",
      "portals",
      "lost login password sign in help",
      null,
      null,
      "Need Help Signing In",
    ],
    [
      "How to apply",
      "admissions",
      "apply application enquiry inquiry join",
      null,
      null,
      "Joining the Bobas family",
    ],
    [
      "Make an enquiry",
      "admissions",
      "enquiry inquiry phone email apply",
      null,
      null,
      "Make an Enquiry",
    ],
    [
      "Application & screening",
      "admissions",
      "screening assessment form test",
      null,
      null,
      "Application & Screening",
    ],
    [
      "Fees & resumption",
      "admissions",
      "fees cost tuition resumption offer acceptance",
      null,
      null,
      "Offer & Resumption",
    ],
    [
      "School office & address",
      "contact",
      "address phone email office ikere olofinboba road",
      ".contact-card",
    ],
    [
      "WhatsApp the school office",
      "contact",
      "whatsapp message chat facebook instagram social",
      ".contact-card",
    ],
    ["Send a message", "contact", "message form write email", "#contact-form"],
    ["Find us in Ikere-Ekiti", "contact", "map directions location find", ".map-placeholder"],
  ];
  var names = {
    home: "Home",
    give: "Give",
    sponsor: "Sponsor",
    about: "About",
    academics: "Academics",
    portals: "Portals",
    admissions: "Admissions",
    contact: "Contact",
    gallery: "Gallery",
  };
  var input = document.getElementById("site-search-input");
  var box = document.getElementById("search-results");
  var current = [];
  function close() {
    box.hidden = true;
    input.setAttribute("aria-expanded", "false");
  }
  function search() {
    var q = input.value.trim().toLowerCase();
    if (!q) {
      close();
      current = [];
      return;
    }
    var words = q.split(/\s+/);
    current = D.filter(function (d) {
      var hay = (d[0] + " " + names[d[1]] + " " + d[2]).toLowerCase();
      return words.every(function (w) {
        return hay.indexOf(w) !== -1;
      });
    }).slice(0, 8);
    box.innerHTML = current.length
      ? current
          .map(function (d, i) {
            return (
              '<button type="button" role="option" data-i="' +
              i +
              '"' +
              (i === 0 ? ' class="first"' : "") +
              ">" +
              d[0] +
              "<small>" +
              names[d[1]] +
              "</small></button>"
            );
          })
          .join("")
      : '<p class="none">Nothing matches that yet. Try \u201Cportals\u201D, \u201Capply\u201D, \u201Cfees\u201D or \u201Cuniforms\u201D.</p>';
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  var files = {
    home: "index.html",
    give: "give.html",
    sponsor: "sponsor.html",
    about: "about.html",
    academics: "academics.html",
    portals: "portals.html",
    admissions: "admissions.html",
    contact: "contact.html",
    gallery: "gallery.html",
  };
  function flash(el) {
    if (!el) return;
    setTimeout(function () {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      el.classList.add("search-flash");
      setTimeout(function () {
        el.classList.remove("search-flash");
      }, 2200);
    }, 60);
  }
  function findTarget(d) {
    var view = document.getElementById("view-" + d[1]);
    if (!view) return null;
    var el = d[3] ? view.querySelector(d[3]) : null;
    if (!el && d[4]) el = document.getElementById("tab-" + d[4]);
    if (!el && d[5]) {
      var heads = view.querySelectorAll("h1,h2,h3,strong");
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].textContent.trim().toLowerCase().indexOf(d[5].toLowerCase()) === 0) {
          el = heads[i].closest("article,.step") || heads[i];
          break;
        }
      }
    }
    return el;
  }
  function go(d) {
    if (!d) return;
    close();
    input.value = "";
    input.blur();
    document.getElementById("search-field").hidden = true;
    document.getElementById("search-toggle").setAttribute("aria-expanded", "false");
    if (document.body.getAttribute("data-page") === d[1]) {
      if (d[4]) {
        var t = document.querySelector('.tab-btn[data-tab="' + d[4] + '"]');
        if (t) t.click();
      }
      flash(findTarget(d));
      return;
    }
    /* Another page: remember what to highlight, then go there. */
    try {
      sessionStorage.setItem("bobas-search-target", JSON.stringify(d));
    } catch (e) {}
    window.location.href = files[d[1]] + (d[4] ? "?tab=" + d[4] : "");
  }
  /* Landed here from a search on another page: scroll to and flash it. */
  try {
    var pending = sessionStorage.getItem("bobas-search-target");
    if (pending) {
      sessionStorage.removeItem("bobas-search-target");
      var d = JSON.parse(pending);
      if (d && document.body.getAttribute("data-page") === d[1]) flash(findTarget(d));
    }
  } catch (e) {}
  input.addEventListener("input", search);
  input.addEventListener("focus", search);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      go(current[0]);
    }
    if (e.key === "Escape") {
      close();
      input.blur();
    }
  });
  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-i]");
    if (b) go(current[Number(b.dataset.i)]);
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".site-search")) close();
  });
})();
/* Dropdown menus, the magnifying glass search, and the About count up. */
(function () {
  var drops = Array.prototype.slice.call(document.querySelectorAll(".nav-drop"));
  function closeDrops(except) {
    drops.forEach(function (d) {
      if (d !== except) {
        d.classList.remove("open");
        d.querySelector(".drop-btn").setAttribute("aria-expanded", "false");
      }
    });
  }
  drops.forEach(function (d) {
    var btn = d.querySelector(".drop-btn");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = d.classList.contains("open");
      closeDrops(d);
      d.classList.toggle("open", !open);
      btn.setAttribute("aria-expanded", String(!open));
    });
    d.querySelectorAll(".drop-menu a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        closeDrops(null);
        var tab = a.getAttribute("data-go-tab");
        var to = a.getAttribute("data-go-to");
        var samePage =
          a.getAttribute("data-nav") === document.body.getAttribute("data-page");
        if (!samePage) return; // real link: let the browser go to that page
        e.preventDefault();
        if (tab) {
          var t = document.querySelector('.tab-btn[data-tab="' + tab + '"]');
          if (t) t.click();
          var panel = document.getElementById("tab-" + tab);
          if (panel)
            setTimeout(function () {
              panel.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 60);
        }
        if (to) {
          var el = document.querySelector(to);
          if (el)
            setTimeout(function () {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 60);
        }
      });
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-drop")) closeDrops(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrops(null);
  });

  var toggle = document.getElementById("search-toggle");
  var field = document.getElementById("search-field");
  var input = document.getElementById("site-search-input");
  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    var opening = field.hidden;
    field.hidden = !opening;
    toggle.setAttribute("aria-expanded", String(opening));
    if (opening) input.focus();
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".site-search")) {
      field.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      field.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });

  /* Count up the About numbers the first time the strip is seen. */
  var strip = document.getElementById("stats-strip");
  if (!strip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var done = false;
  function run() {
    if (done) return;
    done = true;
    strip.querySelectorAll("[data-count]").forEach(function (el) {
      var end = Number(el.getAttribute("data-count")),
        start = null;
      function step(ts) {
        if (!start) start = ts;
        var k = Math.min(1, (ts - start) / 1100);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      }
      el.textContent = "0";
      requestAnimationFrame(step);
    });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries, obs) {
        if (
          entries.some(function (x) {
            return x.isIntersecting;
          })
        ) {
          run();
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    ).observe(strip);
  } else {
    run();
  }
})();
/* Gallery lightbox: click a photo and it expands large, with its caption.
   Arrows, swipe, the keyboard and the close button all work. */
(function () {
  var figures = Array.prototype.slice.call(
    document.querySelectorAll("#view-gallery .gallery-grid figure"),
  );
  var box = document.getElementById("lightbox");
  if (!figures.length || !box) return;
  var img = document.getElementById("lb-img");
  var caption = document.getElementById("lb-caption");
  var count = document.getElementById("lb-count");
  var current = 0,
    lastFocus = null;

  function show(i) {
    current = (i + figures.length) % figures.length;
    var src = figures[current].querySelector("img");
    img.src = src.getAttribute("src");
    img.alt = src.alt;
    caption.textContent = figures[current].querySelector("figcaption").textContent;
    count.textContent = current + 1 + " of " + figures.length;
  }
  function open(i) {
    lastFocus =
      document.activeElement && document.activeElement !== document.body
        ? document.activeElement
        : openBtn;
    show(i);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  figures.forEach(function (fig, i) {
    fig.querySelector(".gal-btn").addEventListener("click", function () {
      open(i);
    });
  });
  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", function () {
    show(current - 1);
  });
  document.getElementById("lb-next").addEventListener("click", function () {
    show(current + 1);
  });
  box.addEventListener("click", function (e) {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
  });
  var startX = null;
  box.addEventListener(
    "touchstart",
    function (e) {
      startX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  box.addEventListener(
    "touchend",
    function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
})();

/* Hamburger menu on phones and tablets: the three line button opens and
   closes the full navigation. On desktop the button is hidden and the
   nav shows as normal. */
(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  if (!header || !toggle) return;
  function setOpen(open) {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!header.classList.contains("nav-open"));
  });
  /* Tapping a real page link closes the menu; dropdown chevrons and the
     search button keep it open so their panels can be used. */
  header.querySelectorAll(".main-nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      setOpen(false);
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".site-header")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024) setOpen(false);
  });
})();
